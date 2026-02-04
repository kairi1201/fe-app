/**
 * 基本情報技術者試験 模擬試験アプリ
 * メインアプリケーションファイル（簡易版）
 */

import { ExamManager } from './exam.js';
import { examData, getQuestionsByCategory, getQuestions } from './data.js';
import { pastExamQuestions, getAllPastQuestions } from '../data/past_questions.js';
import { i18n } from './i18n.js';

// アプリケーションの状態
const state = {
    currentScreen: 'home',
    examState: null,
    examResults: [],
    examMode: 'exam',
};


// テーマ
const THEME_KEY = 'feExam_theme';

function applyTheme(theme) {
    const root = document.documentElement;
    const isDark = theme === 'dark';
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');

    // トグルボタンUI更新
    const btn = document.getElementById('themeToggle');
    if (btn) {
        btn.setAttribute('aria-pressed', String(isDark));
        btn.innerHTML = isDark
            ? '<i class="fas fa-sun"></i>'
            : '<i class="fas fa-moon"></i>';
    }

}

// 練習モード用: 即時フィードバックを表示
function showExamImmediateFeedback() {
    try {
        if (!state.examManager) return;
        if (state.examMode !== 'practice') return;
        const q = state.examManager.getCurrentQuestion();
        if (!q || !Array.isArray(q.options)) return;
        const correctIds = new Set(q.options.filter(o => o.isCorrect).map(o => o.id));
        const nodes = elements.exam.optionsContainer.querySelectorAll('.option');
        nodes.forEach(node => {
            const optId = node.dataset.optionId || node.querySelector('input')?.value;
            node.classList.remove('correct', 'incorrect');
            if (optId && correctIds.has(optId)) {
                node.classList.add('correct');
            } else {
                node.classList.add('incorrect');
            }
        });
        const examExp = document.getElementById('examExplanation');
        if (examExp) {
            examExp.textContent = q.explanation ? `解説: ${q.explanation}` : '';
            examExp.style.display = q.explanation ? 'block' : 'none';
        }
    } catch (e) {
        console.error('即時フィードバック表示中のエラー', e);
    }
}

function initTheme() {
    // 保存済み > システム設定 の順で適用
    let theme = localStorage.getItem(THEME_KEY);
    if (!theme) {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        theme = prefersDark ? 'dark' : 'light';
    }
    applyTheme(theme);

    const btn = document.getElementById('themeToggle');
    if (btn) {
        btn.addEventListener('click', () => {
            const next = (document.documentElement.getAttribute('data-theme') === 'dark') ? 'light' : 'dark';
            localStorage.setItem(THEME_KEY, next);
            applyTheme(next);
        });
    }
}

// --- SRS（復習モード）用ヘルパー ---
const SRS_KEY = 'feExam_srs';

function loadSRS() {
    try {
        return JSON.parse(localStorage.getItem(SRS_KEY) || '{}');
    } catch (e) {
        return {};
    }
}

function saveSRS(srs) {
    localStorage.setItem(SRS_KEY, JSON.stringify(srs));
}

function addDays(date, days) {
    const d = new Date(date);
    d.setDate(d.getDate() + days);
    return d;
}

function nextDueFromLevel(level) {
    switch (level) {
        case 0: return new Date();
        case 1: return addDays(new Date(), 1);
        case 2: return addDays(new Date(), 3);
        case 3: return addDays(new Date(), 7);
        default: return addDays(new Date(), 14);
    }
}

function upsertSRSFromResult(examResult) {
    const srs = loadSRS();
    const markedSet = new Set(examResult.markedQuestions || []);
    (examResult.detailedResults || []).forEach((r) => {
        const needsReview = !r.isCorrect || markedSet.has(r.questionId);
        if (!needsReview) return;
        const q = (examResult.questions || []).find(q => q.id === r.questionId);
        if (!q) return;
        const id = `snap-${examResult.date}-${r.questionId}`;
        const prev = srs[id] || { level: 0 };
        srs[id] = {
            id,
            level: prev.level || 0,
            nextDue: (prev.nextDue ? new Date(prev.nextDue) : new Date()).toISOString(),
            snapshot: {
                id,
                text: q.text,
                type: q.type || 'single',
                options: q.options,
                explanation: r.explanation || ''
            }
        };
    });
    saveSRS(srs);
    updateReviewBadge();
}

function getDueSRS() {
    const now = new Date();
    const srs = loadSRS();
    return Object.values(srs).filter(e => new Date(e.nextDue) <= now);
}

function updateReviewBadge() {
    const due = getDueSRS().length;
    if (elements.home.reviewDueCount) {
        elements.home.reviewDueCount.textContent = String(due);
    }
}

let practiceQueue = [];
let practiceIndex = 0;

function startPracticeMode() {
    practiceQueue = getDueSRS().map(e => e.snapshot);
    practiceIndex = 0;
    if (practiceQueue.length === 0) {
        alert('本日復習する問題はありません。');
        return;
    }
    showScreen('practice');
    renderPracticeQuestion();
}

function renderPracticeQuestion() {
    const item = practiceQueue[practiceIndex];
    if (!item) {
        alert('復習が完了しました。');
        showScreen('home');
        updateReviewBadge();
        return;
    }
    elements.practice.qNum.textContent = String(practiceIndex + 1);
    elements.practice.questionText.textContent = `${practiceIndex + 1}. ${item.text}`;
    const cont = elements.practice.optionsContainer;
    cont.innerHTML = '';
    (item.options || []).forEach(opt => {
        const div = document.createElement('div');
        div.className = 'option';
        div.dataset.optionId = opt.id;
        const input = document.createElement('input');
        input.type = item.type === 'multiple' ? 'checkbox' : 'radio';
        input.name = `practice-${item.id}`;
        input.id = `practice-${item.id}-${opt.id}`;
        input.value = opt.id;
        const label = document.createElement('label');
        label.htmlFor = input.id;
        label.textContent = opt.text;
        div.appendChild(input);
        div.appendChild(label);
        cont.appendChild(div);
    });
    elements.practice.explanation.style.display = 'none';
    elements.practice.explanation.textContent = item.explanation ? `解説: ${item.explanation}` : '';
    elements.practice.showAnswer.style.display = 'inline-block';
    elements.practice.easy.style.display = 'none';
    elements.practice.hard.style.display = 'none';
}

function showPracticeAnswer() {
    elements.practice.explanation.style.display = 'block';
    elements.practice.showAnswer.style.display = 'none';
    elements.practice.easy.style.display = 'inline-block';
    elements.practice.hard.style.display = 'inline-block';

    // 正解は緑、不正解は赤でハイライト
    const item = practiceQueue[practiceIndex];
    if (item && Array.isArray(item.options)) {
        const correctIds = new Set(item.options.filter(o => o.isCorrect).map(o => o.id));
        const nodes = elements.practice.optionsContainer.querySelectorAll('.option');
        nodes.forEach(node => {
            const optId = node.dataset.optionId || node.querySelector('input')?.value;
            node.classList.remove('correct', 'incorrect');
            if (optId && correctIds.has(optId)) {
                node.classList.add('correct');
            } else {
                node.classList.add('incorrect');
            }
        });
    }
}

function finishPracticeRating(easy) {
    const srs = loadSRS();
    const snap = practiceQueue[practiceIndex];
    const entry = Object.values(srs).find(v => v.snapshot && v.snapshot.id === snap.id);
    if (entry) {
        let lvl = entry.level || 0;
        lvl = easy ? Math.min(lvl + 1, 4) : Math.max(lvl - 1, 0);
        entry.level = lvl;
        entry.nextDue = nextDueFromLevel(lvl).toISOString();
        srs[entry.id] = entry;
        saveSRS(srs);
    }
    practiceIndex++;
    renderPracticeQuestion();
}

function skipPractice() {
    practiceIndex++;
    renderPracticeQuestion();
}

function endPractice() {
    showScreen('home');
    updateReviewBadge();
}

// DOM要素の取得
const elements = {
    screens: {
        home: document.getElementById('homeScreen'),
        examSetup: document.getElementById('examSetupScreen'),
        exam: document.getElementById('examScreen'),
        result: document.getElementById('resultScreen'),
        review: document.getElementById('reviewScreen'), // 詳細結果画面を追加
        practice: document.getElementById('practiceScreen'),
    },
    // ホーム画面の要素
    home: {
        startNewExam: document.getElementById('startNewExam'),
        viewResults: document.getElementById('viewResults'),
        startReview: document.getElementById('startReview'),
        reviewDueCount: document.getElementById('reviewDueCount'),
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
        optionsContainer: document.getElementById('optionsContainer'),
        showAnswer: document.getElementById('examShowAnswer')
    },
    // 結果画面の要素
    result: {
        newExam: document.getElementById('newExam'),
        backToHomeFromResult: document.getElementById('backToHomeFromResult'),
        reviewExam: document.getElementById('reviewExam')
    },
    practice: {
        qNum: document.getElementById('practiceQNum'),
        questionText: document.getElementById('practiceQuestionText'),
        optionsContainer: document.getElementById('practiceOptionsContainer'),
        explanation: document.getElementById('practiceExplanation'),
        showAnswer: document.getElementById('practiceShowAnswer'),
        easy: document.getElementById('practiceEasy'),
        hard: document.getElementById('practiceHard'),
        skip: document.getElementById('practiceSkip'),
        end: document.getElementById('practiceEnd')
    },
};

/**
 * 初期化関数
 */
function init() {
    // イベントリスナーの設定
    setupEventListeners();
    // 言語セレクタ初期化
    const langSelect = document.getElementById('langSelect');
    if (langSelect) {
        langSelect.value = i18n.lang;
        langSelect.addEventListener('change', (e) => {
            i18n.setLang(e.target.value);
        });
    }
    // 翻訳適用
    i18n.applyTranslations();
    // テーマ初期化
    initTheme();
    // 復習バッジ更新
    updateReviewBadge();
    
    // 中断された試験があるか確認
    checkForUnfinishedExam();
}

/**
 * 中断された試験の有無を確認し、再開を促す
 */
function checkForUnfinishedExam() {
    const savedProgress = localStorage.getItem('feExam_progress');

    if (savedProgress) {
        const modal = document.getElementById('confirmModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalMessage = document.getElementById('modalMessage');
        const modalConfirm = document.getElementById('modalConfirm');
        const modalCancel = document.getElementById('modalCancel');

        modalTitle.textContent = i18n.t('resume.title');
        modalMessage.textContent = i18n.t('resume.message');
        modalConfirm.textContent = i18n.t('resume.yes');
        modalCancel.textContent = i18n.t('resume.no');

        // イベントリスナーを一度だけ設定
        const handleConfirm = () => {
            modal.style.display = 'none';
            continueLastExam();
            modalConfirm.removeEventListener('click', handleConfirm);
            modalCancel.removeEventListener('click', handleCancel);
        };

        const handleCancel = () => {
            localStorage.removeItem('feExam_progress');
            modal.style.display = 'none';
            showScreen('home');
            modalConfirm.removeEventListener('click', handleConfirm);
            modalCancel.removeEventListener('click', handleCancel);
        };

        modalConfirm.addEventListener('click', handleConfirm);
        modalCancel.addEventListener('click', handleCancel);

        modal.style.display = 'flex';
    } else {
        // 最初の画面を表示
        showScreen('home');
    }
}

/**
 * イベントリスナーの設定
 */
function setupEventListeners() {
    // ホーム画面のイベント
    elements.home.startNewExam.addEventListener('click', () => showScreen('examSetup'));
    elements.home.viewResults.addEventListener('click', () => {
        showExamResults();
        showScreen('result');
    });

    // 試験設定画面のイベント
    elements.examSetup.backToHome.addEventListener('click', () => showScreen('home'));
    elements.examSetup.startExam.addEventListener('click', startNewExam);

    // 出題範囲変更時の制御
    const questionCountSelect = document.getElementById('questionCount');
    const questionCountNote = document.getElementById('questionCountNote');
    
    function updateQuestionCountOptions() {
        const isAllSubjects = document.querySelector('input[name="subject"][value="all"]').checked;
        const hasDetailedSelection = !isAllSubjects && (
            document.querySelectorAll('input[name="tech"]:checked').length > 0 ||
            document.querySelectorAll('input[name="management"]:checked').length > 0 ||
            document.querySelectorAll('input[name="strategy"]:checked').length > 0
        );
        
        if (hasDetailedSelection) {
            // 詳細範囲選択時：10問のみ選択可能
            questionCountSelect.value = '10';
            questionCountNote.style.display = 'block';
            document.querySelectorAll('.full-range-only').forEach(option => {
                option.style.display = 'none';
                option.disabled = true;
            });
        } else {
            // 全範囲選択時：すべての選択肢を表示
            questionCountNote.style.display = 'none';
            document.querySelectorAll('.full-range-only').forEach(option => {
                option.style.display = 'block';
                option.disabled = false;
            });
        }
    }
    
    // 全範囲チェックボックスのイベント
    const allSubjectCheckbox = document.querySelector('input[name="subject"][value="all"]');
    const detailedCheckboxes = document.querySelectorAll('input[name="tech"], input[name="management"], input[name="strategy"]');
    
    allSubjectCheckbox.addEventListener('change', function() {
        if (this.checked) {
            // 全範囲が選択された場合、詳細範囲のチェックを外す
            detailedCheckboxes.forEach(cb => cb.checked = false);
        }
        updateQuestionCountOptions();
    });
    
    // 詳細範囲チェックボックスのイベント
    detailedCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                // 詳細範囲が選択された場合、全範囲のチェックを外す
                allSubjectCheckbox.checked = false;
            }
            updateQuestionCountOptions();
        });
    });
    
    // 出題数選択の変更イベント（詳細範囲選択時に10問以外を選択できないように）
    questionCountSelect.addEventListener('change', function() {
        const isAllSubjects = allSubjectCheckbox.checked;
        const hasDetailedSelection = !isAllSubjects && (
            document.querySelectorAll('input[name="tech"]:checked').length > 0 ||
            document.querySelectorAll('input[name="management"]:checked').length > 0 ||
            document.querySelectorAll('input[name="strategy"]:checked').length > 0
        );
        
        if (hasDetailedSelection && this.value !== '10') {
            this.value = '10';
        }
    });
    
    // 初期状態を設定
    updateQuestionCountOptions();

    // モード変更時に制限時間を自動調整
    const modeSelectEl = document.getElementById('examMode');
    const timeLimitEl = document.getElementById('timeLimit');
    if (modeSelectEl && timeLimitEl) {
        modeSelectEl.addEventListener('change', () => {
            const isPractice = modeSelectEl.value === 'practice';
            if (isPractice) {
                timeLimitEl.value = '0';
                timeLimitEl.setAttribute('disabled', 'true');
            } else {
                timeLimitEl.removeAttribute('disabled');
                if (timeLimitEl.value === '0') {
                    timeLimitEl.value = '150';
                }
            }
        });
    }

    // 試験画面のイベント
    elements.exam.prevQuestion.addEventListener('click', showPreviousQuestion);
    elements.exam.nextQuestion.addEventListener('click', showNextQuestion);
    elements.exam.submitExam.addEventListener('click', confirmSubmitExam);
    elements.exam.endExam.addEventListener('click', confirmEndExam);

    // マークボタンのイベント
    document.getElementById('markQuestion').addEventListener('click', () => {
        if (state.examManager) {
            state.examManager.toggleMarkQuestion();
            updateMarkButton();
        }
    });

    // 回答選択のイベント
    elements.exam.optionsContainer.addEventListener('change', (e) => {
        if (e.target.name.startsWith('q')) {
            const questionId = state.examManager.getCurrentQuestion().id;
            const selectedOption = e.target.value;
            state.examManager.saveAnswer(questionId, [selectedOption]);
            // 練習モードの場合は即時フィードバック
            showExamImmediateFeedback();
        }
    });
    // クリック（ラベルなど）でも即時フィードバック
    elements.exam.optionsContainer.addEventListener('click', (e) => {
        const el = e.target;
        if (!el) return;
        if (el.tagName === 'LABEL' || el.tagName === 'INPUT') {
            showExamImmediateFeedback();
        }
    });

    // 結果画面のイベント
    elements.result.newExam.addEventListener('click', () => showScreen('examSetup'));
    elements.result.backToHomeFromResult.addEventListener('click', () => showScreen('home'));
    elements.result.reviewExam.addEventListener('click', () => {
        const latestResult = state.examResults[state.examResults.length - 1];
        if (latestResult) {
            renderQuestionReview(latestResult, 'all');
            showScreen('review');
        }
    });
    if (elements.exam.showAnswer) {
        elements.exam.showAnswer.addEventListener('click', showExamImmediateFeedback);
    }

    // 復習モード（SRS）イベント
    if (elements.home.startReview) {
        elements.home.startReview.addEventListener('click', startPracticeMode);
    }
    if (elements.practice.showAnswer) elements.practice.showAnswer.addEventListener('click', showPracticeAnswer);
    if (elements.practice.easy) elements.practice.easy.addEventListener('click', () => finishPracticeRating(true));
    if (elements.practice.hard) elements.practice.hard.addEventListener('click', () => finishPracticeRating(false));
    if (elements.practice.skip) elements.practice.skip.addEventListener('click', skipPractice);
    if (elements.practice.end) elements.practice.end.addEventListener('click', endPractice);
    // 選択肢を選んだら自動で答えを表示
    if (elements.practice.optionsContainer) {
        elements.practice.optionsContainer.addEventListener('change', showPracticeAnswer);
        elements.practice.optionsContainer.addEventListener('click', (e) => {
            if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'LABEL')) {
                showPracticeAnswer();
            }
        });
    }

    // 詳細結果画面のイベント
    document.getElementById('backToResult').addEventListener('click', () => showScreen('result'));

    // 過去の結果を表示するボタン
    document.getElementById('viewResults')?.addEventListener('click', showExamResults);

    // 現在の結果に戻るボタン
    document.getElementById('backToCurrentResult')?.addEventListener('click', () => {
        document.getElementById('currentExamResult').style.display = 'block';
        document.getElementById('pastExamResults').style.display = 'none';
    });

    // 結果フィルターボタンのイベントリスナー
    const resultFilters = document.querySelectorAll('.detailed-results .result-actions');
    if (resultFilters) {
        resultFilters.forEach(rf => {
            rf.addEventListener('click', (e) => {
                if (e.target.tagName === 'BUTTON') {
                    const filter = e.target.dataset.filter;
                    
                    // 同じコンテナ内の他のボタンから 'active' クラスを削除
                    rf.querySelectorAll('button').forEach(btn => btn.classList.remove('active'));
                    // クリックされたボタンに 'active' クラスを追加
                    e.target.classList.add('active');
                    
                    // 最新の結果を取得してレビューを再描画
                    const latestResult = state.examResults[state.examResults.length - 1];
                    if (latestResult) {
                        renderQuestionReview(latestResult, filter);
                    }
                }
            });
        });
    }

    // 出題範囲のチェックボックスの連動
    const allSubjectsCheckbox = document.querySelector('input[name="subject"][value="all"]');
    const categoryCheckboxes = document.querySelectorAll('input[name="tech"], input[name="management"], input[name="strategy"]');

    allSubjectsCheckbox.addEventListener('change', () => {
        if (allSubjectsCheckbox.checked) {
            categoryCheckboxes.forEach(checkbox => {
                checkbox.checked = false;
            });
        }
    });

    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            if (Array.from(categoryCheckboxes).some(cb => cb.checked)) {
                allSubjectsCheckbox.checked = false;
            }
        });
    });

}


/**
 * 画面を切り替える
 * @param {string} screenName - 表示する画面の名前
 */
function showScreen(screenName) {
    // 現在の画面を非表示
    Object.values(elements.screens).forEach(screen => {
        if (screen && screen.classList) {
            screen.classList.remove('active');
        }
    });
    
    // 新しい画面を表示
    const target = elements.screens[screenName];
    if (target && target.classList) {
        target.classList.add('active');
    } else {
        console.warn('指定された画面が見つかりません:', screenName);
        return;
    }
    state.currentScreen = screenName;
    
    // スクロールを一番上に移動
    window.scrollTo(0, 0);
}

/**
 * 前回の試験を続ける
 */
function continueLastExam() {
    try {
        const savedProgress = localStorage.getItem('feExam_progress');
        if (!savedProgress) {
            alert(i18n.t('alert.noUnfinished'));
            return;
        }

        const progress = JSON.parse(savedProgress);

        // 試験マネージャーを初期化し、進捗を復元
        state.examManager = new ExamManager();
        const loaded = state.examManager.loadProgress();

        if (!loaded) {
            throw new Error('resume_failed');
        }

        // アプリケーションの状態も復元
        state.examState = {
            currentQuestionIndex: progress.currentQuestionIndex,
            answers: progress.answers,
            markedQuestions: progress.markedQuestions
        };

        showScreen('exam');
        showQuestion(state.examManager.currentQuestionIndex);

        updateExamHeader();
        updateProgressBar();
        updateNavigationButtons();

    } catch (error) {
        console.error('試験の再開中にエラーが発生しました:', error);
        alert(i18n.t('error.resume'));
        localStorage.removeItem('feExam_progress'); // 破損したデータを削除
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
                resultsContainer.innerHTML = `<p>${i18n.t('past.noResults')}</p>`;
            } else {
                // 日付の新しい順にソート
                examResults.sort((a, b) => new Date(b.date) - new Date(a.date));
                
                const resultsHTML = `
                    <div class="results-table-container">
                        <table class="results-table">
                            <thead>
                                <tr>
                                    <th>${i18n.t('past.datetime')}</th>
                                    <th>${i18n.t('past.score')}</th>
                                    <th>${i18n.t('past.correct')}</th>
                                    <th>${i18n.t('past.time')}</th>
                                    <th>${i18n.t('past.result')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${examResults.map((result, index) => `
                                    <tr>
                                        <td>${new Date(result.date).toLocaleString()}</td>
                                        <td>${result.score}${i18n.lang==='ja'?'点':''}</td>
                                        <td>${result.correctAnswers}/${result.totalQuestions}${i18n.lang==='ja'?'問':''}</td>
                                        <td>${Math.floor(result.timeSpent / 60)}${i18n.lang==='ja'?'分':'m'}${result.timeSpent % 60}${i18n.lang==='ja'?'秒':'s'}</td>
                                        <td class="${result.passed ? 'pass' : 'fail'}">
                                            ${result.passed ? i18n.t('result.pass') : i18n.t('result.fail')}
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
        alert(i18n.t('error.showResults'));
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
        const timeLimitMinutes = parseInt(document.getElementById('timeLimit').value) || 150;
        const modeSelect = document.getElementById('examMode');
        state.examMode = modeSelect ? (modeSelect.value === 'practice' ? 'practice' : 'exam') : 'exam';
        
        let selectedQuestions;

        // 全範囲モード
        const isAllSubjects = document.querySelector('input[name="subject"][value="all"]').checked;
        const selectedSubCategories = [];
        const mainCategories = new Set();

        if (isAllSubjects) {
            mainCategories.add('tech');
            mainCategories.add('management');
            mainCategories.add('strategy');
        } else {
            document.querySelectorAll('input[name="tech"]:checked').forEach(cb => {
                selectedSubCategories.push(cb.value);
                mainCategories.add('tech');
            });
            document.querySelectorAll('input[name="management"]:checked').forEach(cb => {
                selectedSubCategories.push(cb.value);
                mainCategories.add('management');
            });
            document.querySelectorAll('input[name="strategy"]:checked').forEach(cb => {
                selectedSubCategories.push(cb.value);
                mainCategories.add('strategy');
            });
        }

        if (mainCategories.size === 0) {
            alert(i18n.t('alert.selectAtLeastOne'));
            return;
        }

        const categoryCounts = {};
        const mainCategoryArray = Array.from(mainCategories);
        const baseCount = Math.floor(questionCount / mainCategoryArray.length);
        let remainder = questionCount % mainCategoryArray.length;

        mainCategoryArray.forEach(mainCat => {
            categoryCounts[mainCat] = baseCount;
            if (remainder > 0) {
                categoryCounts[mainCat]++;
                remainder--;
            }
        });

        let questionsFromAllCategories = getQuestions(categoryCounts);

        // サブカテゴリが選択されている場合はフィルタリング
        if (selectedSubCategories.length > 0) {
            const subCategoryMap = {
                'basics': '基礎理論',
                'algo': 'アルゴリズム',
                'hardware': 'ハードウェア',
                'os': 'OS',
                'network': 'ネットワーク',
                'database': 'データベース',
                'security': 'セキュリティ',
                'project': 'プロジェクトマネジメント',
                'service': 'サービスマネジメント',
                'system': 'システム戦略',
                'business': '経営戦略',
                'legal': '法務'
            };
            const selectedCategoryNames = selectedSubCategories.map(sc => subCategoryMap[sc]);
            questionsFromAllCategories = questionsFromAllCategories.filter(q => selectedCategoryNames.includes(q.category));
        }

        selectedQuestions = questionsFromAllCategories.sort(() => 0.5 - Math.random()).slice(0, questionCount);
        
        // 試験マネージャーを初期化
        state.examManager = new ExamManager();
        state.examManager.questions = selectedQuestions;
        // 制限時間: 練習モードは実質無制限（非常に大きな値）
        const timeLimitSeconds = (state.examMode === 'practice' || timeLimitMinutes === 0) ? 999999999 : (timeLimitMinutes * 60);
        state.examManager.timeLimit = timeLimitSeconds;
        state.examManager.startTime = new Date();
        state.examManager.startTimer();
        
        // 問題が正しく読み込まれたか確認
        if (!state.examManager.questions || state.examManager.questions.length === 0) {
            alert(i18n.t('alert.noQuestions'));
            showScreen('examSetup'); // 設定画面に戻る
            return;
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
        alert(i18n.t('error.start'));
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
        const timeEl = document.getElementById('timeRemaining');
        if (state.examMode === 'practice') {
            timeEl.textContent = `--:--`;
            timeEl.classList.remove('warning');
            return;
        }
        const minutes = String(time.minutes).padStart(2, '0');
        const seconds = String(time.seconds).padStart(2, '0');
        timeEl.textContent = `${minutes}:${seconds}`;
        // 残り5分を切ったら警告表示
        if (time.totalSeconds <= 300) {
            timeEl.classList.add('warning');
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
    // 解説を初期化
    const examExp = document.getElementById('examExplanation');
    if (examExp) {
        examExp.style.display = 'none';
        examExp.textContent = '';
    }
    // 練習モード時は「答えを見る」ボタンを表示、本番は非表示
    if (elements.exam.showAnswer) {
        elements.exam.showAnswer.style.display = state.examMode === 'practice' ? 'inline-block' : 'none';
    }
    // 前の問題のハイライトをリセット
    elements.exam.optionsContainer.querySelectorAll('.option').forEach(node => {
        node.classList.remove('correct', 'incorrect');
    });
    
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
        markButton.innerHTML = `<i class="fas fa-star"></i> ${i18n.t('exam.unmark')}`;
        markButton.classList.add('marked');
    } else {
        markButton.innerHTML = `<i class="far fa-star"></i> ${i18n.t('exam.mark')}`;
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
        optionDiv.dataset.optionId = option.id;
        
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
    if (confirm(i18n.t('confirm.end'))) {
        submitExam();
    }
}

/**
 * 試験を提出する確認
 */
function confirmSubmitExam() {
    if (confirm(i18n.t('confirm.submit'))) {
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
            sections: result.sections,
            detailedResults: result.results, // 詳細な結果を追加
            questions: state.examManager.questions, // 問題全体も保存
            markedQuestions: result.markedQuestions // マークした問題のIDリストを追加
        };
        state.examResults.push(examResult); // アプリケーションの状態にも保存
        
        // 過去の結果をlocalStorageに保存
        const pastResults = JSON.parse(localStorage.getItem('feExam_results') || '[]');
        pastResults.push(examResult);
        localStorage.setItem('feExam_results', JSON.stringify(pastResults));
        
        // 進捗をクリア
        state.examManager.saveProgress(true);

        // SRSに反映
        upsertSRSFromResult(examResult);
        
        // 結果画面に表示するデータを設定
        updateResultScreen(examResult);
        
        // 結果画面に遷移
        showScreen('result');
        
        // 現在の結果を表示し、過去の結果は非表示に
        document.getElementById('currentExamResult').style.display = 'block';
        document.getElementById('pastExamResults').style.display = 'none';
        
    } catch (error) {
        console.error('試験の提出中にエラーが発生しました:', error);
        alert(i18n.t('error.submit'));
    }
}

/**
 * 結果画面を更新する
 * @param {Object} result - 試験結果
 */
function updateResultScreen(result) {
    // スコア表示
    document.getElementById('resultScore').textContent = result.score;
    
    // 合格/不合格の表示
    const resultPass = document.getElementById('resultPass');
    resultPass.textContent = result.passed ? i18n.t('result.pass') : i18n.t('result.fail');
    resultPass.className = `pass-fail ${result.passed ? 'pass' : 'fail'}`;
    
    // 正解数/不正解数
    document.getElementById('correctAnswers').textContent = result.correctAnswers;
    document.getElementById('wrongAnswers').textContent = result.totalQuestions - result.correctAnswers;
    
    // 所要時間
    const minutes = Math.floor(result.timeSpent / 60);
    const seconds = result.timeSpent % 60;
    document.getElementById('timeSpent').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    // 分野別正答率
    if (result.sections) {
        const sectionScores = document.getElementById('sectionScores');
        Object.keys(result.sections).forEach(key => {
            const sectionData = result.sections[key];
            const percent = sectionData.total > 0 ? Math.round((sectionData.correct / sectionData.total) * 100) : 0;
            
            const progressEl = sectionScores.querySelector(`.progress-item .${key}`);
            const percentEl = progressEl?.closest('.progress-item').querySelector('.progress-percent');

            if (progressEl) progressEl.style.width = `${percent}%`;
            if (percentEl) percentEl.textContent = `${percent}%`;
        });
    }

}

/**
 * 詳細な結果（問題レビュー）を描画する
 * @param {Object} result - 試験結果オブジェクト
 * @param {string} filter - 'all', 'incorrect', 'marked' のいずれか
 */
function renderQuestionReview(result, filter = 'all') {
    const reviewContainer = document.getElementById('questionReviewNew');
    if (!reviewContainer || !result.detailedResults || !result.questions) {
        reviewContainer.innerHTML = '<p>レビューできる問題がありません。</p>';
        return;
    }

    let filteredResults = result.detailedResults;

    if (filter === 'incorrect') {
        filteredResults = result.detailedResults.filter(r => !r.isCorrect);
    } else if (filter === 'marked') {
        const markedIds = result.markedQuestions || [];
        filteredResults = result.detailedResults.filter(r => markedIds.includes(r.questionId));
    }

    if (filteredResults.length === 0) {
        reviewContainer.innerHTML = `<p>${filter === 'incorrect' ? i18n.t('review.noneIncorrect') : i18n.t('review.none')}</p>`;
        return;
    }

    reviewContainer.innerHTML = filteredResults.map(res => {
        const question = result.questions.find(q => q.id === res.questionId);
        if (!question) return '';

        const optionsHtml = question.options.map(opt => {
            let className = 'option';
            const isUserAnswer = res.userAnswer.includes(opt.id);
            const isCorrectAnswer = opt.isCorrect;

            if (isCorrectAnswer) {
                className += ' correct'; // 正解の選択肢
            } else if (isUserAnswer && !isCorrectAnswer) {
                className += ' selected'; // ユーザーが選んだ不正解の選択肢
            }

            return `<li class="${className}">${opt.text}</li>`;
        }).join('');

        return `
            <div class="incorrect-question">
                <p>${question.text}</p>
                <ul class="options">${optionsHtml}</ul>
                <div class="explanation">
                    <strong>${i18n.t('review.explanation')}</strong> ${question.explanation || i18n.t('review.noExplanation')}
                </div>
            </div>
        `;
    }).join('');
}

// アプリケーションを初期化
document.addEventListener('DOMContentLoaded', init);
