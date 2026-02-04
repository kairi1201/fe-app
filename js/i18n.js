export const i18n = (() => {
  let lang = localStorage.getItem('feExam_lang') || (navigator.language?.startsWith('ja') ? 'ja' : 'en');
  const listeners = new Set();

  const dict = {
    ja: {
      'title': '基本情報技術者試験 模擬試験',
      'header.title': '基本情報技術者試験 模擬試験',
      'user.guest': 'ゲスト',
      'user.login': 'ログイン',
      'lang.label': '言語',
      'lang.ja': '日本語',
      'lang.en': 'English',

      'home.welcomeTitle': '基本情報技術者試験 模擬試験へようこそ',
      'home.welcomeText': '本番さながらの模擬試験で、試験対策を効率的に行いましょう。',
      'home.startNewExam': '新しい試験を開始',
      'home.startNewExamDesc': '新規に模擬試験を開始します',
      'home.viewResultsTitle': '過去問参考モード',
      'home.viewResultsDesc': 'これまでの結果を確認',

      'setup.title': '試験の設定',
      'setup.range': '出題範囲',
      'setup.allRange': '全範囲から出題',
      'setup.tech': 'テクノロジ系',
      'setup.management': 'マネジメント系',
      'setup.strategy': 'ストラテジ系',
      'setup.basics': '基礎理論',
      'setup.algo': 'アルゴリズム',
      'setup.hardware': 'ハードウェア',
      'setup.os': 'OS',
      'setup.network': 'ネットワーク',
      'setup.database': 'データベース',
      'setup.security': 'セキュリティ',
      'setup.project': 'プロジェクトマネジメント',
      'setup.service': 'サービスマネジメント',
      'setup.system': 'システム戦略',
      'setup.business': '経営戦略',
      'setup.legal': '法務',
      'setup.examSettings': '試験設定',
      'setup.questionCount': '出題数',
      'setup.q10': '10問（練習用）',
      'setup.q20': '20問（短時間用）',
      'setup.q50': '50問（午前問題相当）',
      'setup.q100': '100問（模擬試験）',
      'setup.timeLimit': '制限時間',
      'setup.t30': '30分',
      'setup.t60': '60分',
      'setup.t90': '90分',
      'setup.t150': '150分（本番相当）',
      'setup.t0': '制限時間なし',
      'btn.back': '戻る',
      'btn.start': '試験を開始',

      'exam.end': '試験を終了',
      'exam.question': '問題',
      'exam.type.single': '単一選択',
      'exam.points': '配点: {points}点',
      'exam.prev': '前へ',
      'exam.mark': 'あとで見る',
      'exam.unmark': 'マークを外す',
      'exam.next': '次へ',
      'exam.submit': '採点する',
      'exam.list': '問題一覧',
      'exam.legend.answered': '回答済み',
      'exam.legend.marked': 'マーク済み',
      'exam.legend.current': '現在',

      'result.title': '試験結果',
      'result.score.outof': '/ 100点',
      'result.scoreLabel': '得点',
      'result.pass': '合格',
      'result.fail': '不合格',
      'result.correct': '正解数',
      'result.wrong': '不正解数',
      'result.time': '所要時間',
      'result.sectionTitle': '分野別正答率',
      'result.tech': 'テクノロジ系',
      'result.management': 'マネジメント系',
      'result.strategy': 'ストラテジ系',
      'result.review': '問題を確認する',
      'result.backHome': 'ホームに戻る',
      'result.newExam': '新しい試験を開始',
      'result.pastTitle': '過去の試験結果',
      'result.backToCurrent': '現在の結果に戻る',

      'review.title': '詳細な結果',
      'review.all': 'すべて',
      'review.incorrect': '不正解の問題',
      'review.marked': 'マークした問題',
      'review.backToResult': '結果画面に戻る',
      'review.noneIncorrect': '不正解の問題はありません。',
      'review.none': '対象の問題はありません。',
      'review.explanation': '解説:',
      'review.noExplanation': '解説はありません。',

      'footer.about': 'このアプリについて',
      'footer.privacy': 'プライバシーポリシー',
      'footer.contact': 'お問い合わせ',

      'modal.confirm': '確認',
      'modal.message': '本当に実行しますか？',
      'modal.cancel': 'キャンセル',
      'modal.ok': 'OK',

      'resume.title': '試験の再開',
      'resume.message': '中断された試験があります。再開しますか？',
      'resume.yes': 'はい',
      'resume.no': 'いいえ',

      'alert.noUnfinished': '続きから再開できる試験が見つかりませんでした。新しい試験を開始してください。',
      'error.resume': '試験の再開中にエラーが発生しました。新しい試験を開始してください。',
      'error.showResults': '試験結果の表示中にエラーが発生しました。',
      'alert.selectAtLeastOne': '少なくとも1つの出題範囲を選択してください。',
      'alert.noQuestions': '出題できる問題が見つかりませんでした。設定を確認してください。',
      'error.start': '試験の開始中にエラーが発生しました。もう一度お試しください。',
      'confirm.end': '試験を終了しますか？\n未回答の問題がある場合、採点されません。',
      'confirm.submit': '試験を提出しますか？\n採点結果が表示されます。',
      'error.submit': '試験の提出中にエラーが発生しました。もう一度お試しください。',

      'past.noResults': '過去の試験結果はありません。',
      'past.datetime': '日時',
      'past.score': 'スコア',
      'past.correct': '正解数',
      'past.time': '時間',
      'past.result': '結果'
    },
    en: {
      'title': 'FE Exam Practice',
      'header.title': 'FE Exam Practice',
      'user.guest': 'Guest',
      'user.login': 'Log in',
      'lang.label': 'Language',
      'lang.ja': '日本語',
      'lang.en': 'English',

      'home.welcomeTitle': 'Welcome to FE Exam Practice',
      'home.welcomeText': 'Prepare efficiently with realistic mock exams.',
      'home.startNewExam': 'Start New Exam',
      'home.startNewExamDesc': 'Begin a new practice exam',
      'home.viewResultsTitle': 'Past Exam Reference',
      'home.viewResultsDesc': 'View your previous results',

      'setup.title': 'Exam Settings',
      'setup.range': 'Question Range',
      'setup.allRange': 'Select from all topics',
      'setup.tech': 'Technology',
      'setup.management': 'Management',
      'setup.strategy': 'Strategy',
      'setup.basics': 'Basic Theory',
      'setup.algo': 'Algorithms',
      'setup.hardware': 'Hardware',
      'setup.os': 'OS',
      'setup.network': 'Networking',
      'setup.database': 'Database',
      'setup.security': 'Security',
      'setup.project': 'Project Management',
      'setup.service': 'Service Management',
      'setup.system': 'System Strategy',
      'setup.business': 'Business Strategy',
      'setup.legal': 'Legal Affairs',
      'setup.examSettings': 'Exam Options',
      'setup.questionCount': 'Number of Questions',
      'setup.q10': '10 questions (practice)',
      'setup.q20': '20 questions (short)',
      'setup.q50': '50 questions (AM equivalent)',
      'setup.q100': '100 questions (full mock)',
      'setup.timeLimit': 'Time Limit',
      'setup.t30': '30 min',
      'setup.t60': '60 min',
      'setup.t90': '90 min',
      'setup.t150': '150 min (full)',
      'setup.t0': 'No time limit',
      'btn.back': 'Back',
      'btn.start': 'Start Exam',

      'exam.end': 'End Exam',
      'exam.question': 'Question',
      'exam.type.single': 'Single Choice',
      'exam.points': 'Points: {points}',
      'exam.prev': 'Previous',
      'exam.mark': 'Mark for Review',
      'exam.unmark': 'Unmark',
      'exam.next': 'Next',
      'exam.submit': 'Submit',
      'exam.list': 'Question List',
      'exam.legend.answered': 'Answered',
      'exam.legend.marked': 'Marked',
      'exam.legend.current': 'Current',

      'result.title': 'Results',
      'result.score.outof': '/ 100 pts',
      'result.scoreLabel': 'Score',
      'result.pass': 'Pass',
      'result.fail': 'Fail',
      'result.correct': 'Correct',
      'result.wrong': 'Incorrect',
      'result.time': 'Time Spent',
      'result.sectionTitle': 'Accuracy by Section',
      'result.tech': 'Technology',
      'result.management': 'Management',
      'result.strategy': 'Strategy',
      'result.review': 'Review Questions',
      'result.backHome': 'Back to Home',
      'result.newExam': 'Start New Exam',
      'result.pastTitle': 'Past Results',
      'result.backToCurrent': 'Back to Current Result',

      'review.title': 'Detailed Results',
      'review.all': 'All',
      'review.incorrect': 'Incorrect',
      'review.marked': 'Marked',
      'review.backToResult': 'Back to Results',
      'review.noneIncorrect': 'No incorrect questions.',
      'review.none': 'No questions to show.',
      'review.explanation': 'Explanation:',
      'review.noExplanation': 'No explanation.',

      'footer.about': 'About',
      'footer.privacy': 'Privacy Policy',
      'footer.contact': 'Contact',

      'modal.confirm': 'Confirm',
      'modal.message': 'Are you sure?',
      'modal.cancel': 'Cancel',
      'modal.ok': 'OK',

      'resume.title': 'Resume Exam',
      'resume.message': 'An unfinished exam was found. Do you want to resume?',
      'resume.yes': 'Yes',
      'resume.no': 'No',

      'alert.noUnfinished': 'No exam found to resume. Please start a new one.',
      'error.resume': 'An error occurred while resuming. Please start a new exam.',
      'error.showResults': 'An error occurred while showing results.',
      'alert.selectAtLeastOne': 'Please select at least one category.',
      'alert.noQuestions': 'No questions found. Please review your settings.',
      'error.start': 'An error occurred while starting the exam. Please try again.',
      'confirm.end': 'End the exam now?\nUnanswered questions will not be graded.',
      'confirm.submit': 'Submit your exam?\nYour score will be shown.',
      'error.submit': 'An error occurred while submitting. Please try again.',

      'past.noResults': 'No past exam results.',
      'past.datetime': 'Date/Time',
      'past.score': 'Score',
      'past.correct': 'Correct',
      'past.time': 'Time',
      'past.result': 'Result'
    }
  };

  function t(key, vars) {
    const s = (dict[lang] && dict[lang][key]) || (dict.ja[key]) || '';
    if (!vars) return s;
    return s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  }

  function setLang(next) {
    if (next !== 'ja' && next !== 'en') return;
    lang = next;
    localStorage.setItem('feExam_lang', lang);
    document.documentElement.setAttribute('lang', lang);
    applyTranslations();
    listeners.forEach(fn => fn(lang));
  }

  function applyTranslations() {
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const points = el.getAttribute('data-i18n-points');
      const text = t(key, points ? { points } : undefined);
      if (text) el.textContent = text;
    });
  }

  function onChange(cb) {
    listeners.add(cb);
    return () => listeners.delete(cb);
  }

  // initial lang attribute
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('lang', lang);
  }

  return { t, setLang, applyTranslations, onChange, get lang() { return lang; } };
})();
