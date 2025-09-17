/**
 * 基本情報技術者試験 模擬試験問題データ
 */

const examData = {
    // テクノロジ系
    tech: [
        {
            id: 't001',
            text: '2進数 1011 を10進数で表したものはどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: '離散数学',
            difficulty: 1,
            explanation: '2進数1011を10進数に変換するには、各桁の重みをかけて足し合わせます。\n1×2³ + 0×2² + 1×2¹ + 1×2⁰ = 8 + 0 + 2 + 1 = 11',
            options: [
                { id: 't001-o1', text: 'ア. 9', isCorrect: false },
                { id: 't001-o2', text: 'イ. 10', isCorrect: false },
                { id: 't001-o3', text: 'ウ. 11', isCorrect: true },
                { id: 't001-o4', text: 'エ. 12', isCorrect: false }
            ]
        },
        {
            id: 't002',
            text: '16進数のA5を2進数で表したものはどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: '離散数学',
            difficulty: 1,
            explanation: '16進数のAは10進数で10、5はそのまま5です。それぞれを4桁の2進数に変換すると、A(10) = 1010、5 = 0101 となります。',
            options: [
                { id: 't002-o1', text: 'ア. 10010101', isCorrect: false },
                { id: 't002-o2', text: 'イ. 10100101', isCorrect: true },
                { id: 't002-o3', text: 'ウ. 10101010', isCorrect: false },
                { id: 't002-o4', text: 'エ. 11001010', isCorrect: false }
            ]
        },
        {
            id: 't003',
            text: '次のうち、データベースの正規化に関する記述として適切なものはどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'データベース設計',
            difficulty: 2,
            explanation: '正規化の主な目的は、データの冗長性を排除し、データの整合性を保つことです。これにより、更新時の不整合を防ぎ、ストレージの効率的な利用が可能になります。',
            options: [
                { id: 't003-o1', text: 'ア. データの重複を排除する', isCorrect: true },
                { id: 't003-o2', text: 'イ. データの暗号化を行う', isCorrect: false },
                { id: 't003-o3', text: 'ウ. データのバックアップを取得する', isCorrect: false },
                { id: 't003-o4', text: 'エ. データの整合性を確認する', isCorrect: false }
            ]
        },
        {
            id: 't004',
            text: '次のうち、リレーショナルデータベースの主キーとして適切なものはどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'データベース設計',
            difficulty: 2,
            explanation: '主キーは一意で非NULLの値を持つ必要があります。社員番号は通常、社員を一意に識別するために使用されます。',
            options: [
                { id: 't004-o1', text: 'ア. 社員名', isCorrect: false },
                { id: 't004-o2', text: 'イ. 社員番号', isCorrect: true },
                { id: 't004-o3', text: 'ウ. 所属部署', isCorrect: false },
                { id: 't004-o4', text: 'エ. 入社年月日', isCorrect: false }
            ]
        },
        {
            id: 't005',
            text: 'OSI基本参照モデルのトランスポート層のプロトコルはどれか。',
            type: 'single',
            category: 'ネットワーク',
            subCategory: 'プロトコル',
            difficulty: 3,
            explanation: 'TCPはOSI基本参照モデルのトランスポート層に位置するプロトコルで、信頼性の高い通信を提供します。',
            options: [
                { id: 't005-o1', text: 'ア. HTTP', isCorrect: false },
                { id: 't005-o2', text: 'イ. IP', isCorrect: false },
                { id: 't005-o3', text: 'ウ. TCP', isCorrect: true },
                { id: 't005-o4', text: 'エ. FTP', isCorrect: false }
            ]
        }
    ],
    
    // マネジメント系
    management: [
        {
            id: 'm001',
            text: 'プロジェクトの進捗状況を把握するために使用される図はどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'プロジェクト管理',
            difficulty: 2,
            explanation: 'ガントチャートは、プロジェクトの各タスクの開始日と終了日を視覚的に表し、進捗状況を把握するのに適しています。',
            options: [
                { id: 'm001-o1', text: 'ア. ガントチャート', isCorrect: true },
                { id: 'm001-o2', text: 'イ. パレート図', isCorrect: false },
                { id: 'm001-o3', text: 'ウ. 特性要因図', isCorrect: false },
                { id: 'm001-o4', text: 'エ. ヒストグラム', isCorrect: false }
            ]
        },
        {
            id: 'm002',
            text: 'ITサービスマネジメントにおける「インシデント管理」の説明として適切なものはどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'ITIL',
            difficulty: 3,
            explanation: 'インシデント管理は、ITサービスの通常の運用を妨げる事象を解決し、通常のサービス運用を可能な限り早く復旧させることを目的としています。',
            options: [
                { id: 'm002-o1', text: 'ア. システムの変更を管理するプロセス', isCorrect: false },
                { id: 'm002-o2', text: 'イ. ITサービスの問題の根本原因を特定するプロセス', isCorrect: false },
                { id: 'm002-o3', text: 'ウ. ITサービスの中断を最小限に抑え、通常のサービス運用を迅速に復旧させるプロセス', isCorrect: true },
                { id: 'm002-o4', text: 'エ. IT資産の管理と追跡を行うプロセス', isCorrect: false }
            ]
        }
    ],
    
    // ストラテジ系
    strategy: [
        {
            id: 's001',
            text: 'SWOT分析における「機会(Opportunities)」に該当するものはどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '経営分析手法',
            difficulty: 2,
            explanation: 'SWOT分析の「機会」は、外部環境に存在する自社にとってプラスに働く要因を指します。新しい市場の成長は、企業にとっての機会となります。',
            options: [
                { id: 's001-o1', text: 'ア. 自社の強みを活かせる新しい市場の成長', isCorrect: true },
                { id: 's001-o2', text: 'イ. 競合他社の参入障壁の高さ', isCorrect: false },
                { id: 's001-o3', text: 'ウ. 自社の技術力の高さ', isCorrect: false },
                { id: 's001-o4', text: 'エ. 人材不足による事業拡大の制約', isCorrect: false }
            ]
        },
        {
            id: 's002',
            text: 'BCP（事業継続計画）を策定する上で最初に行うべきことはどれか。',
            type: 'single',
            category: '企業活動',
            subCategory: 'リスクマネジメント',
            difficulty: 3,
            explanation: 'BCP策定の第一歩は、事業への影響度が大きく、優先的に対応すべきリスクを特定するためのBIA（事業影響度分析）を実施することです。',
            options: [
                { id: 's002-o1', text: 'ア. 災害発生時の連絡網を作成する', isCorrect: false },
                { id: 's002-o2', text: 'イ. バックアップサイトを確保する', isCorrect: false },
                { id: 's002-o3', text: 'ウ. 事業への影響度が大きい業務を特定する', isCorrect: true },
                { id: 's002-o4', text: 'エ. 防災訓練を実施する', isCorrect: false }
            ]
        }
    ]
};

/**
 * カテゴリ別に問題を取得する
 * @param {string} category - カテゴリ（tech/management/strategy）
 * @param {number} count - 取得する問題数
 * @returns {Array} 問題の配列
 */
function getQuestionsByCategory(category, count) {
    if (!examData[category]) {
        console.error(`無効なカテゴリです: ${category}`);
        return [];
    }
    
    // ランダムに問題を選択（簡易実装）
    const shuffled = [...examData[category]].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.min(count, shuffled.length));
}

/**
 * 複数カテゴリから問題を取得する
 * @param {Object} categories - カテゴリと問題数のオブジェクト
 * @returns {Array} 問題の配列
 */
function getQuestions(categories) {
    let questions = [];
    
    for (const [category, count] of Object.entries(categories)) {
        if (count > 0) {
            questions = questions.concat(getQuestionsByCategory(category, count));
        }
    }
    
    // 問題をシャッフル
    return questions.sort(() => 0.5 - Math.random());
}

// モジュールとしてエクスポート
export { examData, getQuestionsByCategory, getQuestions };
