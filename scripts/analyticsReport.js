/**
 * 詳細分析レポート機能
 * ユーザーの学習データを詳細に分析し、包括的なレポートを生成します
 */

class AnalyticsReport {
    constructor(analyzer) {
        this.analyzer = analyzer;
        this.userData = analyzer.userData;
        this.reportData = {};
    }

    // レポートデータを生成
    generateReport() {
        this.reportData = {
            generatedAt: new Date().toISOString(),
            summary: this.generateSummary(),
            performanceByCategory: this.analyzeByCategory(),
            performanceByDifficulty: this.analyzeByDifficulty(),
            performanceOverTime: this.analyzePerformanceOverTime(),
            questionAnalysis: this.analyzeQuestionPerformance(),
            studyHabits: this.analyzeStudyHabits(),
            recommendations: this.generateRecommendations()
        };
        return this.reportData;
    }

    // サマリーを生成
    generateSummary() {
        const { examHistory, questionStats } = this.userData;
        const totalExams = examHistory.length;
        const totalQuestions = examHistory.reduce((sum, exam) => sum + exam.totalQuestions, 0);
        const correctAnswers = examHistory.reduce((sum, exam) => sum + (exam.score || 0), 0);
        const overallAccuracy = totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0;
        
        // 学習期間を計算
        let studyPeriod = '1日未満';
        if (examHistory.length > 1) {
            const firstDate = new Date(examHistory[examHistory.length - 1].date);
            const lastDate = new Date(examHistory[0].date);
            const diffTime = Math.abs(lastDate - firstDate);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            studyPeriod = `${diffDays}日`;
        }

        // 学習の一貫性を評価
        const consistency = this.calculateConsistency();
        
        return {
            totalExams,
            totalQuestions,
            correctAnswers,
            overallAccuracy: Math.round(overallAccuracy * 10) / 10,
            studyPeriod,
            consistencyScore: consistency.score,
            consistencyLevel: consistency.level,
            weakAreasCount: Object.values(questionStats).filter(q => q.isWeakness).length,
            strongAreasCount: Object.values(questionStats).filter(q => !q.isWeakness).length
        };
    }

    // 学習の一貫性を計算
    calculateConsistency() {
        const { examHistory } = this.userData;
        if (examHistory.length < 3) {
            return { score: 0, level: 'データ不足' };
        }

        // 試験間の日数を計算
        const intervals = [];
        for (let i = 0; i < examHistory.length - 1; i++) {
            const current = new Date(examHistory[i].date);
            const next = new Date(examHistory[i + 1].date);
            const diffTime = Math.abs(current - next);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            intervals.push(diffDays);
        }

        // 一貫性スコアを計算（間隔のばらつきが小さいほど高スコア）
        const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
        const variance = intervals.reduce((sum, val) => sum + Math.pow(val - avgInterval, 2), 0) / intervals.length;
        const stdDev = Math.sqrt(variance);
        
        // スコアを0-100に正規化（標準偏差が小さいほど高スコア）
        const maxStdDev = 7; // 1週間以上のばらつきはスコア0とみなす
        let score = Math.max(0, 100 - (stdDev / maxStdDev * 100));
        score = Math.min(100, Math.round(score));
        
        // レベルを決定
        let level;
        if (score >= 80) level = '非常に高い';
        else if (score >= 60) level = '高い';
        else if (score >= 40) level = '普通';
        else if (score >= 20) level = '低い';
        else level = '非常に低い';
        
        return { score, level };
    }

    // カテゴリー別のパフォーマンスを分析
    analyzeByCategory() {
        const { categoryStats } = this.userData;
        const categories = Object.entries(categoryStats);
        
        if (categories.length === 0) return [];
        
        return categories.map(([category, stats]) => ({
            category,
            attempts: stats.attempts,
            correct: stats.correct,
            accuracy: Math.round((stats.accuracy || 0) * 1000) / 10, // パーセンテージに変換
            lastAttempted: stats.lastAttempted,
            trend: this.calculateTrend(category)
        })).sort((a, b) => a.accuracy - b.accuracy); // 正答率の低い順にソート
    }

    // 難易度別のパフォーマンスを分析
    analyzeByDifficulty() {
        const { questionStats } = this.userData;
        const difficulties = {};
        
        Object.values(questionStats).forEach(stat => {
            const difficulty = stat.questionData.difficulty || 'normal';
            if (!difficulties[difficulty]) {
                difficulties[difficulty] = { attempts: 0, correct: 0 };
            }
            difficulties[difficulty].attempts += stat.attempts;
            difficulties[difficulty].correct += stat.correct;
        });
        
        return Object.entries(difficulties).map(([difficulty, stats]) => ({
            difficulty,
            attempts: stats.attempts,
            correct: stats.correct,
            accuracy: Math.round((stats.correct / stats.attempts) * 1000) / 10 || 0
        }));
    }

    // 時間経過に伴うパフォーマンスを分析
    analyzePerformanceOverTime() {
        const { examHistory } = this.userData;
        if (examHistory.length < 2) return [];
        
        // 日付でソート
        const sortedExams = [...examHistory].sort((a, b) => 
            new Date(a.date) - new Date(b.date)
        );
        
        // 移動平均を計算（直近3回分）
        const windowSize = Math.min(3, sortedExams.length);
        const movingAverages = [];
        
        for (let i = 0; i <= sortedExams.length - windowSize; i++) {
            const windowExams = sortedExams.slice(i, i + windowSize);
            const avgScore = windowExams.reduce((sum, exam) => 
                sum + (exam.score / exam.totalQuestions) * 100, 0
            ) / windowSize;
            
            movingAverages.push({
                date: windowExams[windowExams.length - 1].date,
                score: Math.round(avgScore * 10) / 10,
                isMovingAverage: windowSize > 1
            });
        }
        
        return movingAverages;
    }

    // 問題ごとのパフォーマンスを分析
    analyzeQuestionPerformance() {
        const { questionStats } = this.userData;
        const questions = Object.entries(questionStats);
        
        if (questions.length === 0) return [];
        
        // 正答率でソート
        return questions
            .map(([id, stats]) => ({
                id,
                questionText: stats.questionData.questionText?.substring(0, 100) || '問題',
                category: stats.questionData.category || 'その他',
                difficulty: stats.questionData.difficulty || 'normal',
                attempts: stats.attempts,
                correct: stats.correct,
                accuracy: Math.round((stats.accuracy || 0) * 1000) / 10,
                lastAttempted: stats.lastAttempted,
                isWeakness: stats.isWeakness
            }))
            .sort((a, b) => a.accuracy - b.accuracy); // 正答率の低い順にソート
    }

    // 学習習慣を分析
    analyzeStudyHabits() {
        const { examHistory } = this.userData;
        if (examHistory.length < 2) return {};
        
        // 学習時間帯を分析
        const timeSlots = {
            morning: 0,   // 6-12時
            afternoon: 0, // 12-18時
            evening: 0,   // 18-24時
            night: 0      // 0-6時
        };
        
        examHistory.forEach(exam => {
            const hour = new Date(exam.date).getHours();
            if (hour >= 6 && hour < 12) timeSlots.morning++;
            else if (hour >= 12 && hour < 18) timeSlots.afternoon++;
            else if (hour >= 18) timeSlots.evening++;
            else timeSlots.night++;
        });
        
        // 最も学習頻度の高い時間帯を見つける
        const preferredTime = Object.entries(timeSlots)
            .sort((a, b) => b[1] - a[1])[0][0];
        
        // 学習間隔の平均
        const intervals = [];
        for (let i = 0; i < examHistory.length - 1; i++) {
            const current = new Date(examHistory[i].date);
            const next = new Date(examHistory[i + 1].date);
            intervals.push(Math.abs(current - next) / (1000 * 60 * 60 * 24)); // 日数に変換
        }
        const avgInterval = intervals.length > 0 ? 
            Math.round(intervals.reduce((a, b) => a + b, 0) / intervals.length * 10) / 10 : 0;
        
        return {
            preferredTime,
            avgStudyInterval: avgInterval,
            totalStudyDays: this.calculateUniqueStudyDays(),
            preferredDay: this.analyzePreferredDay(),
            timeSlots
        };
    }

    // 学習日の一意の日数を計算
    calculateUniqueStudyDays() {
        const { examHistory } = this.userData;
        const uniqueDays = new Set();
        
        examHistory.forEach(exam => {
            const date = new Date(exam.date).toDateString();
            uniqueDays.add(date);
        });
        
        return uniqueDays.size;
    }

    // 好みの学習曜日を分析
    analyzePreferredDay() {
        const { examHistory } = this.userData;
        const dayCount = {
            0: 0, // 日曜
            1: 0, // 月曜
            2: 0, // 火曜
            3: 0, // 水曜
            4: 0, // 木曜
            5: 0, // 金曜
            6: 0  // 土曜
        };
        
        examHistory.forEach(exam => {
            const day = new Date(exam.date).getDay();
            dayCount[day]++;
        });
        
        // 最も学習頻度の高い曜日を見つける
        const days = ['日', '月', '火', '水', '木', '金', '土'];
        const preferredDay = Object.entries(dayCount)
            .sort((a, b) => b[1] - a[1])[0][0];
            
        return days[preferredDay] + '曜日';
    }

    // トレンドを計算（改善/悪化/安定）
    calculateTrend(category) {
        const { examHistory } = this.userData;
        if (examHistory.length < 3) return 'stable';
        
        // カテゴリーに絞り込んだ試験結果を取得
        const categoryExams = examHistory
            .filter(exam => exam.questions?.some(q => q.category === category))
            .sort((a, b) => new Date(a.date) - new Date(b.date));
            
        if (categoryExams.length < 2) return 'stable';
        
        // 最初と最後の正答率を比較
        const firstAccuracy = categoryExams[0].score / categoryExams[0].totalQuestions;
        const lastAccuracy = categoryExams[categoryExams.length - 1].score / 
                           categoryExams[categoryExams.length - 1].totalQuestions;
        
        const diff = lastAccuracy - firstAccuracy;
        
        if (diff > 0.1) return 'improving';
        if (diff < -0.1) return 'declining';
        return 'stable';
    }

    // 学習に関する推奨事項を生成
    generateRecommendations() {
        const { summary, performanceByCategory, studyHabits } = this.reportData;
        const recommendations = [];
        
        // 全体的なアドバイス
        if (summary.overallAccuracy < 50) {
            recommendations.push({
                type: 'general',
                priority: 'high',
                message: '全体的な正答率が低いです。基礎的な内容の復習から始めましょう。',
                action: '基礎問題に取り組む',
                actionLink: '#category/basic'
            });
        }
        
        // 弱点カテゴリーに関するアドバイス
        const weakCategories = performanceByCategory
            .filter(cat => cat.accuracy < 60)
            .sort((a, b) => a.accuracy - b.accuracy)
            .slice(0, 2); // 最も苦手な2つのカテゴリー
            
        weakCategories.forEach((cat, index) => {
            recommendations.push({
                type: 'category',
                priority: 'high',
                message: `「${cat.category}」の正答率が${cat.accuracy}%と低くなっています。重点的に復習しましょう。`,
                action: `${cat.category}を復習する`,
                actionLink: `#category/${encodeURIComponent(cat.category)}`,
                category: cat.category
            });
        });
        
        // 学習習慣に関するアドバイス
        if (studyHabits.avgStudyInterval > 7) {
            recommendations.push({
                type: 'habit',
                priority: 'medium',
                message: '学習間隔が空きすぎています。週に2-3回は学習するようにしましょう。',
                action: '学習スケジュールを設定',
                actionLink: '#settings/schedule'
            });
        }
        
        // 一貫性に関するアドバイス
        if (summary.consistencyScore < 40) {
            recommendations.push({
                type: 'consistency',
                priority: 'medium',
                message: '学習の一貫性が低いようです。毎日決まった時間に学習する習慣をつけましょう。',
                action: 'リマインダーを設定',
                actionLink: '#settings/reminders'
            });
        }
        
        // 進捗が良い場合のフィードバック
        if (this.isImproving()) {
            recommendations.push({
                type: 'positive',
                priority: 'low',
                message: '着実にスキルが向上しています！この調子で頑張りましょう。',
                action: '次の目標を設定',
                actionLink: '#goals'
            });
        }
        
        return recommendations;
    }
    
    // スキルが向上しているかどうかを判定
    isImproving() {
        const { examHistory } = this.userData;
        if (examHistory.length < 3) return false;
        
        // 最新3回の正答率の平均
        const recentAvg = examHistory
            .slice(0, 3)
            .reduce((sum, exam) => sum + (exam.score / exam.totalQuestions), 0) / 3;
            
        // それ以前の正答率の平均
        const olderExams = examHistory.slice(3, 6);
        if (olderExams.length < 2) return false;
        
        const olderAvg = olderExams
            .reduce((sum, exam) => sum + (exam.score / exam.totalQuestions), 0) / olderExams.length;
            
        return recentAvg > (olderAvg + 0.05); // 5%以上の改善があれば向上とみなす
    }
    
    // レポートをHTML形式でエクスポート
    exportToHTML() {
        this.generateReport();
        
        // シンプルなHTMLレポートを生成
        let html = `
        <!DOCTYPE html>
        <html lang="ja">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>学習レポート - ${new Date().toLocaleDateString('ja-JP')}</title>
            <style>
                body { font-family: 'Helvetica', 'Arial', sans-serif; line-height: 1.6; color: #333; max-width: 900px; margin: 0 auto; padding: 20px; }
                h1, h2, h3 { color: #2c3e50; }
                .header { text-align: center; margin-bottom: 30px; }
                .summary-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin: 20px 0; }
                .card { background: #f8f9fa; border-radius: 8px; padding: 15px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
                .card h3 { margin-top: 0; color: #3498db; }
                .stat { font-size: 24px; font-weight: bold; color: #2c3e50; }
                .progress-bar { height: 10px; background: #ecf0f1; border-radius: 5px; margin: 10px 0; overflow: hidden; }
                .progress { height: 100%; background: #3498db; border-radius: 5px; }
                .recommendation { background: #e8f4fc; border-left: 4px solid #3498db; padding: 10px 15px; margin: 10px 0; border-radius: 0 4px 4px 0; }
                .priority-high { border-left-color: #e74c3c; }
                .priority-medium { border-left-color: #f39c12; }
                table { width: 100%; border-collapse: collapse; margin: 15px 0; }
                th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
                th { background: #f2f2f2; }
                .trend-up { color: #27ae60; }
                .trend-down { color: #e74c3c; }
                .footer { margin-top: 30px; text-align: center; color: #7f8c8d; font-size: 0.9em; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>学習分析レポート</h1>
                <p>作成日: ${new Date().toLocaleDateString('ja-JP', {year: 'numeric', month: 'long', day: 'numeric'})}</p>
            </div>
            
            <h2>学習のサマリー</h2>
            <div class="summary-cards">
                <div class="card">
                    <h3>総受験回数</h3>
                    <div class="stat">${this.reportData.summary.totalExams} 回</div>
                </div>
                <div class="card">
                    <h3>総問題数</h3>
                    <div class="stat">${this.reportData.summary.totalQuestions} 問</div>
                </div>
                <div class="card">
                    <h3>全体正答率</h3>
                    <div class="stat">${this.reportData.summary.overallAccuracy}%</div>
                </div>
                <div class="card">
                    <h3>学習期間</h3>
                    <div class="stat">${this.reportData.summary.studyPeriod}</div>
                </div>
            </div>
            
            <h2>学習のアドバイス</h2>
            ${this.reportData.recommendations.map(rec => `
                <div class="recommendation priority-${rec.priority}">
                    <h3>${rec.message}</h3>
                    <p>→ ${rec.action}</p>
                </div>
            `).join('')}
            
            <h2>カテゴリー別パフォーマンス</h2>
            <table>
                <thead>
                    <tr>
                        <th>カテゴリー</th>
                        <th>正答率</th>
                        <th>受験回数</th>
                        <th>傾向</th>
                    </tr>
                </thead>
                <tbody>
                    ${this.reportData.performanceByCategory.map(cat => `
                        <tr>
                            <td>${cat.category}</td>
                            <td>${cat.accuracy}%</td>
                            <td>${cat.attempts} 回</td>
                            <td class="trend-${cat.trend}">
                                ${cat.trend === 'improving' ? '↑ 改善中' : 
                                  cat.trend === 'declining' ? '↓ 要復習' : '→ 安定'}
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            
            <div class="footer">
                <p>このレポートは ${new Date().toLocaleString('ja-JP')} に生成されました。</p>
                <p>© 2025 基本情報技術者試験 模擬試験システム</p>
            </div>
        </body>
        </html>
        `;
        
        return html;
    }
    
    // レポートをPDFとしてダウンロード
    downloadAsPDF() {
        // このメソッドはブラウザのAPIを使用して実装します
        // 実際の実装では、jsPDFやhtml2pdf.jsなどのライブラリを使用します
        console.log('PDFエクスポート機能はフロントエンドで実装してください');
        return false;
    }
}

// グローバルにエクスポート
window.AnalyticsReport = AnalyticsReport;
