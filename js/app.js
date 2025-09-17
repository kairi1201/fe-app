/**
 * 基本情報技術者試験 模擬試験アプリ
 * メインアプリケーションファイル（簡易版）
 */

import { ExamManager } from './exam.js';
import { examData, getQuestionsByCategory, getQuestions } from './data.js';
import { pastExamQuestions, getAllPastQuestions } from '../data/past_questions.js';

// アプリケーションの状態
const state = {
    currentScreen: 'home',
    examState: null,
    examResults: []
};

// DOM要素の取得
const elements = {
    screens: {
        home: document.getElementById('homeScreen'),
        examSetup: document.getElementById('examSetupScreen'),
        exam: document.getElementById('examScreen'),
        result: document.getElementById('resultScreen')
    },
    // ホーム画面の要素
    home: {
        startNewExam: document.getElementById('startNewExam'),
        continueExam: document.getElementById('continueExam'),
        viewResults: document.getElementById('viewResults')
    },
    // 試験設定画面の要素
    examSetup: {
        backToHome: document.getElementById('backToHome'),
        startExam: document.getElementById('startExam')
    },
    // 試験画面の要素
    exam: {
        timeRemaining: document.getElementById('timeRemaining'),
        currentQuestion: document.getElementById('currentQuestion'),
        totalQuestions: document.getElementById('totalQuestions'),
        progressBar: document.querySelector('.progress-bar .progress'),
        endExam: document.getElementById('endExam'),
        prevQuestion: document.getElementById('prevQuestion'),
        nextQuestion: document.getElementById('nextQuestion'),
        submitExam: document.getElementById('submitExam'),
        questionText: document.getElementById('questionText'),
        optionsContainer: document.getElementById('optionsContainer')
    }
};

/**
 * 初期化関数
 */
function init() {
    // イベントリスナーの設定
    setupEventListeners();
    
    // 最初の画面を表示
    showScreen('home');
}

/**
 * イベントリスナーの設定
 */
function setupEventListeners() {
    // ホーム画面のイベント
    elements.home.startNewExam.addEventListener('click', () => showScreen('examSetup'));
    elements.home.continueExam.addEventListener('click', continueLastExam);
    elements.home.viewResults.addEventListener('click', () => {
        showExamResults();
        showScreen('result');
    });
    
    // 過去問モードの選択時のイベント
    document.querySelectorAll('input[name="examType"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            const pastExamOptions = document.getElementById('pastExamOptions');
            pastExamOptions.style.display = e.target.value === 'past' ? 'block' : 'none';
        });
    });
    
    // 試験設定画面のイベント
    elements.examSetup.backToHome.addEventListener('click', () => showScreen('home'));
    elements.examSetup.startExam.addEventListener('click', startNewExam);
    
    // 試験画面のイベント
    elements.exam.prevQuestion.addEventListener('click', showPreviousQuestion);
    elements.exam.nextQuestion.addEventListener('click', showNextQuestion);
    elements.exam.submitExam.addEventListener('click', confirmSubmitExam);
    elements.exam.endExam.addEventListener('click', confirmEndExam);
    
    // 結果画面のイベント
    document.getElementById('newExam')?.addEventListener('click', () => {
        showScreen('examSetup');
    });
    
    // 過去の結果を表示するボタン
    document.getElementById('viewResults')?.addEventListener('click', showExamResults);
    
    // 現在の結果に戻るボタン
    document.getElementById('backToCurrentResult')?.addEventListener('click', () => {
        document.getElementById('currentExamResult').style.display = 'block';
        document.getElementById('pastExamResults').style.display = 'none';
    });
    
    // 問題を確認するボタン
    document.getElementById('reviewExam')?.addEventListener('click', () => {
        // 問題確認画面に移動する処理を追加
        alert('問題確認機能は現在準備中です。');
    });
}

/**
 * 画面を切り替える
 * @param {string} screenName - 表示する画面の名前
 */
function showScreen(screenName) {
    // 現在の画面を非表示
    Object.values(elements.screens).forEach(screen => {
        screen.classList.remove('active');
    });
    
    // 新しい画面を表示
    elements.screens[screenName].classList.add('active');
    state.currentScreen = screenName;
    
    // スクロールを一番上に移動
    window.scrollTo(0, 0);
}

/**
 * 前回の試験を続ける
 */
function continueLastExam() {
    try {
        // ローカルストレージから進捗を読み込む
        const savedProgress = localStorage.getItem('feExam_progress');
        
        if (!savedProgress) {
            alert('続きから再開できる試験が見つかりませんでした。新しい試験を開始してください。');
            return;
        }
        
        // 試験マネージャーを初期化
        state.examManager = new ExamManager();
        
        // 進捗を復元
        const loaded = state.examManager.loadProgress();
        
        if (!loaded) {
            throw new Error('試験の読み込みに失敗しました');
        }
        
        // 試験画面に移動
        showScreen('exam');
        
        // 問題を表示
        showQuestion(state.examManager.currentQuestionIndex);
        
        // ヘッダーと進捗を更新
        updateExamHeader();
        updateProgressBar();
        updateNavigationButtons();
        
        // タイマーを更新
        if (state.examManager.timerInterval) {
            clearInterval(state.examManager.timerInterval);
        }
        state.examManager.startTimer();
        
    } catch (error) {
        console.error('試験の再開中にエラーが発生しました:', error);
        alert('試験の再開中にエラーが発生しました。新しい試験を開始してください。');
        showScreen('home');
    }
}

/**
 * 試験結果を表示する
 */
function showExamResults() {
    try {
        // 過去の試験結果を取得
        const examResults = JSON.parse(localStorage.getItem('feExam_results') || '[]');
        
        const resultsContainer = document.getElementById('pastResults');
        if (resultsContainer) {
            if (examResults.length === 0) {
                resultsContainer.innerHTML = '<p>過去の試験結果はありません。</p>';
            } else {
                // 日付の新しい順にソート
                examResults.sort((a, b) => new Date(b.date) - new Date(a.date));
                
                const resultsHTML = `
                    <div class="results-table-container">
                        <table class="results-table">
                            <thead>
                                <tr>
                                    <th>日時</th>
                                    <th>スコア</th>
                                    <th>正解数</th>
                                    <th>時間</th>
                                    <th>結果</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${examResults.map((result, index) => `
                                    <tr>
                                        <td>${new Date(result.date).toLocaleString()}</td>
                                        <td>${result.score}点</td>
                                        <td>${result.correctAnswers}/${result.totalQuestions}問</td>
                                        <td>${Math.floor(result.timeSpent / 60)}分${result.timeSpent % 60}秒</td>
                                        <td class="${result.passed ? 'pass' : 'fail'}">
                                            ${result.passed ? '合格' : '不合格'}
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                `;
                
                resultsContainer.innerHTML = resultsHTML;
            }
        }
        
        // 結果画面を表示
        showScreen('result');
        
        // 現在の結果を非表示にし、過去の結果を表示
        const currentExamResult = document.getElementById('currentExamResult');
        const pastExamResults = document.getElementById('pastExamResults');
        
        if (currentExamResult && pastExamResults) {
            currentExamResult.style.display = 'none';
            pastExamResults.style.display = 'block';
        }
        
    } catch (error) {
        console.error('試験結果の表示中にエラーが発生しました:', error);
        alert('試験結果の表示中にエラーが発生しました。');
    }
}

/**
 * 新しい試験を開始する
 */
function startNewExam() {
    try {
        // 試験状態を初期化
        state.examState = {
            currentQuestionIndex: 0,
            answers: {},
            markedQuestions: []
        };
        
        // フォームから設定を取得
        let questionCount = parseInt(document.getElementById('questionCount').value) || 10;
        const timeLimit = parseInt(document.getElementById('timeLimit').value) || 150;
        const examType = document.querySelector('input[name="examType"]:checked').value;
        const pastExamYear = examType === 'past' ? document.getElementById('pastExamYear').value : null;
        
        let hasTechChecked = true;
        let hasManagementChecked = true;
        let hasStrategyChecked = true;
        
        // 「全範囲から出題」がチェックされていない場合のみ、各カテゴリのチェックを確認
        if (!document.querySelector('input[name="subject"][value="all"]').checked) {
            // カテゴリのチェックボックスを取得
            const techCheckboxes = document.querySelectorAll('input[name="tech"]');
            const managementCheckboxes = document.querySelectorAll('input[name="management"]');
            const strategyCheckboxes = document.querySelectorAll('input[name="strategy"]');
            
            // 各カテゴリにチェックが入っているか確認
            hasTechChecked = Array.from(techCheckboxes).some(checkbox => checkbox.checked);
            hasManagementChecked = Array.from(managementCheckboxes).some(checkbox => checkbox.checked);
            hasStrategyChecked = Array.from(strategyCheckboxes).some(checkbox => checkbox.checked);
            
            // 1つもチェックされていない場合はエラー
            if (!hasTechChecked && !hasManagementChecked && !hasStrategyChecked) {
                alert('少なくとも1つのカテゴリを選択するか、「全範囲から出題」を選択してください。');
                return;
            }
        }
        
        // 過去問モードの場合は、過去問から問題を取得
        if (examType === 'past') {
            // 選択された年代を取得
            const selectedYear = document.getElementById('pastExamYear').value;
            console.log('選択された年代:', selectedYear);
            
            // すべての過去問を取得
            let pastQuestions = getAllPastQuestions();
            console.log('全過去問数:', pastQuestions.length, '件');
            
            // 年度と季節でフィルタリング
            if (selectedYear && selectedYear !== 'all') {
                // 選択された年度と季節を取得（例: 'r5_spring' -> { year: 2023, season: 'spring' }）
                const yearMap = { 'r5': 2023, 'r4': 2022, 'r3': 2021 }; // 年度のマッピング
                const [yearKey, season] = selectedYear.split('_');
                const year = yearMap[yearKey];
                
                pastQuestions = pastQuestions.filter(question => {
                    // 問題が選択された年度と季節に一致するか確認
                    return question.year === year && question.season === season;
                });
                console.log('フィルタリング後の過去問数:', pastQuestions.length, '件');
                
                // 問題数を選択された年代の全問題数に設定
                questionCount = pastQuestions.length;
            }
            
            // 過去問が存在しない場合はエラー
            if (pastQuestions.length === 0) {
                throw new Error('選択された年代の過去問が見つかりませんでした。');
            }
            
            // 過去問をランダムに選択
            const selectedQuestions = [];
            const questionPool = [...pastQuestions];
            
            // 問題数を制限
            const count = Math.min(questionCount, questionPool.length);
            
            for (let i = 0; i < count; i++) {
                const randomIndex = Math.floor(Math.random() * questionPool.length);
                selectedQuestions.push(questionPool.splice(randomIndex, 1)[0]);
            }
            
            // 試験マネージャーを初期化
            state.examManager = new ExamManager();
            state.examManager.questions = selectedQuestions;
            state.examManager.timeLimit = timeLimit * 60; // 分を秒に変換
            state.examManager.startTime = new Date();
            state.examManager.startTimer();
            
            // 画面を試験画面に切り替え
            showScreen('exam');
            showQuestion(0);
            updateExamHeader();
            return;
        }
        
        // 通常モードの場合は、カテゴリに基づいて問題を取得
        state.examManager = new ExamManager();
        
        // 前回の進捗をクリア
        state.examManager.saveProgress(true);
        
        // 試験設定を初期化
        state.examManager.init({
            questionCount,
            timeLimit,
            categories: {
                tech: document.getElementById('categoryTech').checked,
                management: document.getElementById('categoryManagement').checked,
                strategy: document.getElementById('categoryStrategy').checked
            },
            examType: examType,
            pastExamYear: pastExamYear
        });
        
        // 問題が正しく読み込まれたか確認
        if (!state.examManager.questions || state.examManager.questions.length === 0) {
            console.error('問題が正しく読み込まれていません。');
            console.log('現在の質問リスト:', state.examManager.questions);
            
            // デバッグ用に直接問題を設定
            console.log('デバッグ: サンプル問題を設定します');
            state.examManager.questions = [
                {
                    id: 'q1',
                    text: '2進数 1011 を10進数で表したものはどれか。',
                    type: 'single',
                    category: 'tech',
                    options: [
                        { id: 'q1-o1', text: 'ア. 9', isCorrect: false },
                        { id: 'q1-o2', text: 'イ. 10', isCorrect: false },
                        { id: 'q1-o3', text: 'ウ. 11', isCorrect: true },
                        { id: 'q1-o4', text: 'エ. 12', isCorrect: false }
                    ],
                    explanation: '2進数1011を10進数に変換すると11になります。',
                    points: 1
                }
            ];
            
            if (!state.examManager.questions || state.examManager.questions.length === 0) {
                throw new Error('問題の読み込みに失敗しました。デバッグ用の問題も設定できませんでした。');
            }
            
            console.log('デバッグ: サンプル問題を設定しました', state.examManager.questions);
        }
        
        // 試験画面に移動
        showScreen('exam');
        
        // 最初の問題を表示
        showQuestion(0);
        
        // ヘッダーと進捗を更新
        updateExamHeader();
        updateProgressBar();
        updateNavigationButtons();
        
        // タイマーを開始（init内で既に開始されているが、念のため）
        if (state.examManager && !state.examManager.timerInterval) {
            state.examManager.startTimer();
        }
    } catch (error) {
        console.error('試験の開始中にエラーが発生しました:', error);
        alert('試験の開始中にエラーが発生しました。もう一度お試しください。');
        showScreen('home');
        return;
    }
}

/**
 * 試験ヘッダーを更新する
 */
function updateExamHeader() {
    if (!state.examManager) return;
    
    const totalQuestions = state.examManager.questions.length;
    document.getElementById('totalQuestions').textContent = totalQuestions;
    
    // タイマーイベントを設定
    state.examManager.on('timeUpdate', (time) => {
        const minutes = String(time.minutes).padStart(2, '0');
        const seconds = String(time.seconds).padStart(2, '0');
        document.getElementById('timeRemaining').textContent = `${minutes}:${seconds}`;
        
        // 残り5分を切ったら警告表示
        if (time.totalSeconds <= 300) { // 5分 = 300秒
            document.getElementById('timeRemaining').classList.add('warning');
        }
    });
}

/**
 * サンプル問題を生成する
 */
function generateSampleQuestions() {
    return [
        {
            id: 'q1',
            text: '2進数 1011 を10進数で表したものはどれか。',
            type: 'single',
            options: [
                { id: 'q1-o1', text: 'ア. 9', isCorrect: false },
                { id: 'q1-o2', text: 'イ. 10', isCorrect: false },
                { id: 'q1-o3', text: 'ウ. 11', isCorrect: true },
                { id: 'q1-o4', text: 'エ. 12', isCorrect: false }
            ]
        },
        {
            id: 'q2',
            text: '次のうち、データベースの正規化に関する記述として適切なものはどれか。',
            type: 'single',
            options: [
                { id: 'q2-o1', text: 'ア. データの重複を排除する', isCorrect: true },
                { id: 'q2-o2', text: 'イ. データの暗号化を行う', isCorrect: false },
                { id: 'q2-o3', text: 'ウ. データのバックアップを取得する', isCorrect: false },
                { id: 'q2-o4', text: 'エ. データの整合性を確認する', isCorrect: false }
            ]
        }
    ];
}

/**
 * 問題を表示する
 * @param {number} index - 表示する問題のインデックス
 */
function showQuestion(index) {
    if (!state.examManager || index < 0 || index >= state.examManager.questions.length) {
        return;
    }

    // 現在の問題を更新
    state.examState.currentQuestionIndex = index;
    const question = state.examManager.questions[index];
    
    // 問題文を表示
    document.getElementById('questionText').textContent = `${index + 1}. ${question.text}`;
    
    // 選択肢を表示
    updateQuestionOptions(question);
    
    // 前回の回答を復元
    const savedAnswers = state.examManager.answers[question.id];
    if (savedAnswers && savedAnswers.length > 0) {
        savedAnswers.forEach(answerId => {
            const option = document.querySelector(`input[name="question-${question.id}"][value="${answerId}"]`);
            if (option) {
                option.checked = true;
            }
        });
    } else {
        // 回答がなければチェックを外す
        document.querySelectorAll(`input[name="question-${question.id}"]`).forEach(radio => {
            radio.checked = false;
        });
    }
    
    // 問題番号を更新
    document.getElementById('currentQuestion').textContent = index + 1;
    
    // 進捗バーを更新
    updateProgressBar();
    
    // ナビゲーションボタンの状態を更新
    updateNavigationButtons();
    
    // マーク状態を更新
    updateMarkButton();
}

/**
 * マークボタンの状態を更新する
 */
function updateMarkButton() {
    if (!state.examManager) return;
    
    const currentQuestion = state.examManager.questions[state.examState.currentQuestionIndex];
    const markButton = document.getElementById('markQuestion');
    
    if (state.examManager.isQuestionMarked(currentQuestion.id)) {
        markButton.innerHTML = '<i class="fas fa-star"></i> マークを外す';
        markButton.classList.add('marked');
    } else {
        markButton.innerHTML = '<i class="far fa-star"></i> マークする';
        markButton.classList.remove('marked');
    }
}

/**
 * 進捗バーを更新する
 */
function updateProgressBar() {
    if (!state.examManager) return;
    
    const progress = state.examManager.getProgress();
    const progressBar = document.querySelector('.progress-bar .progress');
    
    if (progressBar) {
        progressBar.style.width = `${progress.progress}%`;
    }
}

/**
 * 問題の選択肢を更新する
 * @param {Object} question - 問題オブジェクト
 */
function updateQuestionOptions(question) {
    const optionsContainer = elements.exam.optionsContainer;
    optionsContainer.innerHTML = '';
    
    question.options.forEach(option => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        
        const input = document.createElement('input');
        input.type = question.type === 'multiple' ? 'checkbox' : 'radio';
        input.name = `q${question.id}`;
        input.id = option.id;
        input.value = option.id;
        
        const label = document.createElement('label');
        label.htmlFor = option.id;
        label.textContent = option.text;
        
        optionDiv.appendChild(input);
        optionDiv.appendChild(label);
        optionsContainer.appendChild(optionDiv);
    });
}

/**
 * 前の問題を表示する
 */
function showPreviousQuestion() {
    const { currentQuestionIndex } = state.examState;
    if (currentQuestionIndex > 0) {
        showQuestion(currentQuestionIndex - 1);
    }
}

/**
 * 次の問題を表示する
 */
function showNextQuestion() {
    const { currentQuestionIndex } = state.examState;
    if (state.examManager && currentQuestionIndex < state.examManager.questions.length - 1) {
        showQuestion(currentQuestionIndex + 1);
    }
}

/**
 * ナビゲーションボタンの状態を更新する
 */
function updateNavigationButtons() {
    const { currentQuestionIndex } = state.examState;
    const { prevQuestion, nextQuestion, submitExam } = elements.exam;
    const totalQuestions = state.examManager ? state.examManager.questions.length : 0;
    
    // 前へボタン
    prevQuestion.disabled = currentQuestionIndex === 0;
    
    // 次へ/採点するボタン
    const isLastQuestion = totalQuestions > 0 && currentQuestionIndex === totalQuestions - 1;
    nextQuestion.style.display = isLastQuestion ? 'none' : 'inline-block';
    submitExam.style.display = isLastQuestion ? 'inline-block' : 'none';
}

/**
 * 試験を終了する確認
 */
function confirmEndExam() {
    if (confirm('試験を終了しますか？\n未回答の問題がある場合、採点されません。')) {
        submitExam();
    }
}

/**
 * 試験を提出する確認
 */
function confirmSubmitExam() {
    if (confirm('試験を提出しますか？\n採点結果が表示されます。')) {
        submitExam();
    }
}

/**
 * 試験を提出する
 */
function submitExam() {
    try {
        if (!state.examManager) {
            throw new Error('試験マネージャーが初期化されていません');
        }
        
        // 試験を終了
        state.examManager.endExam();
        
        // 結果を取得
        const result = state.examManager.calculateResult();
        
        // 結果を保存
        const examResults = JSON.parse(localStorage.getItem('feExam_results') || '[]');
        const examResult = {
            date: new Date().toISOString(),
            score: result.score,
            correctAnswers: result.correctAnswers,
            totalQuestions: result.totalQuestions,
            timeSpent: result.timeSpent,
            passed: result.passed,
            sections: result.sections
        };
        examResults.push(examResult);
        localStorage.setItem('feExam_results', JSON.stringify(examResults));
        
        // 進捗をクリア
        state.examManager.saveProgress(true);
        
        // 結果画面に表示するデータを設定
        updateResultScreen(examResult);
        
        // 結果画面に遷移
        showScreen('result');
        
        // 現在の結果を表示し、過去の結果は非表示に
        document.getElementById('currentExamResult').style.display = 'block';
        document.getElementById('pastExamResults').style.display = 'none';
        
    } catch (error) {
        console.error('試験の提出中にエラーが発生しました:', error);
        alert('試験の提出中にエラーが発生しました。もう一度お試しください。');
    }
}

/**
 * 結果画面を更新する
 * @param {Object} result - 試験結果
 */
function updateResultScreen(result) {
    // スコア表示
    const resultScore = document.getElementById('resultScore');
    if (resultScore) {
        resultScore.textContent = result.score;
    }
    
    // 合格/不合格の表示
    const resultPass = document.getElementById('resultPass');
    if (resultPass) {
        resultPass.textContent = result.passed ? '合格' : '不合格';
        resultPass.className = result.passed ? 'pass' : 'fail';
    }
    
    // 正解数/不正解数
    const correctAnswers = document.getElementById('correctAnswers');
    if (correctAnswers) {
        correctAnswers.textContent = result.correctAnswers;
    }
    
    const wrongAnswers = document.getElementById('wrongAnswers');
    if (wrongAnswers) {
        wrongAnswers.textContent = result.totalQuestions - result.correctAnswers;
    }
    
    // 所要時間
    const timeSpent = document.getElementById('timeSpent');
    if (timeSpent) {
        const minutes = Math.floor(result.timeSpent / 60);
        const seconds = result.timeSpent % 60;
        timeSpent.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }
    
    // 分野別正答率
    if (result.sections) {
        const sectionScores = document.getElementById('sectionScores');
        if (sectionScores) {
            const sections = [
                { key: 'tech', name: 'テクノロジ系' },
                { key: 'management', name: 'マネジメント系' },
                { key: 'strategy', name: 'ストラテジ系' }
            ];
            
            sections.forEach(section => {
                const sectionData = result.sections[section.key];
                if (sectionData) {
                    const percent = sectionData.total > 0 
                        ? Math.round((sectionData.correct / sectionData.total) * 100) 
                        : 0;
                    
                    const progressBar = sectionScores.querySelector(`.${section.key} .progress`);
                    const percentElement = sectionScores.querySelector(`.${section.key} ~ .progress-percent`);
                    
                    if (progressBar) {
                        progressBar.style.width = `${percent}%`;
                    }
                    
                    if (percentElement) {
                        percentElement.textContent = `${percent}%`;
                    }
                }
            });
        }
    }
}

// アプリケーションを初期化
document.addEventListener('DOMContentLoaded', init);
