/**
 * 基本情報技術者試験 模擬試験機能
 * 試験の実行と採点を管理する
 */
import { pastExamQuestions } from '../data/past_questions.js';

// 過去問を取得する関数
export function getAllPastQuestions() {
    // すべてのカテゴリの問題を1つの配列に結合
    return Object.values(pastExamQuestions).flat();
}

class ExamManager {
    constructor() {
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.answers = {};
        this.startTime = null;
        this.endTime = null;
        this.timeLimit = 0; // 秒単位
        this.timeSpent = 0; // 秒単位
        this.timerInterval = null;
        this.markedQuestions = [];
        this.examId = null;
        this.settings = {
            questionCount: 10,
            timeLimit: 60, // 分単位
            categories: {
                tech: true,
                management: true,
                strategy: true
            },
            examType: 'random' // 'random', 'category', 'past'
        };
        this._listeners = {};
    }

    /**
     * 試験を初期化する
     * @param {Object} settings - 試験設定
     */
    init(settings = {}) {
        // 設定をマージ
        this.settings = { ...this.settings, ...settings };
        console.log('試験設定:', this.settings);
        
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.answers = {};
        this.markedQuestions = [];
        this.timeSpent = 0;
        this.examId = 'exam-' + Date.now();
        
        // 問題を読み込む
        this.loadQuestions();
        
        // 制限時間を秒に変換
        this.timeLimit = this.settings.timeLimit * 60;
        
        // 開始時間を記録
        this.startTime = new Date();
        
        // タイマーを開始
        this.startTimer();
        
        // ローカルストレージに進捗を保存
        this.saveProgress();
    }

    /**
     * デフォルトの問題を取得する
     * @returns {Array} デフォルトの問題の配列
     */
    getDefaultQuestions() {
        return [
            {
                id: 't001',
                text: '2進数 1011 を10進数で表したものはどれか。',
                type: 'single',
                category: 'tech',
                options: [
                    { id: 't001-o1', text: 'ア. 9', isCorrect: false },
                    { id: 't001-o2', text: 'イ. 10', isCorrect: false },
                    { id: 't001-o3', text: 'ウ. 11', isCorrect: true },
                    { id: 't001-o4', text: 'エ. 12', isCorrect: false }
                ],
                explanation: '2進数1011を10進数に変換するには、各桁の重みをかけて足し合わせます。1×2³ + 0×2² + 1×2¹ + 1×2⁰ = 8 + 0 + 2 + 1 = 11',
                points: 1
            },
            {
                id: 't002',
                text: 'データベースの正規化に関する記述として適切なものはどれか。',
                type: 'single',
                category: 'tech',
                options: [
                    { id: 't002-o1', text: 'ア. データの重複を排除する', isCorrect: true },
                    { id: 't002-o2', text: 'イ. データの暗号化を行う', isCorrect: false },
                    { id: 't002-o3', text: 'ウ. データのバックアップを取得する', isCorrect: false },
                    { id: 't002-o4', text: 'エ. データの整合性を確認する', isCorrect: false }
                ],
                explanation: '正規化の主な目的は、データの冗長性を排除し、データの整合性を保つことです。',
                points: 1
            }
        ];
    }

    /**
     * 問題を読み込む
     */
    loadQuestions() {
        console.log('問題の読み込みを開始します...');
        console.log('試験タイプ:', this.settings.examType);
        console.log('カテゴリ設定:', this.settings.categories);
        console.log('出題数:', this.settings.questionCount);
        
        let questionPool = [];
        
        // 試験タイプに応じて問題を読み込む
        if (this.settings.examType === 'past') {
            try {
                questionPool = getAllPastQuestions();
                console.log('過去問を読み込みました。問題数:', questionPool.length);
                
                // 問題が空の場合はエラーをスロー
                if (questionPool.length === 0) {
                    throw new Error('過去問が見つかりませんでした。');
                }
            } catch (error) {
                console.error('過去問の読み込みに失敗しました:', error);
                // エラーが発生した場合はデフォルトの問題を使用
                alert('過去問の読み込みに失敗しました。デフォルトの問題を使用します。');
                questionPool = this.getDefaultQuestions();
            }
        } else {
            // 通常モード（デフォルトの問題プール）
            questionPool = [
                // テクノロジ系の問題（20問）
                {
                    id: 't001', 
                    text: '2進数 1011 を10進数で表したものはどれか。', 
                    type: 'single', 
                    category: 'tech',
                    options: [
                        { id: 't001-o1', text: 'ア. 9', isCorrect: false },
                        { id: 't001-o2', text: 'イ. 10', isCorrect: false },
                        { id: 't001-o3', text: 'ウ. 11', isCorrect: true },
                        { id: 't001-o4', text: 'エ. 12', isCorrect: false }
                    ],
                    explanation: '2進数1011を10進数に変換するには、各桁の重みをかけて足し合わせます。1×2³ + 0×2² + 1×2¹ + 1×2⁰ = 8 + 0 + 2 + 1 = 11',
                    points: 1
                },
                {
                    id: 't002', 
                    text: 'データベースの正規化に関する記述として適切なものはどれか。', 
                    type: 'single', 
                    category: 'tech',
                    options: [
                        { id: 't002-o1', text: 'ア. データの重複を排除する', isCorrect: true },
                        { id: 't002-o2', text: 'イ. データの暗号化を行う', isCorrect: false },
                        { id: 't002-o3', text: 'ウ. データのバックアップを取得する', isCorrect: false },
                        { id: 't002-o4', text: 'エ. データの整合性を確認する', isCorrect: false }
                    ],
                    explanation: '正規化の主な目的は、データの冗長性を排除し、データの整合性を保つことです。',
                    points: 1
                },
                {
                    id: 't003', 
                    text: 'OSI基本参照モデルの第4層に位置するプロトコルはどれか。', 
                    type: 'single', 
                    category: 'tech',
                    options: [
                        { id: 't003-o1', text: 'ア. IP', isCorrect: false },
                        { id: 't003-o2', text: 'イ. TCP', isCorrect: true },
                        { id: 't003-o3', text: 'ウ. HTTP', isCorrect: false },
                        { id: 't003-o4', text: 'エ. Ethernet', isCorrect: false }
                    ],
                    explanation: 'OSI基本参照モデルの第4層はトランスポート層で、TCPはこの層に位置します。',
                    points: 1
                },
                // さらにテクノロジ系の問題を追加（17問）
                ...Array(17).fill().map((_, i) => ({
                    id: `t${String(i+4).padStart(3, '0')}`,
                    text: `テクノロジ系のサンプル問題 ${i+4}`,
                    type: 'single',
                    category: 'tech',
                    options: [
                        { id: `t${String(i+4).padStart(3, '0')}-o1`, text: 'ア. 選択肢1', isCorrect: i % 4 === 0 },
                        { id: `t${String(i+4).padStart(3, '0')}-o2`, text: 'イ. 選択肢2', isCorrect: i % 4 === 1 },
                        { id: `t${String(i+4).padStart(3, '0')}-o3`, text: 'ウ. 選択肢3', isCorrect: i % 4 === 2 },
                        { id: `t${String(i+4).padStart(3, '0')}-o4`, text: 'エ. 選択肢4', isCorrect: i % 4 === 3 }
                    ],
                    explanation: `これはテクノロジ系のサンプル問題 ${i+4} の解説です。`,
                    points: 1
                })),
                
                // マネジメント系の問題（15問）
                {
                    id: 'm001', 
                    text: 'プロジェクトマネジメントの3大制約条件に含まれないものはどれか。', 
                    type: 'single', 
                    category: 'management',
                    options: [
                        { id: 'm001-o1', text: 'ア. スコープ', isCorrect: false },
                        { id: 'm001-o2', text: 'イ. コスト', isCorrect: false },
                        { id: 'm001-o3', text: 'ウ. 品質', isCorrect: true },
                        { id: 'm001-o4', text: 'エ. 時間', isCorrect: false }
                    ],
                    explanation: 'プロジェクトマネジメントの3大制約条件は、スコープ、コスト、時間（スケジュール）です。',
                    points: 1
                },
                // マネジメント系の追加問題（14問）
                ...Array(14).fill().map((_, i) => ({
                    id: `m${String(i+2).padStart(3, '0')}`,
                    text: `マネジメント系のサンプル問題 ${i+2}`,
                    type: 'single',
                    category: 'management',
                    options: [
                        { id: `m${String(i+2).padStart(3, '0')}-o1`, text: 'ア. 選択肢1', isCorrect: i % 4 === 0 },
                        { id: `m${String(i+2).padStart(3, '0')}-o2`, text: 'イ. 選択肢2', isCorrect: i % 4 === 1 },
                        { id: `m${String(i+2).padStart(3, '0')}-o3`, text: 'ウ. 選択肢3', isCorrect: i % 4 === 2 },
                        { id: `m${String(i+2).padStart(3, '0')}-o4`, text: 'エ. 選択肢4', isCorrect: i % 4 === 3 }
                    ],
                    explanation: `これはマネジメント系のサンプル問題 ${i+2} の解説です。`,
                    points: 1
                })),
                
                // ストラテジ系の問題（15問）
                {
                    id: 's001', 
                    text: 'SWOT分析で、組織の内部環境を分析する要素はどれか。', 
                    type: 'single', 
                    category: 'strategy',
                    options: [
                        { id: 's001-o1', text: 'ア. 強みと機会', isCorrect: false },
                        { id: 's001-o2', text: 'イ. 強みと弱み', isCorrect: true },
                        { id: 's001-o3', text: 'ウ. 機会と脅威', isCorrect: false },
                        { id: 's001-o4', text: 'エ. 弱みと脅威', isCorrect: false }
                    ],
                    explanation: 'SWOT分析では、強み(Strengths)と弱み(Weaknesses)が内部環境、機会(Opportunities)と脅威(Threats)が外部環境を分析します。',
                    points: 1
                },
                // ストラテジ系の追加問題（14問）
                ...Array(14).fill().map((_, i) => ({
                    id: `s${String(i+2).padStart(3, '0')}`,
                    text: `ストラテジ系のサンプル問題 ${i+2}`,
                    type: 'single',
                    category: 'strategy',
                    options: [
                        { id: `s${String(i+2).padStart(3, '0')}-o1`, text: 'ア. 選択肢1', isCorrect: i % 4 === 0 },
                        { id: `s${String(i+2).padStart(3, '0')}-o2`, text: 'イ. 選択肢2', isCorrect: i % 4 === 1 },
                        { id: `s${String(i+2).padStart(3, '0')}-o3`, text: 'ウ. 選択肢3', isCorrect: i % 4 === 2 },
                        { id: `s${String(i+2).padStart(3, '0')}-o4`, text: 'エ. 選択肢4', isCorrect: i % 4 === 3 }
                    ],
                    explanation: `これはストラテジ系のサンプル問題 ${i+2} の解説です。`,
                    points: 1
                }))
            ];
        }
        
        console.log('通常問題を読み込みました。問題数:', questionPool.length);
        
        // 過去問の場合はカテゴリフィルタを適用しない
        let filteredQuestions = this.settings.examType === 'past' 
            ? questionPool 
            : questionPool.filter(q => {
                // カテゴリが指定されていない場合は全カテゴリを含める
                if (!this.settings.categories || Object.keys(this.settings.categories).length === 0) {
                    return true;
                }
                // いずれかの選択されたカテゴリに一致するか
                return Object.entries(this.settings.categories)
                    .filter(([_, selected]) => selected)
                    .some(([category, _]) => q.category === category);
            });
        const selectedCategories = Object.keys(this.settings.categories || {})
            .filter(cat => this.settings.categories[cat]);
            
        if (selectedCategories.length > 0) {
            filteredQuestions = filteredQuestions.filter(q => 
                selectedCategories.includes(q.category)
            );
        }

        console.log('フィルタリング後の問題数:', filteredQuestions.length);
        
        // フィルタリング後の問題数が0の場合はエラー
        if (filteredQuestions.length === 0) {
            throw new Error('選択されたカテゴリに問題が見つかりませんでした。');
        }
        
        // フィルタリング後の問題数が要求数より少ない場合は警告
        if (filteredQuestions.length < this.settings.questionCount) {
            console.warn(`要求された問題数(${this.settings.questionCount})に対して、利用可能な問題数(${filteredQuestions.length})が不足しています。`);
            this.settings.questionCount = filteredQuestions.length;
        }

        // 問題をシャッフルして指定された問題数を選択
        this.questions = this.shuffleArray([...filteredQuestions]).slice(0, this.settings.questionCount);
        
        // 問題IDをリセット（重複を防ぐため）
        this.questions.forEach((q, index) => {
            q.id = `q${index + 1}`;
            q.options.forEach((opt, optIndex) => {
                opt.id = `q${index + 1}-o${optIndex + 1}`;
            });
        });

        console.log('問題の読み込みが完了しました。出題数:', this.questions.length);
    }

    /**
     * 配列をシャッフルする
     * @param {Array} array - シャッフルする配列
     * @returns {Array} シャッフルされた配列
     */
    shuffleArray(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    /**
     * タイマーを開始する
     */
    startTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }

        this.timerInterval = setInterval(() => {
            this.timeSpent++;
            const remaining = this.getTimeRemaining();
            this.trigger('timeUpdate', remaining);

            // 制限時間に達したら試験を終了
            if (this.timeSpent >= this.timeLimit) {
                this.endExam();
            }
        }, 1000);
    }

    /**
     * 残り時間を取得する
     * @returns {Object} 残り時間（分と秒）
     */
    getTimeRemaining() {
        const remainingSeconds = Math.max(0, this.timeLimit - this.timeSpent);
        return {
            minutes: Math.floor(remainingSeconds / 60),
            seconds: Math.floor(remainingSeconds % 60),
            totalSeconds: remainingSeconds
        };
    }

    /**
     * 現在の問題を取得する
     * @returns {Object} 現在の問題
     */
    getCurrentQuestion() {
        return this.questions[this.currentQuestionIndex];
    }

    /**
     * 指定したインデックスの問題に移動する
     * @param {number} index - 移動先の問題のインデックス
     * @returns {boolean} 移動に成功したかどうか
     */
    goToQuestion(index) {
        if (index >= 0 && index < this.questions.length) {
            this.currentQuestionIndex = index;
            return true;
        }
        return false;
    }

    /**
     * 前の問題に移動する
     * @returns {boolean} 移動に成功したかどうか
     */
    previousQuestion() {
        return this.goToQuestion(this.currentQuestionIndex - 1);
    }

    /**
     * 次の問題に移動する
     * @returns {boolean} 移動に成功したかどうか
     */
    nextQuestion() {
        return this.goToQuestion(this.currentQuestionIndex + 1);
    }

    /**
     * 回答を保存する
     * @param {string} questionId - 問題ID
     * @param {Array} selectedOptions - 選択されたオプションのID配列
     */
    saveAnswer(questionId, selectedOptions) {
        this.answers[questionId] = selectedOptions;
        this.saveProgress(); // 回答するたびに進捗を保存
    }

    /**
     * 現在の問題にマークを付ける/外す
     */
    toggleMarkQuestion() {
        const questionId = this.getCurrentQuestion().id;
        const index = this.markedQuestions.indexOf(questionId);
        
        if (index === -1) {
            this.markedQuestions.push(questionId);
        } else {
            this.markedQuestions.splice(index, 1);
        }
        
        this.saveProgress();
    }

    /**
     * 問題にマークが付いているか確認する
     * @param {string} questionId - 問題ID
     * @returns {boolean} マークされているかどうか
     */
    isQuestionMarked(questionId) {
        return this.markedQuestions.includes(questionId);
    }

    /**
     * 進捗状況を取得する
     * @returns {Object} 進捗状況
     */
    getProgress() {
        const total = this.questions.length;
        const answered = Object.keys(this.answers).length;
        const marked = this.markedQuestions.length;
        
        return {
            total,
            answered,
            marked,
            current: this.currentQuestionIndex + 1,
            progress: Math.round((answered / total) * 100) || 0
        };
    }

    /**
     * 試験を終了する
     */
    endExam() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
        
        this.endTime = new Date();
        this.trigger('examEnded');
    }

    /**
     * 試験結果を計算する
     * @returns {Object} 試験結果
     */
    calculateResult() {
        let correctCount = 0;
        const totalQuestions = this.questions.length;
        const results = [];
        const sections = {
            tech: { correct: 0, total: 0 },
            management: { correct: 0, total: 0 },
            strategy: { correct: 0, total: 0 }
        };

        this.questions.forEach(question => {
            const userAnswer = this.answers[question.id] || [];
            const correctOptions = question.options
                .filter(opt => opt.isCorrect)
                .map(opt => opt.id);
                
            const isCorrect = correctOptions.length === userAnswer.length &&
                correctOptions.every(opt => userAnswer.includes(opt));
                
            if (isCorrect) {
                correctCount++;
                // カテゴリ別の正解数を更新
                if (sections[question.category]) {
                    sections[question.category].correct++;
                }
            }
            
            // カテゴリ別の合計問題数を更新
            if (sections[question.category]) {
                sections[question.category].total++;
            }
            
            results.push({
                questionId: question.id,
                questionText: question.text,
                userAnswer,
                correctOptions,
                isCorrect,
                explanation: question.explanation
            });
        });

        const score = Math.round((correctCount / totalQuestions) * 100);
        const passed = score >= 60; // 60点以上で合格
        
        return {
            score,
            passed,
            correctAnswers: correctCount,
            totalQuestions,
            timeSpent: this.timeSpent,
            results,
            sections,
            markedQuestions: this.markedQuestions // マークした問題のIDリストを追加
        };
    }

    /**
     * 進捗をローカルストレージに保存する
     * @param {boolean} clear - 保存後にクリアするかどうか
     */
    saveProgress(clear = false) {
        if (clear) {
            localStorage.removeItem('feExam_progress');
            return;
        }

        const progress = {
            examId: this.examId,
            questions: this.questions,
            answers: this.answers,
            markedQuestions: this.markedQuestions,
            currentQuestionIndex: this.currentQuestionIndex,
            timeSpent: this.timeSpent,
            settings: this.settings,
            startTime: this.startTime ? this.startTime.toISOString() : null
        };

        try {
            localStorage.setItem('feExam_progress', JSON.stringify(progress));
        } catch (e) {
            console.error('進捗の保存に失敗しました', e);
        }
    }

    /**
     * 保存された進捗を読み込む
     * @returns {boolean} 読み込みに成功したかどうか
     */
    loadProgress() {
        try {
            const saved = localStorage.getItem('feExam_progress');
            if (!saved) return false;

            const progress = JSON.parse(saved);
            
            this.examId = progress.examId;
            this.questions = progress.questions || [];
            this.answers = progress.answers || {};
            this.markedQuestions = progress.markedQuestions || [];
            this.currentQuestionIndex = progress.currentQuestionIndex || 0;
            this.timeSpent = progress.timeSpent || 0;
            this.settings = progress.settings || this.settings;
            this.startTime = progress.startTime ? new Date(progress.startTime) : new Date();
            
            // タイマーを再開
            this.startTimer();
            
            return true;
        } catch (e) {
            console.error('進捗の読み込みに失敗しました', e);
            return false;
        }
    }

    /**
     * イベントリスナーを登録する
     * @param {string} event - イベント名
     * @param {Function} callback - コールバック関数
     */
    on(event, callback) {
        if (!this._listeners[event]) {
            this._listeners[event] = [];
        }
        this._listeners[event].push(callback);
    }

    /**
     * イベントを発火する
     * @param {string} event - イベント名
     * @param {*} data - イベントデータ
     */
    trigger(event, data) {
        const listeners = this._listeners[event] || [];
        for (const listener of listeners) {
            try {
                listener(data);
            } catch (e) {
                console.error(`イベントハンドラの実行中にエラーが発生しました: ${event}`, e);
            }
        }
    }
}

// モジュールとしてエクスポート
export { ExamManager };

// ESモジュールとしてもエクスポート
export default ExamManager;
