/**
 * ダッシュボード管理スクリプト
 * 学習進捗や弱点分析を可視化します
 */

class Dashboard {
    constructor() {
        this.analyzer = new WeaknessAnalyzer();
        this.analyticsReport = new AnalyticsReport(this.analyzer);
        this.initElements();
        this.setupEventListeners();
        this.loadDashboard();
    }

    // DOM要素を初期化
    initElements() {
        this.elements = {
            dashboardScreen: document.getElementById('dashboardScreen'),
            progressOverview: document.getElementById('progressOverview'),
            weakAreasList: document.getElementById('weakAreasList'),
            reviewPlanContainer: document.getElementById('reviewPlanContainer'),
            startReviewBtn: document.getElementById('startReview'),
            dailyGoalInput: document.getElementById('dailyGoalInput'),
            setGoalBtn: document.getElementById('setGoalBtn'),
            progressChart: document.getElementById('progressChart'),
            categoryChart: document.getElementById('categoryChart'),
            reviewHistory: document.getElementById('reviewHistory'),
            backToHomeBtn: document.getElementById('backToHomeFromDashboard'),
            todayReviewCount: document.getElementById('todayReviewCount')
        };
    }

    // イベントリスナーを設定
    setupEventListeners() {
        if (this.elements.startReviewBtn) {
            this.elements.startReviewBtn.addEventListener('click', () => this.startReviewSession());
        }
        
        if (this.elements.setGoalBtn) {
            this.elements.setGoalBtn.addEventListener('click', () => this.updateDailyGoal());
        }
        
        if (this.elements.backToHomeBtn) {
            this.elements.backToHomeBtn.addEventListener('click', () => this.navigateTo('homeScreen'));
        }
    }

    // 画面遷移
    navigateTo(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    // ダッシュボードを読み込む
    loadDashboard() {
        this.updateProgressOverview();
        this.updateWeakAreas();
        this.updateReviewPlan();
        this.updateReviewHistory();
        this.loadCharts();
        this.updateTodayReviewCount();
    }

    // 進捗概要を更新
    updateProgressOverview() {
        const { examHistory } = this.analyzer.userData;
        if (examHistory.length === 0) {
            this.elements.progressOverview.innerHTML = '<p>まだ試験結果がありません。模擬試験を受験して進捗を確認しましょう。</p>';
            return;
        }

        const latestExam = examHistory[0];
        const totalExams = examHistory.length;
        const totalQuestions = examHistory.reduce((sum, exam) => sum + exam.totalQuestions, 0);
        const correctAnswers = examHistory.reduce((sum, exam) => sum + (exam.score || 0), 0);
        const overallAccuracy = Math.round((correctAnswers / totalQuestions) * 100) || 0;
        const lastExamDate = new Date(latestExam.date).toLocaleDateString('ja-JP');
        
        this.elements.progressOverview.innerHTML = `
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-value">${totalExams}</div>
                    <div class="stat-label">受験回数</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${overallAccuracy}%</div>
                    <div class="stat-label">全体正答率</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${latestExam.score || 0}/${latestExam.totalQuestions || 0}</div>
                    <div class="stat-label">前回のスコア</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${lastExamDate}</div>
                    <div class="stat-label">最終受験日</div>
                </div>
            </div>
        `;
    }

    // 弱点エリアを更新
    updateWeakAreas() {
        const weaknesses = this.analyzer.analyzeWeaknesses();
        
        if (weaknesses.categories.length === 0 && weaknesses.questions.length === 0) {
            this.elements.weakAreasList.innerHTML = '<p>弱点は見つかりませんでした。引き続き学習を続けましょう！</p>';
            return;
        }
        
        let html = '<h3>弱点カテゴリー</h3><ul class="weakness-list">';
        
        // カテゴリーごとの弱点
        weaknesses.categories.forEach(category => {
            const accuracy = Math.round(category.accuracy * 100);
            html += `
                <li class="weakness-item">
                    <span class="weakness-category">${category.category}</span>
                    <div class="progress-bar">
                        <div class="progress" style="width: ${accuracy}%;"></div>
                    </div>
                    <span class="weakness-accuracy">${accuracy}%</span>
                </li>
            `;
        });
        
        // 問題ごとの弱点（上位5件）
        if (weaknesses.questions.length > 0) {
            html += '</ul><h3>間違いの多い問題</h3><ul class="weakness-list">';
            
            weaknesses.questions.slice(0, 5).forEach(question => {
                const accuracy = Math.round(question.accuracy * 100);
                const questionText = question.data.questionText?.substring(0, 50) + (question.data.questionText?.length > 50 ? '...' : '');
                
                html += `
                    <li class="weakness-question">
                        <div class="question-preview">${questionText}</div>
                        <div class="question-stats">
                            <span class="accuracy">正答率: ${accuracy}%</span>
                            <button class="btn btn-sm btn-outline review-question" data-id="${question.id}">復習する</button>
                        </div>
                    </li>
                `;
            });
            
            // 復習ボタンのイベントリスナーを追加
            setTimeout(() => {
                document.querySelectorAll('.review-question').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const questionId = e.target.dataset.id;
                        this.startReviewSession([questionId]);
                    });
                });
            }, 100);
        }
        
        html += '</ul>';
        this.elements.weakAreasList.innerHTML = html;
    }

    // 復習プランを更新
    updateReviewPlan() {
        const reviewPlan = this.analyzer.loadReviewPlan();
        
        if (!reviewPlan) {
            this.elements.reviewPlanContainer.innerHTML = `
                <div class="no-plan">
                    <p>復習プランが作成されていません。</p>
                    <button id="generateReviewPlan" class="btn btn-primary">復習プランを作成</button>
                </div>
            `;
            
            document.getElementById('generateReviewPlan')?.addEventListener('click', () => {
                this.generateAndShowReviewPlan();
            });
            
            return;
        }
        
        const today = new Date().toISOString().split('T')[0];
        const startDate = new Date(reviewPlan.startDate).toISOString().split('T')[0];
        const diffTime = new Date(today) - new Date(startDate);
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        const currentDayIndex = diffDays % reviewPlan.plan.length;
        
        let html = `
            <div class="review-plan-header">
                <h3>復習プラン (${reviewPlan.plan.length}日間)</h3>
                <div class="plan-stats">
                    <span>合計 ${reviewPlan.totalQuestions} 問</span>
                    <span>1日あたり ${reviewPlan.dailyQuestionCount} 問</span>
                </div>
            </div>
            <div class="plan-days">
        `;
        
        reviewPlan.plan.forEach((day, index) => {
            const isToday = index === currentDayIndex;
            const isCompleted = index < currentDayIndex;
            const dayClass = isToday ? 'today' : isCompleted ? 'completed' : '';
            
            html += `
                <div class="plan-day ${dayClass}">
                    <div class="day-header">
                        <span class="day-number">${index + 1}日目</span>
                        ${isToday ? '<span class="badge">今日</span>' : ''}
                        ${isCompleted ? '<i class="fas fa-check-circle"></i>' : ''}
                    </div>
                    <div class="day-stats">
                        <span>${day.questions.length} 問</span>
                        <span>${day.categories.length} カテゴリー</span>
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
        html += `
            <div class="plan-actions">
                <button id="startTodaysReview" class="btn btn-primary">今日の復習を開始</button>
                <button id="regeneratePlan" class="btn btn-outline">プランを再生成</button>
            </div>
        `;
        
        this.elements.reviewPlanContainer.innerHTML = html;
        
        // イベントリスナーを設定
        document.getElementById('startTodaysReview')?.addEventListener('click', () => {
            const todaysQuestions = this.analyzer.getTodaysReviewQuestions();
            this.startReviewSession(todaysQuestions.map(q => q.id));
        });
        
        document.getElementById('regeneratePlan')?.addEventListener('click', () => {
            if (confirm('現在の進捗をリセットして新しい復習プランを作成しますか？')) {
                this.generateAndShowReviewPlan();
            }
        });
    }

    // 復習履歴を更新
    updateReviewHistory() {
        const { examHistory } = this.analyzer.userData;
        const reviewSessions = examHistory.filter(exam => exam.isReview);
        
        if (reviewSessions.length === 0) {
            this.elements.reviewHistory.innerHTML = '<p>まだ復習履歴がありません。</p>';
            return;
        }
        
        let html = '<div class="history-list">';
        
        reviewSessions.slice(0, 5).forEach(session => {
            const date = new Date(session.date).toLocaleString('ja-JP');
            const accuracy = Math.round((session.score / session.totalQuestions) * 100);
            
            html += `
                <div class="history-item">
                    <div class="history-date">${date}</div>
                    <div class="history-stats">
                        <span>${session.score}/${session.totalQuestions} 問</span>
                        <span class="accuracy">正答率: ${accuracy}%</span>
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
        this.elements.reviewHistory.innerHTML = html;
    }

    // チャートを読み込む
    loadCharts() {
        // 進捗チャート
        if (this.elements.progressChart) {
            this.renderProgressChart();
        }
        
        // カテゴリーチャート
        if (this.elements.categoryChart) {
            this.renderCategoryChart();
        }
    }

    // 進捗チャートをレンダリング
    renderProgressChart() {
        const { examHistory } = this.analyzer.userData;
        
        if (examHistory.length < 2) {
            this.elements.progressChart.innerHTML = '<p>データが不足しています。もう少し受験すると進捗が表示されます。</p>';
            return;
        }
        
        // シンプルなSVGベースのチャートを実装
        const scores = examHistory.map(exam => (exam.score / exam.totalQuestions) * 100);
        const maxScore = Math.max(...scores, 100);
        const minScore = Math.min(...scores, 0);
        const range = maxScore - minScore;
        
        const width = 400;
        const height = 200;
        const padding = 30;
        const pointRadius = 4;
        
        // データポイントを計算
        const points = [];
        const xStep = (width - padding * 2) / (scores.length - 1);
        
        scores.forEach((score, index) => {
            const x = padding + index * xStep;
            const y = height - padding - ((score - minScore) / range) * (height - padding * 2);
            points.push({ x, y, score });
        });
        
        // パスを生成
        let path = `M ${points[0].x},${points[0].y}`;
        for (let i = 1; i < points.length; i++) {
            const x = points[i].x;
            const y = points[i].y;
            path += ` L ${x},${y}`;
        }
        
        // チャートを描画
        const svg = `
            <svg width="${width}" height="${height}" class="progress-chart">
                <!-- グリッド線 -->
                <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" class="grid-line" />
                <line x1="${padding}" y1="${padding}" x2="${width - padding}" y2="${padding}" class="grid-line" />
                <line x1="${width - padding}" y1="${padding}" x2="${width - padding}" y2="${height - padding}" class="grid-line" />
                <line x1="${padding}" y1="${padding}" x2="${padding}" y2="${height - padding}" class="grid-line" />
                
                <!-- データライン -->
                <path d="${path}" class="progress-line" fill="none" stroke-width="2" />
                
                <!-- データポイント -->
                ${points.map((point, i) => `
                    <circle cx="${point.x}" cy="${point.y}" r="${pointRadius}" class="data-point" />
                    <text x="${point.x}" y="${point.y - 8}" class="data-label" text-anchor="middle">${Math.round(point.score)}%</text>
                `).join('')}
                
                <!-- 軸ラベル -->
                <text x="${width / 2}" y="${height - 5}" class="axis-label" text-anchor="middle">受験回数</text>
                <text x="10" y="${height / 2}" class="axis-label" transform="rotate(-90, 10, ${height / 2})" text-anchor="middle">正答率 (%)</text>
            </svg>
        `;
        
        this.elements.progressChart.innerHTML = svg;
    }

    // カテゴリーチャートをレンダリング
    renderCategoryChart() {
        const { categoryStats } = this.analyzer.userData;
        const categories = Object.entries(categoryStats);
        
        if (categories.length === 0) {
            this.elements.categoryChart.innerHTML = '<p>カテゴリーデータがありません。</p>';
            return;
        }
        
        // 正答率でソート
        categories.sort((a, b) => (b[1].accuracy || 0) - (a[1].accuracy || 0));
        
        const width = 400;
        const height = 300;
        const padding = 40;
        const barHeight = 20;
        const gap = 10;
        
        // 最大値を見つける
        const maxValue = Math.max(...categories.map(([_, stats]) => stats.attempts || 0), 10);
        
        // チャートを描画
        let svg = `
            <svg width="${width}" height="${height}" class="category-chart">
                <!-- タイトル -->
                <text x="${width / 2}" y="20" class="chart-title" text-anchor="middle">カテゴリー別正答率</text>
                
                <!-- バーを描画 -->
                ${categories.map(([category, stats], i) => {
                    const barWidth = (stats.attempts / maxValue) * (width - padding * 2);
                    const y = padding + i * (barHeight + gap);
                    const accuracy = Math.round((stats.accuracy || 0) * 100);
                    
                    return `
                        <g>
                            <rect x="${padding}" y="${y}" width="${barWidth}" height="${barHeight}" class="category-bar" />
                            <text x="${padding + 5}" y="${y + barHeight / 2 + 4}" class="category-label">${category} (${accuracy}%)</text>
                            <text x="${padding + barWidth - 5}" y="${y + barHeight / 2 + 4}" class="category-count" text-anchor="end">${stats.attempts}回</text>
                        </g>
                    `;
                }).join('')}
                
                <!-- 凡例 -->
                <g transform="translate(${padding}, ${padding + categories.length * (barHeight + gap) + 20})">
                    <rect width="12" height="12" class="legend-color" />
                    <text x="20" y="10" class="legend-label">正答率</text>
                    <rect width="12" height="12" class="legend-color" x="120" />
                    <text x="140" y="10" class="legend-label">受験回数</text>
                </g>
            </svg>
        `;
        
        this.elements.categoryChart.innerHTML = svg;
    }

    // 復習セッションを開始
    startReviewSession(questionIds = null) {
        // ここで復習モードの試験を開始するロジックを実装
        // 実際のアプリケーションでは、試験エンジンと連携して復習モードを開始します
        
        if (!questionIds || questionIds.length === 0) {
            // アラートを表示せずに復習モードを開始
            console.log('No specific questions provided, starting general review mode');
            questionIds = []; // 空の配列を設定して続行
        }
        
        // 復習モードで試験を開始
        console.log('Starting review session with questions:', questionIds);
        // 実際のアプリケーションでは、以下のような処理を行います:
        // 1. 指定された問題IDのデータを取得
        // 2. 復習モードで試験を初期化
        // 3. 試験画面に遷移
        // ここで実際の試験開始処理を呼び出す
        // startExam({ mode: 'review', questionIds });
    }

    // 復習プランを生成して表示
    generateAndShowReviewPlan() {
        const plan = this.analyzer.generateReviewPlan();
        this.analyzer.saveReviewPlan(plan);
        this.updateReviewPlan();
        
        // 今日の復習問題数を更新
        this.updateTodayReviewCount();
        
        alert('新しい復習プランを作成しました！');
    }

    // 今日の復習問題数を更新
    updateTodayReviewCount() {
        if (this.elements.todayReviewCount) {
            const questions = this.analyzer.getTodaysReviewQuestions();
            this.elements.todayReviewCount.textContent = questions.length;
        }
    }

    // デイリーゴールを更新
    updateDailyGoal() {
        const goal = parseInt(this.elements.dailyGoalInput.value, 10);
        
        if (isNaN(goal) || goal < 1 || goal > 100) {
            alert('1から100の間の数値を入力してください。');
            return;
        }
        
        localStorage.setItem('dailyGoal', goal);
        alert(`1日の目標問題数を ${goal} 問に設定しました。`);
        
        // 復習プランがなければ作成を提案
        if (!this.analyzer.loadReviewPlan()) {
            if (confirm('復習プランを作成しますか？')) {
                this.generateAndShowReviewPlan();
            }
        }
    }
}

// ページ読み込み時にダッシュボードを初期化
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new Dashboard();
});
