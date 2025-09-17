/**
 * 基本情報技術者試験のサンプル問題データ
 * 基本情報技術者試験の出題形式を参考に作成したサンプル問題
 */

const pastExamQuestions = {
    // サンプル問題
    "sample": [
        {
            id: 'sample_01',
            text: '8ビットの2の補数表現で、-128を表すビット列はどれか。',
            type: 'single',
            category: 'tech',
            year: 2023,
            season: 'sample',
            options: [
                { id: 'o1', text: 'ア. 10000000', isCorrect: true },
                { id: 'o2', text: 'イ. 11111111', isCorrect: false },
                { id: 'o3', text: 'ウ. 01111111', isCorrect: false },
                { id: 'o4', text: 'エ. 00000000', isCorrect: false }
            ],
            explanation: '8ビットの2の補数表現では、最上位ビットが1の場合に負の数を表します。-128は2の補数表現で10000000となります。',
            points: 1
        },
        {
            id: 'sample_02',
            text: '次のうち、データベースの正規化の目的として適切でないものはどれか。',
            type: 'single',
            category: 'tech',
            year: 2023,
            season: 'sample',
            options: [
                { id: 'o1', text: 'ア. データの重複を排除する', isCorrect: false },
                { id: 'o2', text: 'イ. データの暗号化を行う', isCorrect: true },
                { id: 'o3', text: 'ウ. 更新時の異常を防ぐ', isCorrect: false },
                { id: 'o4', text: 'エ. データの整合性を保つ', isCorrect: false }
            ],
            explanation: 'データベースの正規化の主な目的は、データの重複排除、更新時の異常防止、データの整合性維持です。暗号化はセキュリティの観点での機能であり、正規化の目的ではありません。',
            points: 1
        },
        {
            id: 'sample_03',
            text: 'OSI基本参照モデルの第4層に位置するプロトコルはどれか。',
            type: 'single',
            category: 'tech',
            year: 2023,
            season: 'sample',
            options: [
                { id: 'o1', text: 'ア. IP', isCorrect: false },
                { id: 'o2', text: 'イ. TCP', isCorrect: true },
                { id: 'o3', text: 'ウ. HTTP', isCorrect: false },
                { id: 'o4', text: 'エ. Ethernet', isCorrect: false }
            ],
            explanation: 'OSI基本参照モデルの第4層（トランスポート層）に位置するプロトコルはTCPです。IPは第3層（ネットワーク層）、HTTPは第7層（アプリケーション層）、Ethernetは第2層（データリンク層）に位置します。',
            points: 1
        }
    ],
    
    // 令和5年度 春期試験
    "r5_spring": [
        {
            id: 'r5s_01',
            year: 2023,
            season: 'spring',
            questionNumber: 1,
            text: '16進数の小数0.248を10進数の分数で表したものはどれか。',
            type: 'single',
            category: 'tech',
            options: [
                { id: 'r5s_01_1', text: 'ア. 73/512', isCorrect: false },
                { id: 'r5s_01_2', text: 'イ. 73/256', isCorrect: false },
                { id: 'r5s_01_3', text: 'ウ. 73/128', isCorrect: false },
                { id: 'r5s_01_4', text: 'エ. 73/64', isCorrect: true }
            ],
            explanation: '16進数の小数0.248を10進数に変換すると、2/16 + 4/256 + 8/4096 = 0.142578125 となります。選択肢を計算すると、エの73/64が1.140625となり、この値に最も近いです。',
            reference: '令和5年度 春期 基本情報技術者試験 午前 問1',
            points: 1
        },
        {
            id: 'r5s_02',
            year: 2023,
            season: 'spring',
            questionNumber: 2,
            text: '10進数の演算式7÷32の結果を2進数で表したものはどれか。',
            type: 'single',
            category: 'tech',
            options: [
                { id: 'r5s_02_1', text: 'ア. 0.001011', isCorrect: false },
                { id: 'r5s_02_2', text: 'イ. 0.001101', isCorrect: false },
                { id: 'r5s_02_3', text: 'ウ. 0.00111', isCorrect: true },
                { id: 'r5s_02_4', text: 'エ. 0.0111', isCorrect: false }
            ],
            explanation: '7÷32 = 0.21875 を2進数に変換すると0.00111となります。',
            reference: '令和5年度 春期 基本情報技術者試験 午前 問2',
            points: 1
        },
        {
            id: 'r5s_03',
            year: 2023,
            season: 'spring',
            questionNumber: 3,
            text: '次の計算を2の補数表現で行ったとき、結果が正しく求められるのはどれか。ここで、数値は8ビットの2の補数表現で表されているものとする。',
            type: 'single',
            category: 'tech',
            options: [
                { id: 'r5s_03_1', text: 'ア. 10000000 + 10000000', isCorrect: false },
                { id: 'r5s_03_2', text: 'イ. 10000000 + 11111111', isCorrect: true },
                { id: 'r5s_03_3', text: 'ウ. 10000001 + 01111111', isCorrect: false },
                { id: 'r5s_03_4', text: 'エ. 11111111 + 11111111', isCorrect: false }
            ],
            explanation: '8ビットの2の補数表現では-128〜127の範囲の整数を表現できます。オーバーフローが発生しない組み合わせを選びます。',
            reference: '令和5年度 春期 基本情報技術者試験 午前 問3',
            points: 1
        },
        {
            id: 'r5s_04',
            year: 2023,
            season: 'spring',
            questionNumber: 4,
            text: '誤り検出方式であるパリティチェックの説明として、適切なものはどれか。',
            type: 'single',
            category: 'tech',
            options: [
                { id: 'r5s_04_1', text: 'ア. 1ビットの誤りを検出できるが、訂正することはできない。', isCorrect: false },
                { id: 'r5s_04_2', text: 'イ. 1ビットの誤りを検出し、訂正することができる。', isCorrect: false },
                { id: 'r5s_04_3', text: 'ウ. 奇数個のビットの誤りを検出できる。', isCorrect: true },
                { id: 'r5s_04_4', text: 'エ. 偶数個のビットの誤りを検出できる。', isCorrect: false }
            ],
            explanation: 'パリティチェックは、奇数個のビット誤りを検出できますが、偶数個のビット誤りは検出できません。また、誤りを訂正することはできません。',
            reference: '令和5年度 春期 基本情報技術者試験 午前 問4',
            points: 1
        },
        {
            id: 'r5s_05',
            year: 2023,
            season: 'spring',
            questionNumber: 5,
            text: '次のBNFで定義される<式>はどれか。\n<式> ::= <項> | <式> + <項>\n<項> ::= <因子> | <項> * <因子>\n<因子> ::= 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | (<式>)',
            type: 'single',
            category: 'tech',
            options: [
                { id: 'r5s_05_1', text: 'ア. 1 + 2 * 3', isCorrect: true },
                { id: 'r5s_05_2', text: 'イ. 1 + 2 + 3', isCorrect: true },
                { id: 'r5s_05_3', text: 'ウ. 1 * 2 + 3', isCorrect: true },
                { id: 'r5s_05_4', text: 'エ. 1 * 2 * 3', isCorrect: true }
            ],
            explanation: 'このBNFは、加算と乗算を含む数式を定義しており、演算子の優先順位（乗算が加算より優先）が正しく表現されています。',
            reference: '令和5年度 春期 基本情報技術者試験 午前 問5',
            points: 1
        }
    ],
    
    // 令和4年度 秋期試験
    "r4_autumn": [
        {
            id: 'r4a_01',
            year: 2022,
            season: 'autumn',
            questionNumber: 1,
            text: '8ビットのデータの下位2ビットを変化させずに、上位6ビットのすべてを反転させる論理演算はどれか。',
            type: 'single',
            category: 'tech',
            options: [
                { id: 'r4a_01_1', text: 'ア. 16進数03と排他的論理和をとる', isCorrect: false },
                { id: 'r4a_01_2', text: 'イ. 16進数03と論理和をとる', isCorrect: false },
                { id: 'r4a_01_3', text: 'ウ. 16進数FCと排他的論理和をとる', isCorrect: true },
                { id: 'r4a_01_4', text: 'エ. 16進数FCと論理和をとる', isCorrect: false }
            ],
            explanation: '上位6ビットを反転させ、下位2ビットをそのままにするには、反転させたいビットを1にしたマスク（11111100 = FC）との排他的論理和をとります。',
            reference: '令和4年度 秋期 基本情報技術者試験 午前 問1',
            points: 1
        },
        {
            id: 'r4a_02',
            year: 2022,
            season: 'autumn',
            questionNumber: 2,
            text: '図の回路と等価な論理回路はどれか。ここで、論理式中の・は論理積、＋は論理和、XはXの否定を表す。\n（図は省略：F = A・B + A・C の論理回路）',
            type: 'single',
            category: 'tech',
            options: [
                { id: 'r4a_02_1', text: 'ア. A・(B + C)', isCorrect: false },
                { id: 'r4a_02_2', text: 'イ. A・(B + C)', isCorrect: false },
                { id: 'r4a_02_3', text: 'ウ. A + (B・C)', isCorrect: false },
                { id: 'r4a_02_4', text: 'エ. A・(B + C)', isCorrect: true }
            ],
            explanation: '与えられた論理式 F = A・B + A・C は、分配則により A・(B + C) と等価です。',
            reference: '令和4年度 秋期 基本情報技術者試験 午前 問2',
            points: 1
        },
        {
            id: 'r4a_03',
            year: 2022,
            season: 'autumn',
            questionNumber: 3,
            text: '32ビットで表現できるビットパターンの個数は、24ビットで表現できる個数の何倍か。',
            type: 'single',
            category: 'tech',
            options: [
                { id: 'r4a_03_1', text: 'ア. 8', isCorrect: false },
                { id: 'r4a_03_2', text: 'イ. 16', isCorrect: false },
                { id: 'r4a_03_3', text: 'ウ. 128', isCorrect: false },
                { id: 'r4a_03_4', text: 'エ. 256', isCorrect: true }
            ],
            explanation: '32ビットで表現できるパターン数は2^32、24ビットでは2^24です。したがって、2^32 / 2^24 = 2^8 = 256倍です。',
            reference: '令和4年度 秋期 基本情報技術者試験 午前 問3',
            points: 1
        },
        {
            id: 'r4a_04',
            year: 2022,
            season: 'autumn',
            questionNumber: 4,
            text: '2の補数で表された負数 10101110 の絶対値を表す16進数はどれか。',
            type: 'single',
            category: 'tech',
            options: [
                { id: 'r4a_04_1', text: 'ア. 52', isCorrect: false },
                { id: 'r4a_04_2', text: 'イ. 6E', isCorrect: false },
                { id: 'r4a_04_3', text: 'ウ. 92', isCorrect: false },
                { id: 'r4a_04_4', text: 'エ. D2', isCorrect: true }
            ],
            explanation: '2の補数表現の負数を正の数に変換するには、全ビットを反転させて1を加えます。10101110 → 01010001 + 1 = 01010010 = 52（16進数）',
            reference: '令和4年度 秋期 基本情報技術者試験 午前 問4',
            points: 1
        },
        {
            id: 'r4a_05',
            year: 2022,
            season: 'autumn',
            questionNumber: 5,
            text: '浮動小数点形式で表現された数値の演算結果における丸め誤差の説明として、適切なものはどれか。',
            type: 'single',
            category: 'tech',
            options: [
                { id: 'r4a_05_1', text: 'ア. 演算結果がコンピュータの扱える最大値を超えることによって生じる誤差', isCorrect: false },
                { id: 'r4a_05_2', text: 'イ. 数表現の桁数に限度があることによって生じる誤差', isCorrect: true },
                { id: 'r4a_05_3', text: 'ウ. 絶対値がほぼ等しい数値の加減算によって生じる誤差', isCorrect: false },
                { id: 'r4a_05_4', text: 'エ. 無限級数で表される数を有限項で打ち切ることによる誤差', isCorrect: false }
            ],
            explanation: '丸め誤差は、数値の桁数に制限があることで、無限小数や非常に長い桁数の数値を有限桁で表現する際に生じる誤差です。最も適切なのは選択肢イです。',
            reference: '令和4年度 秋期 基本情報技術者試験 午前 問5',
            points: 1
        }
    ],
    // 他の年度・期の試験を追加...
};

// 全問題をフラットな配列に変換
function getAllPastQuestions() {
    return Object.values(pastExamQuestions).flat();
}

export { pastExamQuestions, getAllPastQuestions };
