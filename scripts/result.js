// 結果画面の機能を管理するスクリプト
document.addEventListener('DOMContentLoaded', function() {
    const resultScreen = document.getElementById('resultScreen');
    const backToTopBtn = document.getElementById('backToTopBtn');
    const reviewIncorrectBtn = document.getElementById('reviewIncorrect');
    
    // 結果画面が表示されたときに実行
    if (resultScreen) {
        // トップに戻るボタンの表示/非表示を制御
        window.addEventListener('scroll', toggleBackToTopButton);
        
        // トップに戻るボタンのクリックイベント
        if (backToTopBtn) {
            backToTopBtn.addEventListener('click', scrollToTop);
        }
        
        // 問題一覧の先頭に戻るボタンを追加
        addJumpToTopButton();
        
        // 問題一覧の各項目に「問題を見る」ボタンを追加
        addViewQuestionButtons();
    }
    
    // トップに戻るボタンの表示/非表示を切り替え
    function toggleBackToTopButton() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.remove('hidden');
        } else {
            backToTopBtn.classList.add('hidden');
        }
    }
    
    // トップにスクロールする関数
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // 問題一覧の先頭に戻るボタンを追加する関数
    function addJumpToTopButton() {
        const questionList = document.querySelector('.incorrect-questions-list');
        if (questionList) {
            const jumpToTopBtn = document.createElement('button');
            jumpToTopBtn.id = 'jumpToTopBtn';
            jumpToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i> 一覧の先頭に戻る';
            
            // ボタンのクリックイベント
            jumpToTopBtn.addEventListener('click', function() {
                const questionList = document.querySelector('.incorrect-questions-list');
                if (questionList) {
                    questionList.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
            
            // 問題一覧の前にボタンを追加
            const container = document.querySelector('.incorrect-questions-container');
            if (container) {
                container.insertBefore(jumpToTopBtn, questionList);
            }
        }
    }
    
    // 間違えた問題を確認するボタンのイベント
    if (reviewIncorrectBtn) {
        reviewIncorrectBtn.addEventListener('click', function() {
            // 問題一覧の位置までスクロール
            const questionList = document.querySelector('.incorrect-questions-list');
            if (questionList) {
                questionList.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }
    
    // 問題一覧の各項目に「問題を見る」ボタンを追加する関数
    function addViewQuestionButtons() {
        const questionItems = document.querySelectorAll('.question-item');
        
        questionItems.forEach((item, index) => {
            // 既存のボタンがあればスキップ
            if (item.querySelector('.view-question-btn')) return;
            
            const questionId = item.getAttribute('data-question-id') || `q${index + 1}`;
            const questionElement = document.getElementById(questionId);
            
            if (questionElement) {
                // 問題へのリンクボタンを作成
                const viewBtn = document.createElement('button');
                viewBtn.className = 'view-question-btn';
                viewBtn.innerHTML = '<i class="fas fa-eye"></i> 問題を見る';
                viewBtn.setAttribute('aria-label', `問題${index + 1}を見る`);
                
                // クリックイベントを設定
                viewBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    // 問題の位置までスムーズにスクロール
                    questionElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // ハイライト表示（オプション）
                    questionElement.style.animation = 'highlight 2s ease-out';
                    setTimeout(() => {
                        questionElement.style.animation = '';
                    }, 2000);
                });
                
                // 問題項目にボタンを追加
                const actionsDiv = item.querySelector('.question-item-actions') || document.createElement('div');
                actionsDiv.className = 'question-item-actions';
                actionsDiv.appendChild(viewBtn);
                
                if (!item.querySelector('.question-item-actions')) {
                    item.appendChild(actionsDiv);
                }
            }
        });
    }
});
