/**
 * 弱点分析と自動復習システム
 * ユーザーの回答データを分析し、効果的な復習プランを提案します
 */

class WeaknessAnalyzer {
    constructor() {
        // 初期化
        this.userData = this.loadUserData();
        this.weaknessThreshold = 0.6; // 弱点とみなす正答率の閾値
    }

    // ユーザーデータを読み込む
    loadUserData() {
        const savedData = localStorage.getItem('userExamData');
        return savedData ? JSON.parse(savedData) : {
            examHistory: [],
            questionStats: {},
            categoryStats: {},
            lastUpdated: new Date().toISOString()
        };
    }

    // ユーザーデータを保存
    saveUserData() {
        this.userData.lastUpdated = new Date().toISOString();
        localStorage.setItem('userExamData', JSON.stringify(this.userData));
    }

    // 試験結果を記録
    recordExamResult(examData) {
        // 試験結果を履歴に追加
        this.userData.examHistory.unshift({
            date: new Date().toISOString(),
            score: examData.score,
            totalQuestions: examData.totalQuestions,
            incorrectQuestions: examData.incorrectQuestions || []
        });

        // 問題ごとの統計を更新
        this.updateQuestionStats(examData);
        
        // カテゴリーごとの統計を更新
        this.updateCategoryStats(examData);
        
        // データを保存
        this.saveUserData();
    }

    // 問題ごとの統計を更新
    updateQuestionStats(examData) {
        const { questions, userAnswers } = examData;
        
        questions.forEach((q, index) => {
            const questionId = q.id || `q-${index}`;
            const isCorrect = userAnswers[index] === q.correctAnswer;
            
            if (!this.userData.questionStats[questionId]) {
                this.userData.questionStats[questionId] = {
                    attempts: 0,
                    correct: 0,
                    lastAttempted: null,
                    questionData: q
                };
            }
            
            const stats = this.userData.questionStats[questionId];
            stats.attempts++;
            if (isCorrect) stats.correct++;
            stats.lastAttempted = new Date().toISOString();
            stats.accuracy = stats.correct / stats.attempts;
            
            // 弱点フラグを設定
            stats.isWeakness = stats.accuracy < this.weaknessThreshold;
        });
    }

    // カテゴリーごとの統計を更新
    updateCategoryStats(examData) {
        const { questions, userAnswers } = examData;
        
        questions.forEach((q, index) => {
            const category = q.category || 'その他';
            const isCorrect = userAnswers[index] === q.correctAnswer;
            
            if (!this.userData.categoryStats[category]) {
                this.userData.categoryStats[category] = {
                    attempts: 0,
                    correct: 0,
                    lastAttempted: null
                };
            }
            
            const stats = this.userData.categoryStats[category];
            stats.attempts++;
            if (isCorrect) stats.correct++;
            stats.lastAttempted = new Date().toISOString();
            stats.accuracy = stats.correct / stats.attempts;
        });
    }

    // 弱点を分析
    analyzeWeaknesses() {
        const weaknesses = [];
        
        // 問題ごとの弱点
        Object.entries(this.userData.questionStats).forEach(([id, stats]) => {
            if (stats.accuracy < this.weaknessThreshold) {
                weaknesses.push({
                    type: 'question',
                    id,
                    accuracy: stats.accuracy,
                    lastAttempted: stats.lastAttempted,
                    data: stats.questionData
                });
            }
        });
        
        // カテゴリーごとの弱点
        const weakCategories = Object.entries(this.userData.categoryStats)
            .filter(([_, stats]) => stats.accuracy < this.weaknessThreshold)
            .map(([category, stats]) => ({
                type: 'category',
                category,
                accuracy: stats.accuracy,
                lastAttempted: stats.lastAttempted
            }));
        
        return {
            questions: weaknesses.filter(w => w.type === 'question'),
            categories: weakCategories,
            lastUpdated: this.userData.lastUpdated
        };
    }

    // 復習プランを生成
    generateReviewPlan() {
        const weaknesses = this.analyzeWeaknesses();
        const now = new Date();
        
        // 優先度の計算（正答率が低いほど、最近間違えたものほど優先度高）
        weaknesses.questions.forEach(w => {
            const daysSinceLastAttempt = Math.floor((now - new Date(w.lastAttempted)) / (1000 * 60 * 60 * 24));
            w.priority = (1 - w.accuracy) * 0.7 + Math.min(daysSinceLastAttempt / 30, 1) * 0.3;
        });
        
        // 優先度順にソート
        weaknesses.questions.sort((a, b) => b.priority - a.priority);
        
        // 1日あたりの問題数を計算（最大10問）
        const dailyQuestionCount = Math.min(Math.ceil(weaknesses.questions.length / 7), 10);
        
        // 7日間の復習プランを作成
        const plan = [];
        let day = 1;
        
        for (let i = 0; i < weaknesses.questions.length; i += dailyQuestionCount) {
            const dailyQuestions = weaknesses.questions
                .slice(i, i + dailyQuestionCount)
                .map(q => q.id);
                
            plan.push({
                day,
                questions: dailyQuestions,
                categories: weaknesses.categories
                    .filter(c => 
                        dailyQuestions.some(qId => 
                            this.userData.questionStats[qId]?.questionData.category === c.category
                        )
                    )
                    .map(c => c.category)
            });
            
            day++;
        }
        
        return {
            plan,
            totalQuestions: weaknesses.questions.length,
            weakCategories: weaknesses.categories,
            startDate: now.toISOString(),
            dailyQuestionCount
        };
    }

    // 今日の復習問題を取得
    getTodaysReviewQuestions() {
        const reviewPlan = this.loadReviewPlan();
        if (!reviewPlan) return [];
        
        const today = new Date().toISOString().split('T')[0];
        const startDate = new Date(reviewPlan.startDate).toISOString().split('T')[0];
        
        // 開始日からの経過日数を計算
        const diffTime = new Date(today) - new Date(startDate);
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        
        // 今日の復習日を取得（0ベースの日数）
        const todayIndex = diffDays % reviewPlan.plan.length;
        const todaysPlan = reviewPlan.plan[todayIndex];
        
        if (!todaysPlan) return [];
        
        // 問題データを取得して返す
        return todaysPlan.questions
            .map(id => this.userData.questionStats[id]?.questionData)
            .filter(q => q); // undefinedを除外
    }

    // 復習プランを保存
    saveReviewPlan(plan) {
        localStorage.setItem('reviewPlan', JSON.stringify(plan));
    }

    // 復習プランを読み込み
    loadReviewPlan() {
        const plan = localStorage.getItem('reviewPlan');
        return plan ? JSON.parse(plan) : null;
    }
}

// グローバルにエクスポート
window.WeaknessAnalyzer = WeaknessAnalyzer;
