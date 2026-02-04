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
        },
        {
            id: 't006',
            text: '情報セキュリティの3要素（機密性、完全性、可用性）のうち、可用性の説明として最も適切なものはどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: '情報セキュリティマネジメント',
            difficulty: 2,
            explanation: '可用性（Availability）は、認可された利用者が、必要なときに情報資産にアクセスできることを確実にする特性です。',
            options: [
                { id: 't006-o1', text: 'ア. 情報へのアクセスを認められた者だけがアクセスできること。', isCorrect: false },
                { id: 't006-o2', text: 'イ. 情報が正確であり、改ざんされていないこと。', isCorrect: false },
                { id: 't006-o3', text: 'ウ. 必要なときに中断されることなく、情報にアクセスできること。', isCorrect: true },
                { id: 't006-o4', text: 'エ. 情報の否認を防ぐこと。', isCorrect: false }
            ]
        },
        {
            id: 't007',
            text: 'CPUの性能指標であるクロック周波数の単位として、最も適切なものはどれか。',
            type: 'single',
            category: 'ハードウェア',
            subCategory: 'コンピュータ構成要素',
            difficulty: 1,
            explanation: 'クロック周波数は、CPUが1秒間に処理するクロックサイクルの数を表し、Hz（ヘルツ）で測定されます。',
            options: [
                { id: 't007-o1', text: 'ア. MIPS', isCorrect: false },
                { id: 't007-o2', text: 'イ. FLOPS', isCorrect: false },
                { id: 't007-o3', text: 'ウ. Hz', isCorrect: true },
                { id: 't007-o4', text: 'エ. DPI', isCorrect: false }
            ]
        },
        {
            id: 't008',
            text: 'IPv4アドレスが32ビットで構成されるのに対し、IPv6アドレスは何ビットで構成されるか。',
            type: 'single',
            category: 'ネットワーク',
            subCategory: 'インターネット技術',
            difficulty: 2,
            explanation: 'IPv6アドレスは、IPv4アドレスの枯渇問題に対応するために設計され、128ビットの長さを持ちます。',
            options: [
                { id: 't008-o1', text: 'ア. 48ビット', isCorrect: false },
                { id: 't008-o2', text: 'イ. 64ビット', isCorrect: false },
                { id: 't008-o3', text: 'ウ. 128ビット', isCorrect: true },
                { id: 't008-o4', text: 'エ. 256ビット', isCorrect: false }
            ]
        },
        {
            id: 't009',
            text: '基本的なデータ構造の一つであるスタック（Stack）の最も適切な説明はどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: 'データ構造',
            difficulty: 1,
            explanation: 'スタックは後入れ先出し（LIFO: Last-In, First-Out）のデータ構造です。データは一方の端（トップ）でのみ追加（プッシュ）および削除（ポップ）されます。',
            options: [
                { id: 't009-o1', text: 'ア. 最初に入れたデータが最初に取り出される。', isCorrect: false },
                { id: 't009-o2', text: 'イ. 最後に入れたデータが最初に取り出される。', isCorrect: true },
                { id: 't009-o3', text: 'ウ. データをキーと値のペアで格納する。', isCorrect: false },
                { id: 't009-o4', text: 'エ. データを木のような階層構造で管理する。', isCorrect: false }
            ]
        },
        {
            id: 't010',
            text: 'ソートアルゴリズムの一つであるバブルソートの特徴として、最も適切なものはどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: 'アルゴリズム',
            difficulty: 2,
            explanation: 'バブルソートは、隣り合う要素の大小を比較しながら交換を繰り返すことで、データを整列させるアルゴリズムです。実装は簡単ですが、データ数が多い場合の処理速度は遅い傾向にあります。',
            options: [
                { id: 't010-o1', text: 'ア. 大量のデータに対しても非常に高速に動作する。', isCorrect: false },
                { id: 't010-o2', text: 'イ. 隣接する要素を比較・交換しながら全体を整列させる。', isCorrect: true },
                { id: 't010-o3', text: 'ウ. データを2つのグループに分割し、再帰的にソートする。', isCorrect: false },
                { id: 't010-o4', text: 'エ. 最小値（または最大値）を見つけて、未整列部分の先頭と交換する。', isCorrect: false }
            ]
        },
        {
            id: 't011',
            text: '入力Aと入力Bの両方が1のときだけ、出力が1となる論理ゲートはどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: '論理回路',
            difficulty: 1,
            explanation: 'ANDゲート（論理積）は、すべての入力が1の場合にのみ、出力が1となる論理ゲートです。',
            options: [
                { id: 't011-o1', text: 'ア. ANDゲート', isCorrect: true },
                { id: 't011-o2', text: 'イ. ORゲート', isCorrect: false },
                { id: 't011-o3', text: 'ウ. NOTゲート', isCorrect: false },
                { id: 't011-o4', text: 'エ. XORゲート', isCorrect: false }
            ]
        },
        {
            id: 't012',
            text: '整列済みのデータ群の中から、目的のデータを高速に探索するアルゴリズムはどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: 'アルゴリズム',
            difficulty: 2,
            explanation: '二分探索（バイナリサーチ）は、ソート済みの配列やリストから中央の値と比較して探索範囲を半分に絞り込んでいくことで、効率的に目的のデータを見つけ出すアルゴリズムです。',
            options: [
                { id: 't012-o1', text: 'ア. 線形探索', isCorrect: false },
                { id: 't012-o2', text: 'イ. 二分探索', isCorrect: true },
                { id: 't012-o3', text: 'ウ. ハッシュ法', isCorrect: false },
                { id: 't012-o4', text: 'エ. バブルソート', isCorrect: false }
            ]
        },
        {
            id: 't013',
            text: '再帰呼び出しを用いて階乗を計算する関数 fact(n) がある。fact(4) を呼び出したとき、fact が呼び出される総回数は何回か。',
            type: 'single',
            category: '基礎理論',
            subCategory: 'アルゴリズム',
            difficulty: 3,
            explanation: 'fact(4) は内部で fact(3), fact(2), fact(1), fact(0) を順に呼び出します。したがって、最初の呼び出しを含めて合計5回呼び出されます。',
            options: [
                { id: 't013-o1', text: 'ア. 3回', isCorrect: false },
                { id: 't013-o2', text: 'イ. 4回', isCorrect: false },
                { id: 't013-o3', text: 'ウ. 5回', isCorrect: true },
                { id: 't013-o4', text: 'エ. 6回', isCorrect: false }
            ]
        },
        {
            id: 't014',
            text: 'グラフ構造において、あるノードから最も短い経路で他の全ノードへの距離を求めるアルゴリズムはどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: 'アルゴリズム',
            difficulty: 3,
            explanation: 'ダイクストラ法は、重み付きグラフにおける単一始点最短経路問題（ある1つのノードから他の全てのノードへの最短経路）を解くためのアルゴリズムです。',
            options: [
                { id: 't014-o1', text: 'ア. クイックソート', isCorrect: false },
                { id: 't014-o2', text: 'イ. 深さ優先探索 (DFS)', isCorrect: false },
                { id: 't014-o3', text: 'ウ. ダイクストラ法', isCorrect: true },
                { id: 't014-o4', text: 'エ. 幅優先探索 (BFS)', isCorrect: false }
            ]
        },
        {
            id: 't015',
            text: 'CPUの主要な構成要素であり、算術演算や論理演算を実行する装置はどれか。',
            type: 'single',
            category: 'ハードウェア',
            subCategory: 'コンピュータ構成要素',
            difficulty: 1,
            explanation: 'ALU (Arithmetic Logic Unit) は、CPU内で加算、減算などの算術演算や、AND、ORなどの論理演算を担当する装置です。',
            options: [
                { id: 't015-o1', text: 'ア. 制御装置', isCorrect: false },
                { id: 't015-o2', text: 'イ. 演算装置 (ALU)', isCorrect: true },
                { id: 't015-o3', text: 'ウ. 主記憶装置', isCorrect: false },
                { id: 't015-o4', text: 'エ. 補助記憶装置', isCorrect: false }
            ]
        },
        {
            id: 't016',
            text: 'コンピュータの電源を切ると内容が消去されてしまう、揮発性のメモリはどれか。',
            type: 'single',
            category: 'ハードウェア',
            subCategory: 'コンピュータ構成要素',
            difficulty: 1,
            explanation: 'RAM (Random Access Memory) は、コンピュータの作業領域として使用される揮発性メモリで、電源が供給されている間だけデータを保持します。',
            options: [
                { id: 't016-o1', text: 'ア. RAM', isCorrect: true },
                { id: 't016-o2', text: 'イ. ROM', isCorrect: false },
                { id: 't016-o3', text: 'ウ. SSD', isCorrect: false },
                { id: 't016-o4', text: 'エ. HDD', isCorrect: false }
            ]
        },
        {
            id: 't017',
            text: '半導体メモリを記憶媒体として使用し、機械的な駆動部分がないため、高速な読み書きと高い耐衝撃性をもつ補助記憶装置はどれか。',
            type: 'single',
            category: 'ハードウェア',
            subCategory: 'コンピュータ構成要素',
            difficulty: 2,
            explanation: 'SSD (Solid State Drive) は、フラッシュメモリを使用してデータを記録するため、モーターでディスクを回転させるHDDに比べて高速で、衝撃に強いという特徴があります。',
            options: [
                { id: 't017-o1', text: 'ア. Blu-rayディスク', isCorrect: false },
                { id: 't017-o2', text: 'イ. HDD', isCorrect: false },
                { id: 't017-o3', text: 'ウ. SSD', isCorrect: true },
                { id: 't017-o4', text: 'エ. DVD-RAM', isCorrect: false }
            ]
        },
        {
            id: 't018',
            text: 'PCと周辺機器を接続するためのシリアルバス規格の一つであり、多くのデバイスで採用されているものはどれか。',
            type: 'single',
            category: 'ハードウェア',
            subCategory: 'インタフェース',
            difficulty: 1,
            explanation: 'USB (Universal Serial Bus) は、コンピュータと様々な周辺機器を接続するための標準的なシリアルバス規格です。ホットプラグやプラグアンドプレイに対応しています。',
            options: [
                { id: 't018-o1', text: 'ア. HDMI', isCorrect: false },
                { id: 't018-o2', text: 'イ. USB', isCorrect: true },
                { id: 't018-o3', text: 'ウ. SATA', isCorrect: false },
                { id: 't018-o4', text: 'エ. Ethernet', isCorrect: false }
            ]
        },
        {
            id: 't019',
            text: 'コンピュータの命令セットアーキテクチャ(ISA)において、複雑で多様な命令を少数持つ方式はどれか。',
            type: 'single',
            category: 'ハードウェア',
            subCategory: 'コンピュータアーキテクチャ',
            difficulty: 3,
            explanation: 'CISC (Complex Instruction Set Computer)は、一つの命令で複雑な処理を行えるように設計された命令セットアーキテクチャです。一方、RISCは単純な命令を組み合わせる方式です。',
            options: [
                { id: 't019-o1', text: 'ア. CISC', isCorrect: true },
                { id: 't019-o2', text: 'イ. RISC', isCorrect: false },
                { id: 't019-o3', text: 'ウ. EPIC', isCorrect: false },
                { id: 't019-o4', text: 'エ. VLIW', isCorrect: false }
            ]
        },
        {
            id: 't020',
            text: 'OSの役割として、最も基本的なものはどれか。',
            type: 'single',
            category: 'OS',
            subCategory: 'OSの機能',
            difficulty: 1,
            explanation: 'OSは、アプリケーションソフトウェアとハードウェアの間に立ち、ハードウェア資源（CPU、メモリ、ディスクなど）を効率的に管理し、アプリケーションに統一的な操作環境を提供する役割を担います。',
            options: [
                { id: 't020-o1', text: 'ア. 表計算や文書作成を行う。', isCorrect: false },
                { id: 't020-o2', text: 'イ. ハードウェアを直接制御し、アプリケーションソフトウェアに実行環境を提供する。', isCorrect: true },
                { id: 't020-o3', text: 'ウ. インターネットへの接続を提供する。', isCorrect: false },
                { id: 't020-o4', text: 'エ. プログラミング言語を機械語に翻訳する。', isCorrect: false }
            ]
        },
        {
            id: 't021',
            text: '主記憶の容量よりも大きなプログラムを実行可能にするために、補助記憶装置の一部を主記憶のように見せかけて使用する仕組みはどれか。',
            type: 'single',
            category: 'OS',
            subCategory: 'メモリ管理',
            difficulty: 2,
            explanation: '仮想記憶（Virtual Memory）は、ハードディスクなどの補助記憶装置を仮想的なメモリとして利用することで、物理的な主記憶（RAM）の容量を超えるメモリ空間をプログラムに提供する技術です。',
            options: [
                { id: 't021-o1', text: 'ア. キャッシュメモリ', isCorrect: false },
                { id: 't021-o2', text: 'イ. 仮想記憶', isCorrect: true },
                { id: 't021-o3', text: 'ウ. ダイレクトメモリアクセス (DMA)', isCorrect: false },
                { id: 't021-o4', text: 'エ. レジスタ', isCorrect: false }
            ]
        },
        {
            id: 't022',
            text: 'OSにおけるプロセスの状態遷移のうち、実行可能状態のプロセスがCPUの使用権を割り当てられて実行状態に遷移することはどれか。',
            type: 'single',
            category: 'OS',
            subCategory: 'プロセス管理',
            difficulty: 3,
            explanation: 'ディスパッチ（Dispatch）は、スケジューラによって選ばれた実行可能状態のプロセスにCPUを割り当て、実行状態へ遷移させることです。',
            options: [
                { id: 't022-o1', text: 'ア. ディスパッチ', isCorrect: true },
                { id: 't022-o2', text: 'イ. タイムアウト', isCorrect: false },
                { id: 't022-o3', text: 'ウ. ブロック', isCorrect: false },
                { id: 't022-o4', text: 'エ. スワップアウト', isCorrect: false }
            ]
        },
        {
            id: 't023',
            text: 'ファイルシステムにおいて、ファイルの実体がどこに記録されているかなどの情報を管理する領域はどれか。',
            type: 'single',
            category: 'OS',
            subCategory: 'ファイル管理',
            difficulty: 2,
            explanation: 'ファイルシステムの管理領域（メタデータ領域）には、ファイル名、サイズ、作成日時、そしてデータ本体がディスクのどの位置に格納されているかといった情報が記録されています。FATやi-nodeなどがこれに該当します。',
            options: [
                { id: 't023-o1', text: 'ア. ルートディレクトリ', isCorrect: false },
                { id: 't023-o2', text: 'イ. データ領域', isCorrect: false },
                { id: 't023-o3', text: 'ウ. 管理領域 (メタデータ)', isCorrect: true },
                { id: 't023-o4', text: 'エ. ブートセクタ', isCorrect: false }
            ]
        },
        {
            id: 't024',
            text: '複数のプロセスが互いに相手のプロセスが占有している資源の解放を待ち、処理が進まなくなる状態を何と呼ぶか。',
            type: 'single',
            category: 'OS',
            subCategory: 'プロセス管理',
            difficulty: 2,
            explanation: 'デッドロックは、2つ以上のプロセスが、互いに相手が保持している資源を要求し、解放を待ち続けることで、永久に処理が進まなくなる状態を指します。',
            options: [
                { id: 't024-o1', text: 'ア. スターベーション', isCorrect: false },
                { id: 't024-o2', text: 'イ. デッドロック', isCorrect: true },
                { id: 't024-o3', text: 'ウ. ライブロック', isCorrect: false },
                { id: 't024-o4', text: 'エ. 競合状態', isCorrect: false }
            ]
        },
        {
            id: 't025',
            text: 'OSI基本参照モデルの第2層（データリンク層）で動作し、ネットワーク上で隣接する機器間の通信を中継する装置はどれか。',
            type: 'single',
            category: 'ネットワーク',
            subCategory: 'ネットワーク機器',
            difficulty: 2,
            explanation: 'スイッチ（L2スイッチ）は、MACアドレスを基にフレームの転送先を判断し、特定のポートにのみデータを送信する装置です。OSI基本参照モデルのデータリンク層で動作します。',
            options: [
                { id: 't025-o1', text: 'ア. リピータ', isCorrect: false },
                { id: 't025-o2', text: 'イ. スイッチ', isCorrect: true },
                { id: 't025-o3', text: 'ウ. ルータ', isCorrect: false },
                { id: 't025-o4', text: 'エ. ゲートウェイ', isCorrect: false }
            ]
        },
        {
            id: 't026',
            text: 'インターネット上で、ドメイン名（例: www.example.com）からIPアドレスを検索するための仕組みはどれか。',
            type: 'single',
            category: 'ネットワーク',
            subCategory: 'インターネット技術',
            difficulty: 1,
            explanation: 'DNS (Domain Name System) は、人間が覚えやすいドメイン名を、コンピュータが通信で使用するIPアドレスに変換（名前解決）するシステムです。',
            options: [
                { id: 't026-o1', text: 'ア. DHCP', isCorrect: false },
                { id: 't026-o2', text: 'イ. DNS', isCorrect: true },
                { id: 't026-o3', text: 'ウ. NAT', isCorrect: false },
                { id: 't026-o4', text: 'エ. ARP', isCorrect: false }
            ]
        },
        {
            id: 't027',
            text: 'LANに接続されたコンピュータに、IPアドレスなどのネットワーク設定情報を自動的に割り当てるプロトコルはどれか。',
            type: 'single',
            category: 'ネットワーク',
            subCategory: 'プロトコル',
            difficulty: 2,
            explanation: 'DHCP (Dynamic Host Configuration Protocol) は、ネットワークに接続するコンピュータに対して、IPアドレス、サブネットマスク、デフォルトゲートウェイ、DNSサーバのアドレスなどを自動で割り当てるためのプロトコルです。',
            options: [
                { id: 't027-o1', text: 'ア. FTP', isCorrect: false },
                { id: 't027-o2', text: 'イ. HTTP', isCorrect: false },
                { id: 't027-o3', text: 'ウ. DHCP', isCorrect: true },
                { id: 't027-o4', text: 'エ. SMTP', isCorrect: false }
            ]
        },
        {
            id: 't028',
            text: 'ネットワークのセキュリティ対策として、外部ネットワークからの不正なアクセスを防ぐために、内部ネットワークとの境界に設置されるシステムはどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: 'ネットワークセキュリティ',
            difficulty: 1,
            explanation: 'ファイアウォールは、あらかじめ設定されたルールに基づき、通過させるパケットと遮断するパケットを判断することで、ネットワークを不正なアクセスから保護するシステムです。',
            options: [
                { id: 't028-o1', text: 'ア. ファイアウォール', isCorrect: true },
                { id: 't028-o2', text: 'イ. ロードバランサ', isCorrect: false },
                { id: 't028-o3', text: 'ウ. プロキシサーバ', isCorrect: false },
                { id: 't028-o4', text: 'エ. DNSサーバ', isCorrect: false }
            ]
        },
        {
            id: 't029',
            text: 'インターネットなどの公衆回線網を利用して、あたかも専用線であるかのような仮想的なプライベートネットワークを構築する技術はどれか。',
            type: 'single',
            category: 'ネットワーク',
            subCategory: 'ネットワーク技術',
            difficulty: 2,
            explanation: 'VPN (Virtual Private Network) は、通信経路を暗号化することで、公衆網を介していても安全な通信を確保し、仮想的な専用線を構築する技術です。',
            options: [
                { id: 't029-o1', text: 'ア. LAN', isCorrect: false },
                { id: 't029-o2', text: 'イ. WAN', isCorrect: false },
                { id: 't029-o3', text: 'ウ. VPN', isCorrect: true },
                { id: 't029-o4', text: 'エ. VLAN', isCorrect: false }
            ]
        },
        {
            id: 't030',
            text: 'SQLにおいて、データベースのテーブルに新しい行を挿入するためのコマンドはどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'SQL',
            difficulty: 1,
            explanation: 'INSERT文はテーブルに新しいレコードを追加するために使用されます。SELECTはデータの検索、UPDATEは既存のレコードの更新、DELETEはレコードの削除に使用されます。',
            options: [
                { id: 't030-o1', text: 'ア. SELECT', isCorrect: false },
                { id: 't030-o2', text: 'イ. UPDATE', isCorrect: false },
                { id: 't030-o3', text: 'ウ. INSERT', isCorrect: true },
                { id: 't030-o4', text: 'エ. DELETE', isCorrect: false }
            ]
        },
        {
            id: 't031',
            text: 'データベースの正規化の目的として、最も適切なものはどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'データベース設計',
            difficulty: 2,
            explanation: '正規化は、データの重複をなくし、データの一貫性を保つためのプロセスです。これにより、データ更新時の異常（更新漏れなど）を防ぎます。',
            options: [
                { id: 't031-o1', text: 'ア. データの検索速度を常に向上させること。', isCorrect: false },
                { id: 't031-o2', text: 'イ. データの冗長性を排除し、更新時の不整合を防ぐこと。', isCorrect: true },
                { id: 't031-o3', text: 'ウ. データベースの物理的な格納場所を最適化すること。', isCorrect: false },
                { id: 't031-o4', text: 'エ. すべてのデータを一つの巨大なテーブルにまとめること。', isCorrect: false }
            ]
        },
        {
            id: 't032',
            text: 'データベースのトランザクション処理に求められるACID特性のうち、「原子性(Atomicity)」の説明として正しいものはどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'トランザクション処理',
            difficulty: 3,
            explanation: '原子性（Atomicity）は、トランザクション内の処理が「すべて実行される」か「一つも実行されない」かのいずれかの状態になることを保証する特性です。All or Nothingの原則とも呼ばれます。',
            options: [
                { id: 't032-o1', text: 'ア. トランザクションが完了すれば、その結果は永続的に記録されること。', isCorrect: false },
                { id: 't032-o2', text: 'イ. トランザクションの処理がすべて成功するか、すべて失敗するかのどちらかであること。', isCorrect: true },
                { id: 't032-o3', text: 'ウ. 複数のトランザクションを同時に実行しても、それぞれが独立しているかのように振る舞うこと。', isCorrect: false },
                { id: 't032-o4', text: 'エ. トランザクションの実行前後で、データベースの一貫性が保たれていること。', isCorrect: false }
            ]
        },
        {
            id: 't033',
            text: 'リレーショナルデータベースにおいて、あるテーブルの行が、別のテーブルの特定の行を関連付けるために使用される列（または列の組）を何と呼ぶか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'データベース設計',
            difficulty: 2,
            explanation: '外部キーは、他のテーブルの主キーを参照することで、テーブル間の関連（リレーションシップ）を定義します。これにより、データの整合性を保つことができます。',
            options: [
                { id: 't033-o1', text: 'ア. 主キー (Primary Key)', isCorrect: false },
                { id: 't033-o2', text: 'イ. 候補キー (Candidate Key)', isCorrect: false },
                { id: 't033-o3', text: 'ウ. 外部キー (Foreign Key)', isCorrect: true },
                { id: 't033-o4', text: 'エ. スーパーキー (Super Key)', isCorrect: false }
            ]
        },
        {
            id: 't034',
            text: 'SQLにおいて、二つのテーブルを特定の列の値が一致することを条件として結合する操作はどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'SQL',
            difficulty: 2,
            explanation: 'JOIN句は、複数のテーブルを内部結合や外部結合などの方法で連結するために使用されます。特にINNER JOINは、指定した列の値が一致する行を結合します。',
            options: [
                { id: 't034-o1', text: 'ア. UNION', isCorrect: false },
                { id: 't034-o2', text: 'イ. JOIN', isCorrect: true },
                { id: 't034-o3', text: 'ウ. GROUP BY', isCorrect: false },
                { id: 't034-o4', text: 'エ. ORDER BY', isCorrect: false }
            ]
        },
        {
            id: 't035',
            text: 'SQLインジェクション攻撃への対策として、最も効果的なものはどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'セキュリティ',
            difficulty: 2,
            explanation: 'プレースホルダを使用するバインド機構は、SQL文の構造とパラメータ値を分離して扱うため、入力値にSQL文を埋め込まれても、それを単なる文字列として扱うことができます。これによりSQLインジェクションを防ぎます。',
            options: [
                { id: 't035-o1', text: 'ア. データベースへのアクセスを全て暗号化する。', isCorrect: false },
                { id: 't035-o2', text: 'イ. プレースホルダを用いたバインド機構を利用する。', isCorrect: true },
                { id: 't035-o3', text: 'ウ. データベースのバージョンを常に最新に保つ。', isCorrect: false },
                { id: 't035-o4', text: 'エ. 強力なパスワードを設定する。', isCorrect: false }
            ]
        },
        {
            id: 't036',
            text: 'RDBMS（リレーショナルデータベース管理システム）ではないデータベースはどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'データベースの種類',
            difficulty: 3,
            explanation: 'MongoDBは、JSONライクなドキュメント形式でデータを格納するドキュメント指向データベースであり、NoSQLデータベースの一種です。MySQL, PostgreSQL, OracleはRDBMSです。',
            options: [
                { id: 't036-o1', text: 'ア. MySQL', isCorrect: false },
                { id: 't036-o2', text: 'イ. PostgreSQL', isCorrect: false },
                { id: 't036-o3', text: 'ウ. MongoDB', isCorrect: true },
                { id: 't036-o4', text: 'エ. Oracle Database', isCorrect: false }
            ]
        },
        {
            id: 't037',
            text: 'データベースにおいて、テーブルからのデータ検索を高速化するために作成されるデータ構造はどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'パフォーマンス',
            difficulty: 2,
            explanation: 'インデックスは、本の索引のように、特定の列の値をキーとして、そのデータが格納されている行の位置を記録したものです。これにより、テーブル全体を走査することなく、目的のデータに高速にアクセスできます。',
            options: [
                { id: 't037-o1', text: 'ア. ビュー (View)', isCorrect: false },
                { id: 't037-o2', text: 'イ. トリガ (Trigger)', isCorrect: false },
                { id: 't037-o3', text: 'ウ. インデックス (Index)', isCorrect: true },
                { id: 't037-o4', text: 'エ. ストアドプロシージャ (Stored Procedure)', isCorrect: false }
            ]
        },
        {
            id: 't038',
            text: '多数の業務システムからデータを抽出し、分析や意思決定のためにデータを時系列で保管するデータベースはどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'データベースの種類',
            difficulty: 2,
            explanation: 'データウェアハウス（DWH）は、企業の意思決定を支援するために、様々なソースからデータを集約・整理し、分析しやすい形で保管する大規模なデータベースです。',
            options: [
                { id: 't038-o1', text: 'ア. トランザクションデータベース', isCorrect: false },
                { id: 't038-o2', text: 'イ. データウェアハウス (Data Warehouse)', isCorrect: true },
                { id: 't038-o3', text: 'ウ. インメモリデータベース', isCorrect: false },
                { id: 't038-o4', text: 'エ. オブジェクト指向データベース', isCorrect: false }
            ]
        },
        {
            id: 't039',
            text: 'データウェアハウスを構築する際に、基幹システムなどからデータを取り出し、利用しやすい形式に変換・加工して格納する一連の処理を何と呼ぶか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'データ連携',
            difficulty: 3,
            explanation: 'ETLは、Extract（抽出）、Transform（変換）、Load（格納）の頭文字をとったもので、データウェアハウスにデータを取り込むための標準的なプロセスです。',
            options: [
                { id: 't039-o1', text: 'ア. OLAP (Online Analytical Processing)', isCorrect: false },
                { id: 't039-o2', text: 'イ. ETL (Extract, Transform, Load)', isCorrect: true },
                { id: 't039-o3', text: 'ウ. DML (Data Manipulation Language)', isCorrect: false },
                { id: 't039-o4', text: 'エ. DDL (Data Definition Language)', isCorrect: false }
            ]
        },
        {
            id: 't040',
            text: '分散データベースシステムにおいて、同時に満たすことができないとされる3つの特性（一貫性、可用性、分断耐性）の関係性を示した理論はどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: '分散データベース',
            difficulty: 3,
            explanation: 'CAP定理は、分散システムにおいて、一貫性（Consistency）、可用性（Availability）、分断耐性（Partition tolerance）の3つのうち、同時に満たせるのは最大2つまでであるという理論です。',
            options: [
                { id: 't040-o1', text: 'ア. ACID特性', isCorrect: false },
                { id: 't040-o2', text: 'イ. CAP定理', isCorrect: true },
                { id: 't040-o3', text: 'ウ. ムーアの法則', isCorrect: false },
                { id: 't040-o4', text: 'エ. BASE特性', isCorrect: false }
            ]
        },
        {
            id: 't041',
            text: 'データベースの可用性や性能を向上させるために、同じデータベースの複製（レプリカ）を複数のサーバに配置する技術はどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'データベース運用',
            difficulty: 2,
            explanation: 'レプリケーションは、データベースのコピーを別のサーバに作成する技術です。これにより、マスターサーバに障害が発生してもレプリカサーバでサービスを継続したり、読み取り負荷を分散させたりすることができます。',
            options: [
                { id: 't041-o1', text: 'ア. シャーディング (Sharding)', isCorrect: false },
                { id: 't041-o2', text: 'イ. レプリケーション (Replication)', isCorrect: true },
                { id: 't041-o3', text: 'ウ. クラスタリング (Clustering)', isCorrect: false },
                { id: 't041-o4', text: 'エ. パーティショニング (Partitioning)', isCorrect: false }
            ]
        },
        {
            id: 't042',
            text: '暗号化技術において、暗号化と復号に同じ鍵を使用する方式はどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: '暗号技術',
            difficulty: 1,
            explanation: '共通鍵暗号方式（対称鍵暗号方式）は、暗号化と復号で同一の秘密鍵を使用します。処理が高速であるため、大量のデータの暗号化に適しています。',
            options: [
                { id: 't042-o1', text: 'ア. 共通鍵暗号方式', isCorrect: true },
                { id: 't042-o2', text: 'イ. 公開鍵暗号方式', isCorrect: false },
                { id: 't042-o3', text: 'ウ. デジタル署名', isCorrect: false },
                { id: 't042-o4', text: 'エ. ハッシュ関数', isCorrect: false }
            ]
        },
        {
            id: 't043',
            text: 'デジタル署名の主な目的として、最も適切なものはどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: '認証技術',
            difficulty: 2,
            explanation: 'デジタル署名は、送信されてきたデータが改ざんされていないこと（完全性）と、そのデータが確かに本人から送信されたものであること（認証、否認防止）を保証するために使用されます。',
            options: [
                { id: 't043-o1', text: 'ア. 通信内容を秘匿すること。', isCorrect: false },
                { id: 't043-o2', text: 'イ. データの改ざん検知と送信者の認証を行うこと。', isCorrect: true },
                { id: 't043-o3', text: 'ウ. ウイルスの感染を防ぐこと。', isCorrect: false },
                { id: 't043-o4', text: 'エ. データのバックアップを自動的に作成すること。', isCorrect: false }
            ]
        },
        {
            id: 't044',
            text: 'コンピュータ内のファイルを暗号化して使用不能にし、その復号と引き換えに金銭を要求するマルウェアはどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: 'マルウェア対策',
            difficulty: 1,
            explanation: 'ランサムウェアは、感染したコンピュータのデータを暗号化したり、システムをロックしたりして使用不能にし、元に戻すことと引き換えに身代金（Ransom）を要求する不正なプログラムです。',
            options: [
                { id: 't044-o1', text: 'ア. スパイウェア', isCorrect: false },
                { id: 't044-o2', text: 'イ. ランサムウェア', isCorrect: true },
                { id: 't044-o3', text: 'ウ. アドウェア', isCorrect: false },
                { id: 't044-o4', text: 'エ. トロイの木馬', isCorrect: false }
            ]
        },
        {
            id: 't045',
            text: 'Webアプリケーションの脆弱性の一つであるクロスサイトスクリプティング(XSS)に関する説明として、最も適切なものはどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: 'Webセキュリティ',
            difficulty: 2,
            explanation: 'クロスサイトスクリプティングは、攻撃者がWebページの入力フォームなどに悪意のあるスクリプトを埋め込み、それを閲覧した他のユーザのブラウザ上で実行させる攻撃です。',
            options: [
                { id: 't045-o1', text: 'ア. 悪意のあるスクリプトをWebページに埋め込み、ユーザのブラウザで実行させる。', isCorrect: true },
                { id: 't045-o2', text: 'イ. SQL文を不正に操作し、データベースを改ざん・不正に閲覧する。', isCorrect: false },
                { id: 't045-o3', text: 'ウ. 大量のデータを送りつけ、サーバのサービスを停止させる。', isCorrect: false },
                { id: 't045-o4', text: 'エ. 正規の利用者になりすましてシステムにログインする。', isCorrect: false }
            ]
        },
        {
            id: 't046',
            text: '公開鍵基盤(PKI)において、公開鍵が正当な所有者のものであることを証明する電子的な証明書はどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: '認証技術',
            difficulty: 3,
            explanation: 'デジタル証明書（公開鍵証明書）は、認証局（CA）が発行し、公開鍵とその所有者の情報を結びつけ、その正当性を保証するものです。',
            options: [
                { id: 't046-o1', text: 'ア. CRL (証明書失効リスト)', isCorrect: false },
                { id: 't046-o2', text: 'イ. デジタル証明書', isCorrect: true },
                { id: 't046-o3', text: 'ウ. タイムスタンプ', isCorrect: false },
                { id: 't046-o4', text: 'エ. アクセストークン', isCorrect: false }
            ]
        },
        {
            id: 't047',
            text: 'Webアプリケーションの脆弱性を狙った攻撃を検知・防御するために、Webサーバの前段に設置する装置はどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: 'ネットワークセキュリティ',
            difficulty: 2,
            explanation: 'WAF (Web Application Firewall) は、Webアプリケーションに特化したファイアウォールで、SQLインジェクションやクロスサイトスクリプティングなどの攻撃を検知し、防御する役割を持ちます。',
            options: [
                { id: 't047-o1', text: 'ア. IDS (侵入検知システム)', isCorrect: false },
                { id: 't047-o2', text: 'イ. IPS (侵入防止システム)', isCorrect: false },
                { id: 't047-o3', text: 'ウ. WAF (Web Application Firewall)', isCorrect: true },
                { id: 't047-o4', text: 'エ. UTM (統合脅威管理)', isCorrect: false }
            ]
        },
        {
            id: 't048',
            text: '情報セキュリティにおけるリスクアセスメントのプロセスに含まれないものはどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: '情報セキュリティマネジメント',
            difficulty: 3,
            explanation: 'リスクアセスメントは、リスク特定、リスク分析、リスク評価の3つのプロセスで構成されます。リスク対応は、アセスメントの結果を受けて実施される次の段階の活動です。',
            options: [
                { id: 't048-o1', text: 'ア. リスク特定', isCorrect: false },
                { id: 't048-o2', text: 'イ. リスク分析', isCorrect: false },
                { id: 't048-o3', text: 'ウ. リスク評価', isCorrect: false },
                { id: 't048-o4', text: 'エ. リスク対応', isCorrect: true }
            ]
        },
        {
            id: 't049',
            text: 'データ構造の一つであるキュー（Queue）の最も適切な説明はどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: 'データ構造',
            difficulty: 1,
            explanation: 'キューは先入れ先出し（FIFO: First-In, First-Out）のデータ構造です。データは一方の端（リア）から追加（エンキュー）され、もう一方の端（フロント）から削除（デキュー）されます。',
            options: [
                { id: 't049-o1', text: 'ア. 最後に入れたデータが最初に取り出される。', isCorrect: false },
                { id: 't049-o2', text: 'イ. 最初に入れたデータが最初に取り出される。', isCorrect: true },
                { id: 't049-o3', text: 'ウ. データをキーと値のペアで格納する。', isCorrect: false },
                { id: 't049-o4', text: 'エ. 任意の要素に直接アクセスできる。', isCorrect: false }
            ]
        },
        {
            id: 't050',
            text: '16進数 A5 を10進数に変換した値はどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: '数値表現',
            difficulty: 2,
            explanation: '16進数のAは10進数で10、5は5です。したがって、A5 は 10 * 16^1 + 5 * 16^0 = 160 + 5 = 165 となります。',
            options: [
                { id: 't050-o1', text: 'ア. 155', isCorrect: false },
                { id: 't050-o2', text: 'イ. 165', isCorrect: true },
                { id: 't050-o3', text: 'ウ. 175', isCorrect: false },
                { id: 't050-o4', text: 'エ. 185', isCorrect: false }
            ]
        },
        {
            id: 't051',
            text: 'すべての論理演算（AND, OR, NOT）をこのゲートのみで実現できる、万能ゲート（Universal Gate）と呼ばれる論理ゲートはどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: '論理回路',
            difficulty: 2,
            explanation: 'NANDゲート（否定論理積）は、それ自体の組み合わせだけでAND、OR、NOTのすべての基本論理演算を構成できるため、万能ゲートと呼ばれます。NORゲートも同様に万能ゲートです。',
            options: [
                { id: 't051-o1', text: 'ア. ANDゲート', isCorrect: false },
                { id: 't051-o2', text: 'イ. XORゲート', isCorrect: false },
                { id: 't051-o3', text: 'ウ. NANDゲート', isCorrect: true },
                { id: 't051-o4', text: 'エ. NOTゲート', isCorrect: false }
            ]
        },
        {
            id: 't052',
            text: '2の補数で表現された8ビットの2進数 11111111 を10進数で表すとどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: '数値表現',
            difficulty: 2,
            explanation: '8ビットの2の補数表現では、最上位ビット（MSB）が符号を表します。11111111 の場合、まず1の補数を求め（全ビットを反転）、00000000 となります。次に1を加えて 00000001 とし、符号が負であるため -1 となります。',
            options: [
                { id: 't052-o1', text: 'ア. -1', isCorrect: true },
                { id: 't052-o2', text: 'イ. -127', isCorrect: false },
                { id: 't052-o3', text: 'ウ. -255', isCorrect: false },
                { id: 't052-o4', text: 'エ. 255', isCorrect: false }
            ]
        },
        {
            id: 't053',
            text: '探索アルゴリズムにおいて、データ数Nに対して計算時間が平均的に log N に比例するものはどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: 'アルゴリズム',
            difficulty: 2,
            explanation: '二分探索は、整列済みのデータ群の中央値と比較し、探索範囲を半分にしていく手法です。そのため、計算量はO(log N)となります。線形探索はO(N)です。',
            options: [
                { id: 't053-o1', text: 'ア. 線形探索', isCorrect: false },
                { id: 't053-o2', text: 'イ. 二分探索', isCorrect: true },
                { id: 't053-o3', text: 'ウ. ハッシュ探索', isCorrect: false },
                { id: 't053-o4', text: 'エ. 全探索', isCorrect: false }
            ]
        },
        {
            id: 't054',
            text: '誤り検出符号の一つであるパリティチェックにおいて、偶数パリティ方式でデータ 1101010 のパリティビットを付加する場合、正しい符号語はどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: '符号理論',
            difficulty: 2,
            explanation: '偶数パリティ方式では、符号語全体の「1」の数が偶数になるようにパリティビットを決定します。データ 1101010 には「1」が4つ（偶数）含まれているため、パリティビットは 0 となります。',
            options: [
                { id: 't054-o1', text: 'ア. 11010100', isCorrect: true },
                { id: 't054-o2', text: 'イ. 11010101', isCorrect: false },
                { id: 't054-o3', text: 'ウ. 01101010', isCorrect: false },
                { id: 't054-o4', text: 'エ. 11101010', isCorrect: false }
            ]
        },
        {
            id: 't055',
            text: 'オートマトンの理論において、文脈自由文法によって認識される言語を受理する能力を持つものはどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: 'オートマトン',
            difficulty: 3,
            explanation: 'プッシュダウンオートマトンは、有限オートマトンにスタック（プッシュダウンストア）を追加したもので、文脈自由文法を認識する能力を持ちます。有限オートマトンは正規文法を認識します。',
            options: [
                { id: 't055-o1', text: 'ア. 有限オートマトン', isCorrect: false },
                { id: 't055-o2', text: 'イ. プッシュダウンオートマトン', isCorrect: true },
                { id: 't055-o3', text: 'ウ. チューリングマシン', isCorrect: false },
                { id: 't055-o4', text: 'エ. マルコフ連鎖', isCorrect: false }
            ]
        },
        {
            id: 't056',
            text: '単精度浮動小数点数（IEEE 754）が32ビットで構成されるのに対し、倍精度浮動小数点数は何ビットで構成されるか。',
            type: 'single',
            category: '基礎理論',
            subCategory: '数値表現',
            difficulty: 1,
            explanation: 'IEEE 754規格において、単精度は32ビット、倍精度は64ビット、四倍精度は128ビットで浮動小数点数を表現します。',
            options: [
                { id: 't056-o1', text: 'ア. 16ビット', isCorrect: false },
                { id: 't056-o2', text: 'イ. 48ビット', isCorrect: false },
                { id: 't056-o3', text: 'ウ. 64ビット', isCorrect: true },
                { id: 't056-o4', text: 'エ. 128ビット', isCorrect: false }
            ]
        },
        {
            id: 't057',
            text: 'ソートアルゴリズムの安定性（Stable Sort）に関する説明として、最も適切なものはどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: 'アルゴリズム',
            difficulty: 3,
            explanation: '安定ソートとは、ソートキーが等しい要素の元の順序関係が、ソート後も保たれるソートアルゴリズムのことです。例えば、名前順でソートした後に点数順で安定ソートを行うと、同じ点数の人の中では名前順が維持されます。',
            options: [
                { id: 't057-o1', text: 'ア. どのようなデータ配列に対しても、計算量が常に一定である。', isCorrect: false },
                { id: 't057-o2', text: 'イ. ソートキーが等しい要素の元の順序が、ソート後も維持される。', isCorrect: true },
                { id: 't057-o3', text: 'ウ. 外部メモリを使用せずに、内部メモリだけでソートが完了する。', isCorrect: false },
                { id: 't057-o4', text: 'エ. 再帰的な呼び出しを用いずに実装されている。', isCorrect: false }
            ]
        },
        {
            id: 't058',
            text: '情報理論において、情報の不確かさの度合いを表す尺度はどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: '情報理論',
            difficulty: 2,
            explanation: 'エントロピーは、情報源がどれだけ予測しにくいか、つまり情報の不確かさを定量的に表す指標です。エントロピーが高いほど、情報量が多いと言えます。',
            options: [
                { id: 't058-o1', text: 'ア. エントロピー', isCorrect: true },
                { id: 't058-o2', text: 'イ. スループット', isCorrect: false },
                { id: 't058-o3', text: 'ウ. レイテンシ', isCorrect: false },
                { id: 't058-o4', text: 'エ. バンド幅', isCorrect: false }
            ]
        }
,
        {
            id: 't037',
            text: '公開鍵暗号方式に関する記述として、最も適切なものはどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: '暗号技術',
            difficulty: 2,
            explanation: '公開鍵暗号方式では、暗号化と復号に異なる鍵（公開鍵と秘密鍵）を使用します。暗号化に使う公開鍵は誰にでも配布してよいため、鍵の配送問題を解決できます。選択肢アとウは共通鍵暗号方式の特徴です。選択肢エは逆です。',
            options: [
                { id: 't037-o1', text: 'ア. 暗号化と復号に同じ鍵を使用する。', isCorrect: false },
                { id: 't037-o2', text: 'イ. 鍵の配送が不要であるため、安全に鍵を共有できる。', isCorrect: true },
                { id: 't037-o3', text: 'ウ. 代表的なアルゴリズムにDESがある。', isCorrect: false },
                { id: 't037-o4', text: 'エ. 暗号化鍵は秘密にし、復号鍵を公開する。', isCorrect: false }
            ]
        },
        {
            id: 't038',
            text: 'DNSの再帰的な問合せに関する記述として、最も適切なものはどれか。',
            type: 'single',
            category: 'ネットワーク',
            subCategory: 'インターネット技術',
            difficulty: 3,
            explanation: '再帰的な問合せでは、問合せを受けたDNSサーバ（通常はキャッシュDNSサーバ）が、他のDNSサーバに順次問合せを行い、最終的な結果（IPアドレス）を得てからクライアントに応答します。選択肢アは反復的な問合せの説明です。',
            options: [
                { id: 't038-o1', text: 'ア. クライアントからの問合せに対し、キャッシュサーバが知っている情報のみを返し、知らない場合は上位のサーバをクライアントに紹介する。', isCorrect: false },
                { id: 't038-o2', text: 'イ. クライアントからの問合せに対し、キャッシュサーバが最終的なIPアドレスを調べてクライアントに返す。', isCorrect: true },
                { id: 't038-o3', text: 'ウ. ルートDNSサーバが、すべてのドメインのIPアドレス情報を保持している。', isCorrect: false },
                { id: 't038-o4', text: 'エ. クライアントが直接ルートDNSサーバに問合せを行う。', isCorrect: false }
            ]
        },
        {
            id: 't039',
            text: 'SQLにおいて、テーブルから条件に合う行数を数えるために使用する集約関数はどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'SQL',
            difficulty: 1,
            explanation: 'COUNT関数は、指定された条件に一致する行の数を返します。SUMは合計値、MAXは最大値、AVGは平均値を計算する集約関数です。',
            options: [
                { id: 't039-o1', text: 'ア. SUM', isCorrect: false },
                { id: 't039-o2', text: 'イ. MAX', isCorrect: false },
                { id: 't039-o3', text: 'ウ. COUNT', isCorrect: true },
                { id: 't039-o4', text: 'エ. AVG', isCorrect: false }
            ]
        },
        {
            id: 't040',
            text: 'RAID5に関する記述として、最も適切なものはどれか。',
            type: 'single',
            category: 'ハードウェア',
            subCategory: '補助記憶装置',
            difficulty: 2,
            explanation: 'RAID5は、データと共にパリティ情報を各ディスクに分散して記録します。これにより、いずれか1台のディスクが故障しても、残りのデータとパリティから元のデータを復元できます。',
            options: [
                { id: 't040-o1', text: 'ア. 複数のディスクにデータを分散して書き込むが、冗長性はない。', isCorrect: false },
                { id: 't040-o2', text: 'イ. 2台のディスクに全く同じデータを書き込む。', isCorrect: false },
                { id: 't040-o3', text: 'ウ. データとパリティ情報を各ディスクに分散して書き込む。', isCorrect: true },
                { id: 't040-o4', text: 'エ. 2台以上のディスクが同時に故障しても復旧できる。', isCorrect: false }
            ]
        },
        {
            id: 't041',
            text: 'IoTデバイスから得られる大量のデータを、デバイスの近くに設置されたサーバで一次処理し、クラウドへのデータ転送量や処理負荷を軽減する仕組みを何と呼ぶか。',
            type: 'single',
            category: 'ネットワーク',
            subCategory: 'ネットワーク応用',
            difficulty: 2,
            explanation: 'エッジコンピューティングは、データが発生する場所（エッジ）の近くでデータを処理することで、リアルタイム性の向上や通信コストの削減を図る技術です。',
            options: [
                { id: 't041-o1', text: 'ア. クラウドコンピューティング', isCorrect: false },
                { id: 't041-o2', text: 'イ. スーパーコンピューティング', isCorrect: false },
                { id: 't041-o3', text: 'ウ. エッジコンピューティング', isCorrect: true },
                { id: 't041-o4', text: 'エ. グリッドコンピューティング', isCorrect: false }
            ]
        },
        {
            id: 't042',
            text: 'Webサイトの脆弱性を悪用する攻撃の一つであるクロスサイトスクリプティング(XSS)の説明として、最も適切なものはどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: 'Webセキュリティ',
            difficulty: 2,
            explanation: 'クロスサイトスクリプティング（XSS）は、攻撃者が脆弱性のあるWebサイトに悪意のあるスクリプトを埋め込み、それを閲覧した他のユーザのブラウザ上で実行させる攻撃です。',
            options: [
                { id: 't042-o1', text: 'ア. 大量のデータを送りつけてサーバのサービスを停止させる。', isCorrect: false },
                { id: 't042-o2', text: 'イ. 悪意のあるスクリプトをWebページに埋め込み、ユーザのブラウザで実行させる。', isCorrect: true },
                { id: 't042-o3', text: 'ウ. SQL文を不正に操作してデータベースを改ざん、または情報を窃取する。', isCorrect: false },
                { id: 't042-o4', text: 'エ. 利用者の意図しないWebサイトへのリクエストを強制的に送信させる。', isCorrect: false }
            ]
        },
        {
            id: 't043',
            text: 'オブジェクト指向プログラミングにおいて、あるクラスの特性を別のクラスが継承し、機能の追加や変更を行うことができる性質を何と呼ぶか。',
            type: 'single',
            category: '基礎理論',
            subCategory: 'オブジェクト指向',
            difficulty: 1,
            explanation: '継承（インヘリタンス）は、親クラスの性質（属性やメソッド）を子クラスが引き継ぐ仕組みです。これにより、コードの再利用性が高まります。カプセル化はデータの隠蔽、ポリモーフィズムは多様性を意味します。',
            options: [
                { id: 't043-o1', text: 'ア. カプセル化', isCorrect: false },
                { id: 't043-o2', text: 'イ. 継承（インヘリタンス）', isCorrect: true },
                { id: 't043-o3', text: 'ウ. ポリモーフィズム（多様性）', isCorrect: false },
                { id: 't043-o4', text: 'エ. オーバーロード', isCorrect: false }
            ]
        },
        {
            id: 't044',
            text: '機械学習の学習方法の一つで、正解ラベルが付与された大量のデータを学習し、未知のデータに対する予測モデルを構築する手法はどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: 'AI',
            difficulty: 2,
            explanation: '教師あり学習は、入力データとそれに対応する正解（ラベル）のペアを学習データとして用い、モデルを訓練する手法です。分類や回帰などのタスクに用いられます。',
            options: [
                { id: 't044-o1', text: 'ア. 教師あり学習', isCorrect: true },
                { id: 't044-o2', text: 'イ. 教師なし学習', isCorrect: false },
                { id: 't044-o3', text: 'ウ. 強化学習', isCorrect: false },
                { id: 't044-o4', text: 'エ. 深層学習', isCorrect: false }
            ]
        },
        {
            id: 't045',
            text: 'OSI基本参照モデルにおいて、IPアドレスを用いて通信経路の選択を行う層はどれか。',
            type: 'single',
            category: 'ネットワーク',
            subCategory: 'プロトコル',
            difficulty: 2,
            explanation: 'ネットワーク層（第3層）は、IPアドレスを基に、異なるネットワーク間の通信経路を決定する役割（ルーティング）を担います。',
            options: [
                { id: 't045-o1', text: 'ア. データリンク層', isCorrect: false },
                { id: 't045-o2', text: 'イ. ネットワーク層', isCorrect: true },
                { id: 't045-o3', text: 'ウ. トランスポート層', isCorrect: false },
                { id: 't045-o4', text: 'エ. アプリケーション層', isCorrect: false }
            ]
        },
        {
            id: 't046',
            text: '関係データベースにおいて、テーブルから特定の条件を満たす行を抽出する操作を何と呼ぶか。',
            type: 'single',
            category: 'データベース',
            subCategory: '関係モデル',
            difficulty: 2,
            explanation: '選択（Selection）は、関係代数における操作の一つで、指定した条件に合致する行（タプル）をテーブルから取り出す操作です。射影は列を抽出する操作です。',
            options: [
                { id: 't046-o1', text: 'ア. 射影 (Projection)', isCorrect: false },
                { id: 't046-o2', text: 'イ. 選択 (Selection)', isCorrect: true },
                { id: 't046-o3', text: 'ウ. 結合 (Join)', isCorrect: false },
                { id: 't046-o4', text: 'エ. 和 (Union)', isCorrect: false }
            ]
        }
,
        {
            id: 't047',
            text: '浮動小数点数の表現において、仮数部と指数部が用いられる。このうち、数値の有効数字を表すのはどちらか。',
            type: 'single',
            category: '基礎理論',
            subCategory: '数値表現',
            difficulty: 2,
            explanation: '浮動小数点数は、仮数部 × 基数の指数部乗 で表現されます。仮数部は有効数字を、指数部は桁の位置（スケール）を表します。',
            options: [
                { id: 't047-o1', text: 'ア. 仮数部', isCorrect: true },
                { id: 't047-o2', text: 'イ. 指数部', isCorrect: false },
                { id: 't047-o3', text: 'ウ. 両方で表す', isCorrect: false },
                { id: 't047-o4', text: 'エ. どちらでもない', isCorrect: false }
            ]
        },
        {
            id: 't048',
            text: 'CPUが命令を解読し、実行する一連のサイクルのことを何と呼ぶか。',
            type: 'single',
            category: 'ハードウェア',
            subCategory: 'コンピュータ構成要素',
            difficulty: 2,
            explanation: '命令サイクルは、CPUが主記憶から命令を読み出し（フェッチ）、解読（デコード）し、実行するまでの一連の流れを指します。',
            options: [
                { id: 't048-o1', text: 'ア. クロックサイクル', isCorrect: false },
                { id: 't048-o2', text: 'イ. マシンサイクル', isCorrect: false },
                { id: 't048-o3', text: 'ウ. 命令サイクル', isCorrect: true },
                { id: 't048-o4', text: 'エ. バスサイクル', isCorrect: false }
            ]
        },
        {
            id: 't049',
            text: 'WebサーバとWebブラウザ間の通信で、状態を保存しない（ステートレスな）プロトコルはどれか。',
            type: 'single',
            category: 'ネットワーク',
            subCategory: 'プロトコル',
            difficulty: 1,
            explanation: 'HTTPはステートレスなプロトコルであり、各リクエストは独立して扱われ、サーバは過去のリクエスト情報を記憶しません。状態を保持するためにはCookieなどの技術が使われます。',
            options: [
                { id: 't049-o1', text: 'ア. HTTP', isCorrect: true },
                { id: 't049-o2', text: 'イ. FTP', isCorrect: false },
                { id: 't049-o3', text: 'ウ. SMTP', isCorrect: false },
                { id: 't049-o4', text: 'エ. TCP', isCorrect: false }
            ]
        },
        {
            id: 't050',
            text: 'マルウェアの一種であり、システムに感染し、ファイルを暗号化して使用不能にし、復号のために金銭を要求するものはどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: 'マルウェア',
            difficulty: 1,
            explanation: 'ランサムウェアは、感染したコンピュータのファイルを暗号化し、元に戻すことと引き換えに身代金（ランサム）を要求するマルウェアです。',
            options: [
                { id: 't050-o1', text: 'ア. スパイウェア', isCorrect: false },
                { id: 't050-o2', text: 'イ. ランサムウェア', isCorrect: true },
                { id: 't050-o3', text: 'ウ. ワーム', isCorrect: false },
                { id: 't050-o4', text: 'エ. トロイの木馬', isCorrect: false }
            ]
        },
        {
            id: 't051',
            text: 'データベースにおいて、複数のトランザクションを同時に実行しても、それぞれが独立して実行されているかのように見せる特性を何と呼ぶか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'トランザクション処理',
            difficulty: 2,
            explanation: 'ACID特性のうち、隔離性（Isolation）は、複数のトランザクションが互いに干渉することなく、独立して実行されることを保証する性質です。',
            options: [
                { id: 't051-o1', text: 'ア. 原子性 (Atomicity)', isCorrect: false },
                { id: 't051-o2', text: 'イ. 一貫性 (Consistency)', isCorrect: false },
                { id: 't051-o3', text: 'ウ. 隔離性 (Isolation)', isCorrect: true },
                { id: 't051-o4', text: 'エ. 永続性 (Durability)', isCorrect: false }
            ]
        },
        {
            id: 't052',
            text: 'オープンソースソフトウェア（OSS）のライセンスに関する記述として、最も適切なものはどれか。',
            type: 'single',
            category: 'OS',
            subCategory: 'オープンソース',
            difficulty: 2,
            explanation: 'OSSはソースコードが公開されており、誰でも自由に利用、改変、再配布が可能です。ただし、その際にはライセンス条項に従う必要があります。GPLやMITライセンスなど様々な種類があります。',
            options: [
                { id: 't052-o1', text: 'ア. 常に無料で利用でき、商用利用はできない。', isCorrect: false },
                { id: 't052-o2', text: 'イ. ソースコードが公開されており、ライセンスに従うことで自由に利用や改変ができる。', isCorrect: true },
                { id: 't052-o3', text: 'ウ. 一度公開されると、誰でも著作権を主張できる。', isCorrect: false },
                { id: 't052-o4', text: 'エ. ソースコードは非公開だが、実行ファイルは自由に配布できる。', isCorrect: false }
            ]
        },
        {
            id: 't053',
            text: 'VLAN (Virtual LAN) の説明として、最も適切なものはどれか。',
            type: 'single',
            category: 'ネットワーク',
            subCategory: 'ネットワーク技術',
            difficulty: 2,
            explanation: 'VLANは、物理的な接続形態とは独立に、スイッチの機能を利用して仮想的なLANセグメントを構築する技術です。これにより、柔軟なネットワーク構成が可能になります。',
            options: [
                { id: 't053-o1', text: 'ア. 公衆網を利用して仮想的な専用線を構築する技術。', isCorrect: false },
                { id: 't053-o2', text: 'イ. 物理的な接続に関わらず、仮想的なブロードキャストドメインを構成する技術。', isCorrect: true },
                { id: 't053-o3', text: 'ウ. 複数の物理サーバを1台のサーバであるかのように見せる技術。', isCorrect: false },
                { id: 't053-o4', text: 'エ. 1台の物理サーバ上で複数のOSを同時に実行する技術。', isCorrect: false }
            ]
        },
        {
            id: 't054',
            text: 'ハッシュ関数が持つ特徴の一つである「不可逆性」とは、どのような性質か。',
            type: 'single',
            category: '基礎理論',
            subCategory: '暗号技術',
            difficulty: 2,
            explanation: '不可逆性とは、ハッシュ値から元のデータを復元することが困難であるという性質です。この性質により、パスワードの保存などに利用されます。',
            options: [
                { id: 't054-o1', text: 'ア. 同じデータからは常に同じハッシュ値が生成される。', isCorrect: false },
                { id: 't054-o2', text: 'イ. 異なるデータから同じハッシュ値が生成されることはない。', isCorrect: false },
                { id: 't054-o3', text: 'ウ. 生成されたハッシュ値から元のデータを復元することが困難である。', isCorrect: true },
                { id: 't054-o4', text: 'エ. 入力データが1ビットでも異なれば、ハッシュ値は大きく異なる。', isCorrect: false }
            ]
        },
        {
            id: 't055',
            text: 'システムの信頼性を表す指標であるMTBF (Mean Time Between Failures) が示すものはどれか。',
            type: 'single',
            category: 'ハードウェア',
            subCategory: '信頼性設計',
            difficulty: 2,
            explanation: 'MTBF（平均故障間隔）は、システムが故障から復旧し、次に故障するまでの平均時間を示します。この値が大きいほど、システムの信頼性が高いと言えます。',
            options: [
                { id: 't055-o1', text: 'ア. システムが故障してから復旧するまでの平均時間。', isCorrect: false },
                { id: 't055-o2', text: 'イ. システムが故障する間隔の平均時間。', isCorrect: true },
                { id: 't055-o3', text: 'ウ. システムが正常に稼働している時間の割合。', isCorrect: false },
                { id: 't055-o4', text: 'エ. 1年間に発生する平均故障回数。', isCorrect: false }
            ]
        },
        {
            id: 't056',
            text: 'SQLのビュー(VIEW)に関する記述として、最も適切なものはどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'SQL',
            difficulty: 2,
            explanation: 'ビューは、一つ以上のテーブルから特定の条件でデータを抽出した結果を、仮想的なテーブルとして定義したものです。実データは持たず、セキュリティの向上やクエリの簡略化に利用されます。',
            options: [
                { id: 't056-o1', text: 'ア. データを物理的に格納するテーブルである。', isCorrect: false },
                { id: 't056-o2', text: 'イ. 複数のテーブルを結合した結果を仮想的なテーブルとして定義したものである。', isCorrect: true },
                { id: 't056-o3', text: 'ウ. データの検索を高速化するための索引である。', isCorrect: false },
                { id: 't056-o4', text: 'エ. トランザクション処理を自動化する仕組みである。', isCorrect: false }
            ]
        },
        {
            id: 't057',
            text: 'ディジタル署名が保証するものは、主に「完全性」と何か。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: '認証技術',
            difficulty: 2,
            explanation: 'ディジタル署名は、送信されたデータが改ざんされていないこと（完全性）と、そのデータが確かに本人から送信されたものであること（認証）を保証します。',
            options: [
                { id: 't057-o1', text: 'ア. 機密性', isCorrect: false },
                { id: 't057-o2', text: 'イ. 可用性', isCorrect: false },
                { id: 't057-o3', text: 'ウ. 認証', isCorrect: true },
                { id: 't057-o4', text: 'エ. 匿名性', isCorrect: false }
            ]
        },
        {
            id: 't058',
            text: '情報理論において、情報源が持つ情報の不確かさの度合いを示す尺度はどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: '情報理論',
            difficulty: 2,
            explanation: 'エントロピーは、情報源がどれだけ予測しにくいか、つまり情報の不確かさを定量的に表す指標です。エントロピーが高いほど、情報量が多いと言えます。',
            options: [
                { id: 't058-o1', text: 'ア. エントロピー', isCorrect: true },
                { id: 't058-o2', text: 'イ. スループット', isCorrect: false },
                { id: 't058-o3', text: 'ウ. レイテンシ', isCorrect: false },
                { id: 't058-o4', text: 'エ. バンド幅', isCorrect: false }
            ]
        },
        {
            id: 't059',
            text: 'CPUと主記憶の間に設置され、データの読み書きを高速化するための小容量で高速なメモリはどれか。',
            type: 'single',
            category: 'ハードウェア',
            subCategory: 'コンピュータ構成要素',
            difficulty: 1,
            explanation: 'キャッシュメモリは、CPUが頻繁にアクセスするデータを主記憶からコピーして保持することで、低速な主記憶へのアクセス回数を減らし、処理速度を向上させます。',
            options: [
                { id: 't059-o1', text: 'ア. レジスタ', isCorrect: false },
                { id: 't059-o2', text: 'イ. キャッシュメモリ', isCorrect: true },
                { id: 't059-o3', text: 'ウ. 仮想記憶', isCorrect: false },
                { id: 't059-o4', text: 'エ. フラッシュメモリ', isCorrect: false }
            ]
        },
        {
            id: 't060',
            text: 'OSのタスクスケジューリング方式の一つで、各タスクに均等な時間（タイムクウォンタム）を割り当て、順番に実行していく方式はどれか。',
            type: 'single',
            category: 'OS',
            subCategory: 'プロセス管理',
            difficulty: 2,
            explanation: 'ラウンドロビン方式は、実行可能状態のタスクを順番に、一定時間ずつCPUに割り当てて実行します。対話的な処理に向いています。',
            options: [
                { id: 't060-o1', text: 'ア. FIFO方式', isCorrect: false },
                { id: 't060-o2', text: 'イ. 優先度順方式', isCorrect: false },
                { id: 't060-o3', text: 'ウ. ラウンドロビン方式', isCorrect: true },
                { id: 't060-o4', text: 'エ. 最短ジョブ優先方式', isCorrect: false }
            ]
        },
        {
            id: 't061',
            text: 'WAF (Web Application Firewall) の主な役割として、最も適切なものはどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: 'ネットワークセキュリティ',
            difficulty: 2,
            explanation: 'WAFは、Webアプリケーションの脆弱性を狙った攻撃（SQLインジェクションやクロスサイトスクリプティングなど）を検知し、防御することに特化したファイアウォールです。',
            options: [
                { id: 't061-o1', text: 'ア. ウイルスの感染を検知・駆除する。', isCorrect: false },
                { id: 't061-o2', text: 'イ. ネットワーク層での不正なパケットを遮断する。', isCorrect: false },
                { id: 't061-o3', text: 'ウ. Webアプリケーションへの攻撃を検知・防御する。', isCorrect: true },
                { id: 't061-o4', text: 'エ. メールの送受信を監視し、スパムメールを遮断する。', isCorrect: false }
            ]
        }
,
        {
            id: 't062',
            text: '関係データベースのインデックス（索引）の主な目的はどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'データベース設計',
            difficulty: 1,
            explanation: 'インデックスは、テーブル内の特定の列の値をキーとして、対応する行の位置情報を保持するデータ構造です。これにより、特定のデータを高速に検索できます。',
            options: [
                { id: 't062-o1', text: 'ア. データの検索速度を向上させる。', isCorrect: true },
                { id: 't062-o2', text: 'イ. データの物理的な格納順序を保証する。', isCorrect: false },
                { id: 't062-o3', text: 'ウ. データの冗長性を排除する。', isCorrect: false },
                { id: 't062-o4', text: 'エ. データのバックアップを自動的に作成する。', isCorrect: false }
            ]
        },
        {
            id: 't063',
            text: 'TCP/IPモデルの4階層に含まれないものはどれか。',
            type: 'single',
            category: 'ネットワーク',
            subCategory: 'プロトコル',
            difficulty: 2,
            explanation: 'TCP/IPモデルは、アプリケーション層、トランスポート層、インターネット層、ネットワークインタフェース層の4階層で構成されます。セッション層はOSI基本参照モデルの第5層です。',
            options: [
                { id: 't063-o1', text: 'ア. アプリケーション層', isCorrect: false },
                { id: 't063-o2', text: 'イ. トランスポート層', isCorrect: false },
                { id: 't063-o3', text: 'ウ. インターネット層', isCorrect: false },
                { id: 't063-o4', text: 'エ. セッション層', isCorrect: true }
            ]
        },
        {
            id: 't064',
            text: '2要素認証（2FA）の例として、最も適切なものはどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: '認証技術',
            difficulty: 2,
            explanation: '2要素認証は、「知識情報（パスワードなど）」「所持情報（スマートフォンなど）」「生体情報（指紋など）」のうち、異なる2つの要素を組み合わせて認証することです。パスワードと、スマートフォンに送られるワンタイムパスワードの組合せは典型的な例です。',
            options: [
                { id: 't064-o1', text: 'ア. パスワードと秘密の質問を組み合わせる。', isCorrect: false },
                { id: 't064-o2', text: 'イ. パスワードと、スマートフォンに表示されるワンタイムパスワードを組み合わせる。', isCorrect: true },
                { id: 't064-o3', text: 'ウ. 指紋認証と顔認証を組み合わせる。', isCorrect: false },
                { id: 't064-o4', text: 'エ. 長くて複雑なパスワードを設定する。', isCorrect: false }
            ]
        },
        {
            id: 't065',
            text: '木構造の探索アルゴリズムの一つで、根から始まり、可能な限り深く探索し、行き止まりになったら戻って別の分岐を探索する方法はどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: 'アルゴリズム',
            difficulty: 2,
            explanation: '深さ優先探索（DFS: Depth-First Search）は、スタックを利用して実装され、一つの経路を深く探索していく特徴があります。',
            options: [
                { id: 't065-o1', text: 'ア. 幅優先探索 (BFS)', isCorrect: false },
                { id: 't065-o2', text: 'イ. 深さ優先探索 (DFS)', isCorrect: true },
                { id: 't065-o3', text: 'ウ. ダイクストラ法', isCorrect: false },
                { id: 't065-o4', text: 'エ. A*アルゴリズム', isCorrect: false }
            ]
        },
        {
            id: 't066',
            text: 'RAID1の構成として、最も適切なものはどれか。',
            type: 'single',
            category: 'ハードウェア',
            subCategory: '補助記憶装置',
            difficulty: 2,
            explanation: 'RAID1はミラーリングとも呼ばれ、2台以上のディスクに全く同じデータを書き込むことで、1台が故障しても他のディスクで運用を継続できる高い冗長性を持ちます。',
            options: [
                { id: 't066-o1', text: 'ア. 複数のディスクにデータを分散して書き込む（ストライピング）。', isCorrect: false },
                { id: 't066-o2', text: 'イ. 2台のディスクに全く同じデータを書き込む（ミラーリング）。', isCorrect: true },
                { id: 't066-o3', text: 'ウ. データとパリティを分散して書き込む。', isCorrect: false },
                { id: 't066-o4', text: 'エ. 複数のディスクを1つの大きなディスクとして扱う。', isCorrect: false }
            ]
        },
        {
            id: 't067',
            text: '仮想化技術の一つで、OSの上に仮想化ソフトウェアをインストールし、その上でゲストOSを動作させる方式はどれか。',
            type: 'single',
            category: 'OS',
            subCategory: '仮想化',
            difficulty: 2,
            explanation: 'ホストOS型は、既存のOS（ホストOS）上で仮想化ソフトウェアを動作させる方式です。手軽に導入できる反面、ハイパーバイザ型に比べて性能面で劣る場合があります。',
            options: [
                { id: 't067-o1', text: 'ア. ホストOS型', isCorrect: true },
                { id: 't067-o2', text: 'イ. ハイパーバイザ型', isCorrect: false },
                { id: 't067-o3', text: 'ウ. コンテナ型', isCorrect: false },
                { id: 't067-o4', text: 'エ. エミュレーション型', isCorrect: false }
            ]
        },
        {
            id: 't068',
            text: '電子メールの送信に使われるプロトコルはどれか。',
            type: 'single',
            category: 'ネットワーク',
            subCategory: 'プロトコル',
            difficulty: 1,
            explanation: 'SMTP (Simple Mail Transfer Protocol) は、クライアントからメールサーバへ、またメールサーバ間で電子メールを転送するために使用されるプロトコルです。POP3やIMAPはメール受信に使われます。',
            options: [
                { id: 't068-o1', text: 'ア. POP3', isCorrect: false },
                { id: 't068-o2', text: 'イ. IMAP', isCorrect: false },
                { id: 't068-o3', text: 'ウ. SMTP', isCorrect: true },
                { id: 't068-o4', text: 'エ. HTTP', isCorrect: false }
            ]
        },
        {
            id: 't069',
            text: 'データベースのロックに関する記述として、最も適切なものはどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'トランザクション処理',
            difficulty: 2,
            explanation: 'ロックは、複数のトランザクションが同時に同じデータにアクセスする際に、データの一貫性を保つための排他制御の仕組みです。ロックされたデータには他のトランザクションはアクセスを制限されます。',
            options: [
                { id: 't069-o1', text: 'ア. データベース全体の検索を高速化する仕組みである。', isCorrect: false },
                { id: 't069-o2', text: 'イ. データのバックアップを自動的に取得する機能である。', isCorrect: false },
                { id: 't069-o3', text: 'ウ. 複数のトランザクションが同時に同じデータにアクセスするのを制御する仕組みである。', isCorrect: true },
                { id: 't069-o4', text: 'エ. データベースの利用者を認証する仕組みである。', isCorrect: false }
            ]
        },
        {
            id: 't070',
            text: '標的型攻撃メールに関する記述として、最も適切なものはどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: 'サイバー攻撃',
            difficulty: 2,
            explanation: '標的型攻撃メールは、特定の組織や個人を狙い、業務に関係があるかのように装った巧妙な内容で、受信者にマルウェア付きの添付ファイルを開かせたり、不正なサイトへ誘導したりします。',
            options: [
                { id: 't070-o1', text: 'ア. 不特定多数に同じ内容のメールを大量に送りつける。', isCorrect: false },
                { id: 't070-o2', text: 'イ. 特定の組織や個人を狙い、巧妙な内容でマルウェア感染を狙う。', isCorrect: true },
                { id: 't070-o3', text: 'ウ. メールサーバに大量のデータを送りつけ、サービスを妨害する。', isCorrect: false },
                { id: 't070-o4', text: 'エ. 他人になりすまして、パスワードなどを聞き出そうとする。', isCorrect: false }
            ]
        },
        {
            id: 't071',
            text: '10進数 0.625 を2進数で表したものはどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: '数値表現',
            difficulty: 2,
            explanation: '小数部を2倍していき、整数部を並べることで変換します。0.625 * 2 = 1.25 (整数部1)、0.25 * 2 = 0.5 (整数部0)、0.5 * 2 = 1.0 (整数部1)。よって、0.101となります。',
            options: [
                { id: 't071-o1', text: 'ア. 0.11', isCorrect: false },
                { id: 't071-o2', text: 'イ. 0.101', isCorrect: true },
                { id: 't071-o3', text: 'ウ. 0.011', isCorrect: false },
                { id: 't071-o4', text: 'エ. 0.111', isCorrect: false }
            ]
        },
        {
            id: 't072',
            text: 'デュアルシステムの説明として、最も適切なものはどれか。',
            type: 'single',
            category: 'ハードウェア',
            subCategory: '信頼性設計',
            difficulty: 3,
            explanation: 'デュアルシステムは、同じ処理を行う2系統のシステムを用意し、処理結果を照合することで信頼性を高める方式です。一方のシステムに障害が発生しても、もう一方で処理を継続できます。',
            options: [
                { id: 't072-o1', text: 'ア. 1台のサーバで複数のOSを同時に稼働させる。', isCorrect: false },
                { id: 't072-o2', text: 'イ. 2系統のシステムで同じ処理を行い、結果を照合する。', isCorrect: true },
                { id: 't072-o3', text: 'ウ. 処理の負荷を複数のサーバに分散させる。', isCorrect: false },
                { id: 't072-o4', text: 'エ. 待機系のシステムを用意し、主系に障害が発生したら切り替える。', isCorrect: false }
            ]
        },
        {
            id: 't073',
            text: 'コンテナ型仮想化技術の代表的なソフトウェアはどれか。',
            type: 'single',
            category: 'OS',
            subCategory: '仮想化',
            difficulty: 2,
            explanation: 'Dockerは、アプリケーションをコンテナと呼ばれる独立した環境にパッケージ化し、実行するための代表的なコンテナ型仮想化ソフトウェアです。VMwareやHyper-Vはハイパーバイザ型の仮想化ソフトウェアです。',
            options: [
                { id: 't073-o1', text: 'ア. VMware', isCorrect: false },
                { id: 't073-o2', text: 'イ. Hyper-V', isCorrect: false },
                { id: 't073-o3', text: 'ウ. Docker', isCorrect: true },
                { id: 't073-o4', text: 'エ. VirtualBox', isCorrect: false }
            ]
        },
        {
            id: 't074',
            text: 'NAT (Network Address Translation) の主な機能はどれか。',
            type: 'single',
            category: 'ネットワーク',
            subCategory: 'インターネット技術',
            difficulty: 2,
            explanation: 'NATは、プライベートIPアドレスとグローバルIPアドレスを相互に変換する技術です。これにより、一つのグローバルIPアドレスで複数の端末がインターネットに接続できます。',
            options: [
                { id: 't074-o1', text: 'ア. ドメイン名からIPアドレスを検索する。', isCorrect: false },
                { id: 't074-o2', text: 'イ. プライベートIPアドレスとグローバルIPアドレスを相互に変換する。', isCorrect: true },
                { id: 't074-o3', text: 'ウ. IPアドレスを動的に割り当てる。', isCorrect: false },
                { id: 't074-o4', text: 'エ. 通信経路を暗号化する。', isCorrect: false }
            ]
        },
        {
            id: 't075',
            text: 'NoSQLデータベースに分類されないものはどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'データベースの種類',
            difficulty: 2,
            explanation: 'PostgreSQLは、行と列からなるテーブルでデータを管理するリレーショナルデータベース管理システム（RDBMS）です。MongoDB, Redis, CassandraはNoSQLデータベースに分類されます。',
            options: [
                { id: 't075-o1', text: 'ア. MongoDB', isCorrect: false },
                { id: 't075-o2', text: 'イ. Redis', isCorrect: false },
                { id: 't075-o3', text: 'ウ. Cassandra', isCorrect: false },
                { id: 't075-o4', text: 'エ. PostgreSQL', isCorrect: true }
            ]
        },
        {
            id: 't076',
            text: 'ISMS (情報セキュリティマネジメントシステム) 適合性評価制度の認証基準として用いられる国際規格はどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: '情報セキュリティマネジメント',
            difficulty: 3,
            explanation: 'ISO/IEC 27001は、組織における情報セキュリティマネジメントシステム（ISMS）の要求事項を規定した国際規格です。ISMS適合性評価制度は、この規格に基づいて組織のISMSを認証します。',
            options: [
                { id: 't076-o1', text: 'ア. ISO 9001', isCorrect: false },
                { id: 't076-o2', text: 'イ. ISO/IEC 27001', isCorrect: true },
                { id: 't076-o3', text: 'ウ. ISO 14001', isCorrect: false },
                { id: 't076-o4', text: 'エ. JIS Q 15001', isCorrect: false }
            ]
        },
        {
            id: 't077',
            text: '論理回路において、入力Aと入力Bのどちらか一方が1のときだけ出力が1となるゲートはどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: '論理回路',
            difficulty: 1,
            explanation: 'XORゲート（排他的論理和）は、入力が異なる場合（一方が1で他方が0の場合）にのみ出力が1となります。',
            options: [
                { id: 't077-o1', text: 'ア. ANDゲート', isCorrect: false },
                { id: 't077-o2', text: 'イ. ORゲート', isCorrect: false },
                { id: 't077-o3', text: 'ウ. XORゲート', isCorrect: true },
                { id: 't077-o4', text: 'エ. NANDゲート', isCorrect: false }
            ]
        },
        {
            id: 't078',
            text: '10進数の0.625を2進数で表したものはどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: '数値表現',
            difficulty: 2,
            explanation: '0.625を2進数に変換する場合、0.625×2=1.25（整数部1）、0.25×2=0.5（整数部0）、0.5×2=1.0（整数部1）となり、0.101となります。',
            options: [
                { id: 't078-o1', text: 'ア. 0.100', isCorrect: false },
                { id: 't078-o2', text: 'イ. 0.101', isCorrect: true },
                { id: 't078-o3', text: 'ウ. 0.110', isCorrect: false },
                { id: 't078-o4', text: 'エ. 0.111', isCorrect: false }
            ]
        },
        {
            id: 't079',
            text: 'クイックソートの平均計算量はどれか。',
            type: 'single',
            category: '基礎理論',
            subCategory: 'アルゴリズム',
            difficulty: 3,
            explanation: 'クイックソートの平均計算量はO(n log n)ですが、最悪の場合はO(n²)となります。ただし、実用上は高速なソートアルゴリズムとして広く利用されています。',
            options: [
                { id: 't079-o1', text: 'ア. O(n)', isCorrect: false },
                { id: 't079-o2', text: 'イ. O(n log n)', isCorrect: true },
                { id: 't079-o3', text: 'ウ. O(n²)', isCorrect: false },
                { id: 't079-o4', text: 'エ. O(n³)', isCorrect: false }
            ]
        },
        {
            id: 't080',
            text: 'CPUの命令実行方式で、命令を読み取ってから実行するまでの各段階をパイプライン処理することで、複数の命令を並列実行する方式はどれか。',
            type: 'single',
            category: 'ハードウェア',
            subCategory: 'プロセッサ',
            difficulty: 2,
            explanation: 'パイプライン処理は、命令の実行を複数の段階に分割し、各段階を異なる命令で並列実行することで、スループットを向上させる技術です。',
            options: [
                { id: 't080-o1', text: 'ア. シリアル処理', isCorrect: false },
                { id: 't080-o2', text: 'イ. パイプライン処理', isCorrect: true },
                { id: 't080-o3', text: 'ウ. マルチプログラミング', isCorrect: false },
                { id: 't080-o4', text: 'エ. マルチプロセッシング', isCorrect: false }
            ]
        },
        {
            id: 't081',
            text: '主記憶装置と補助記憶装置の間でデータ転送を行う際に、ブロック単位で転送する方式はどれか。',
            type: 'single',
            category: 'ハードウェア',
            subCategory: '記憶装置',
            difficulty: 2,
            explanation: 'ページング方式は、仮想記憶管理において主記憶と補助記憶間でページ（固定長のブロック）単位でデータ転送を行う方式です。',
            options: [
                { id: 't081-o1', text: 'ア. シーク', isCorrect: false },
                { id: 't081-o2', text: 'イ. ページング', isCorrect: true },
                { id: 't081-o3', text: 'ウ. キャッシング', isCorrect: false },
                { id: 't081-o4', text: 'エ. バッファリング', isCorrect: false }
            ]
        },
        {
            id: 't082',
            text: 'OSの機能で、複数のプログラムを同時に実行しているように見せる技術はどれか。',
            type: 'single',
            category: 'OS',
            subCategory: 'プロセス管理',
            difficulty: 1,
            explanation: 'マルチタスクは、CPUの時間を細かく分割して複数のプログラムに割り当てることで、複数のプログラムを同時に実行しているように見せる技術です。',
            options: [
                { id: 't082-o1', text: 'ア. マルチプログラミング', isCorrect: false },
                { id: 't082-o2', text: 'イ. マルチタスク', isCorrect: true },
                { id: 't082-o3', text: 'ウ. マルチプロセッシング', isCorrect: false },
                { id: 't082-o4', text: 'エ. マルチスレッディング', isCorrect: false }
            ]
        },
        {
            id: 't083',
            text: 'デッドロックが発生する必要条件のうち、「資源の占有と待機」の説明として適切なものはどれか。',
            type: 'single',
            category: 'OS',
            subCategory: 'プロセス管理',
            difficulty: 3,
            explanation: '「資源の占有と待機」とは、プロセスが少なくとも1つの資源を占有した状態で、他のプロセスが占有している資源の解放を待機している状態を指します。',
            options: [
                { id: 't083-o1', text: 'ア. プロセスが資源を獲得した後、解放しないこと', isCorrect: false },
                { id: 't083-o2', text: 'イ. 資源を占有したまま、他の資源を待機すること', isCorrect: true },
                { id: 't083-o3', text: 'ウ. 資源の割り当て順序が決まっていないこと', isCorrect: false },
                { id: 't083-o4', text: 'エ. プロセスが互いに相手の資源を待機していること', isCorrect: false }
            ]
        },
        {
            id: 't084',
            text: 'TCP/IPのネットワーク層で使用されるプロトコルはどれか。',
            type: 'single',
            category: 'ネットワーク',
            subCategory: 'プロトコル',
            difficulty: 1,
            explanation: 'IP（Internet Protocol）はTCP/IPモデルのネットワーク層で動作し、パケットのルーティングと配送を担当します。',
            options: [
                { id: 't084-o1', text: 'ア. TCP', isCorrect: false },
                { id: 't084-o2', text: 'イ. IP', isCorrect: true },
                { id: 't084-o3', text: 'ウ. HTTP', isCorrect: false },
                { id: 't084-o4', text: 'エ. FTP', isCorrect: false }
            ]
        },
        {
            id: 't085',
            text: 'DNSの主な役割として適切なものはどれか。',
            type: 'single',
            category: 'ネットワーク',
            subCategory: 'アプリケーション',
            difficulty: 2,
            explanation: 'DNS（Domain Name System）は、ドメイン名をIPアドレスに変換する役割を担う、インターネットの基本的なサービスです。',
            options: [
                { id: 't085-o1', text: 'ア. ドメイン名をIPアドレスに変換する', isCorrect: true },
                { id: 't085-o2', text: 'イ. IPアドレスをMACアドレスに変換する', isCorrect: false },
                { id: 't085-o3', text: 'ウ. データを暗号化する', isCorrect: false },
                { id: 't085-o4', text: 'エ. 電子メールを転送する', isCorrect: false }
            ]
        },
        {
            id: 't086',
            text: '関係データベースの正規化において、第3正規形（3NF）を満たすための条件はどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'データベース設計',
            difficulty: 3,
            explanation: '第3正規形は、第2正規形を満たし、かつ非キー属性が他の非キー属性に従属しない（推移的関数依存がない）状態です。',
            options: [
                { id: 't086-o1', text: 'ア. すべての属性が原子値であること', isCorrect: false },
                { id: 't086-o2', text: 'イ. 部分関数従属が存在しないこと', isCorrect: false },
                { id: 't086-o3', text: 'ウ. 推移的関数従属が存在しないこと', isCorrect: true },
                { id: 't086-o4', text: 'エ. 結合従属が存在しないこと', isCorrect: false }
            ]
        },
        {
            id: 't087',
            text: 'SQLで、テーブルから重複を除いたデータを取得するために使用するキーワードはどれか。',
            type: 'single',
            category: 'データベース',
            subCategory: 'SQL',
            difficulty: 1,
            explanation: 'DISTINCTキーワードを使用すると、SELECT文の結果から重複する行を除いてデータを取得できます。',
            options: [
                { id: 't087-o1', text: 'ア. UNIQUE', isCorrect: false },
                { id: 't087-o2', text: 'イ. DISTINCT', isCorrect: true },
                { id: 't087-o3', text: 'ウ. DIFFERENT', isCorrect: false },
                { id: 't087-o4', text: 'エ. SINGLE', isCorrect: false }
            ]
        },
        {
            id: 't088',
            text: '公開鍵暗号方式の説明として適切なものはどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: '暗号技術',
            difficulty: 2,
            explanation: '公開鍵暗号方式は、暗号化用の公開鍵と復号用の秘密鍵のペアを使用し、公開鍵を自由に配布できるのが特徴です。',
            options: [
                { id: 't088-o1', text: 'ア. 同じ鍵で暗号化と復号を行う方式', isCorrect: false },
                { id: 't088-o2', text: 'イ. 公開鍵と秘密鍵のペアを使用する方式', isCorrect: true },
                { id: 't088-o3', text: 'ウ. 共有鍵を事前に安全に配布する必要がある方式', isCorrect: false },
                { id: 't088-o4', text: 'エ. 処理速度が最も速い暗号方式', isCorrect: false }
            ]
        },
        {
            id: 't089',
            text: 'ファイアウォールの主な機能として適切なものはどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: 'ネットワークセキュリティ',
            difficulty: 1,
            explanation: 'ファイアウォールは、ネットワークの境界で通信を監視し、定められたルールに基づいて通信を許可・拒否することで、不正なアクセスを防ぎます。',
            options: [
                { id: 't089-o1', text: 'ア. ウイルスを検出・駆除する', isCorrect: false },
                { id: 't089-o2', text: 'イ. 不正な通信を遮断する', isCorrect: true },
                { id: 't089-o3', text: 'ウ. データを暗号化する', isCorrect: false },
                { id: 't089-o4', text: 'エ. スパムメールをフィルタリングする', isCorrect: false }
            ]
        },
        {
            id: 't090',
            text: 'コンピュータウイルスの感染経路として最も一般的でないものはどれか。',
            type: 'single',
            category: 'セキュリティ',
            subCategory: 'ウイルス対策',
            difficulty: 2,
            explanation: '電源ケーブルを通じた感染は技術的に不可能です。ウイルスはソフトウェアやデータを介して感染します。',
            options: [
                { id: 't090-o1', text: 'ア. 電子メールの添付ファイル', isCorrect: false },
                { id: 't090-o2', text: 'イ. Webサイトの閲覧', isCorrect: false },
                { id: 't090-o3', text: 'ウ. USBメモリなどの記憶媒体', isCorrect: false },
                { id: 't090-o4', text: 'エ. 電源ケーブル', isCorrect: true }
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
        },
        {
            id: 'm003',
            text: 'プロジェクトマネジメントのプロセス群のうち、プロジェクトの目標を達成するために、進捗を監視し、計画からの逸脱を是正するプロセス群はどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'PMBOK',
            difficulty: 2,
            explanation: '監視・コントロールプロセス群は、プロジェクトのパフォーマンスを測定し、計画との差異を分析して是正措置を講じるための一連のプロセスです。',
            options: [
                { id: 'm003-o1', text: 'ア. 立上げプロセス群', isCorrect: false },
                { id: 'm003-o2', text: 'イ. 計画プロセス群', isCorrect: false },
                { id: 'm003-o3', text: 'ウ. 実行プロセス群', isCorrect: false },
                { id: 'm003-o4', text: 'エ. 監視・コントロールプロセス群', isCorrect: true }
            ]
        },
        {
            id: 'm004',
            text: 'システムの監査人が、監査対象の部門から独立している必要があるのはなぜか。',
            type: 'single',
            category: 'システム監査',
            subCategory: '監査の基本原則',
            difficulty: 3,
            explanation: '監査の客観性と公平性を担保するため、監査人は監査対象となる活動から独立した立場でなければなりません。',
            options: [
                { id: 'm004-o1', text: 'ア. 監査の専門性を高めるため', isCorrect: false },
                { id: 'm004-o2', text: 'イ. 監査の客観性と公平性を確保するため', isCorrect: true },
                { id: 'm004-o3', text: 'ウ. 監査コストを削減するため', isCorrect: false },
                { id: 'm004-o4', text: 'エ. 監査期間を短縮するため', isCorrect: false }
            ]
        },
        {
            id: 'm005',
            text: 'プロジェクトの作業を階層的に分解し、管理可能な単位に分割する手法はどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'スコープマネジメント',
            difficulty: 2,
            explanation: 'WBS (Work Breakdown Structure) は、プロジェクトの成果物と作業を階層的に要素分解したもので、プロジェクト全体のスコープを定義し、作業の管理を容易にします。',
            options: [
                { id: 'm005-o1', text: 'ア. WBS', isCorrect: true },
                { id: 'm005-o2', text: 'イ. PERT図', isCorrect: false },
                { id: 'm005-o3', text: 'ウ. ガントチャート', isCorrect: false },
                { id: 'm005-o4', text: 'エ. アローダイアグラム', isCorrect: false }
            ]
        },
        {
            id: 'm006',
            text: 'プロジェクトの全工程を完了するために必要な最短期間を決定する経路はどれか。この経路上の作業が遅延すると、プロジェクト全体の完了も遅延する。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'スケジュールマネジメント',
            difficulty: 2,
            explanation: 'クリティカルパス（最長経路）は、プロジェクトの開始から終了までの経路のうち、所要時間が最長となるものです。このパス上の作業が遅れると、プロジェクト全体の完了日も遅れます。',
            options: [
                { id: 'm006-o1', text: 'ア. クリティカルパス', isCorrect: true },
                { id: 'm006-o2', text: 'イ. スコープ', isCorrect: false },
                { id: 'm006-o3', text: 'ウ. ベースライン', isCorrect: false },
                { id: 'm006-o4', text: 'エ. マイルストーン', isCorrect: false }
            ]
        },
        {
            id: 'm007',
            text: 'アジャイル開発手法の一つであるスクラムにおいて、開発チームが主体的に計画を立て、日々の進捗確認を行う短い期間の反復サイクルを何と呼ぶか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'アジャイル開発',
            difficulty: 2,
            explanation: 'スプリントは、スクラムにおける1週間から1ヶ月程度の短い反復期間です。スプリントごとに、チームは計画、設計、実装、テストを行い、動作するプロダクトの一部を完成させます。',
            options: [
                { id: 'm007-o1', text: 'ア. イテレーション', isCorrect: false },
                { id: 'm007-o2', text: 'イ. スプリント', isCorrect: true },
                { id: 'm007-o3', text: 'ウ. ウォーターフォール', isCorrect: false },
                { id: 'm007-o4', text: 'エ. リリース', isCorrect: false }
            ]
        },
        {
            id: 'm008',
            text: 'プロジェクトの進捗管理手法であるEVM（アーンドバリュー・マネジメント）において、計画上の出来高（予算）を表す指標はどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: '進捗管理',
            difficulty: 3,
            explanation: 'PV (Planned Value) は、ある時点までに完了しているはずの作業の予算コストです。計画価値とも呼ばれます。',
            options: [
                { id: 'm008-o1', text: 'ア. PV (Planned Value)', isCorrect: true },
                { id: 'm008-o2', text: 'イ. EV (Earned Value)', isCorrect: false },
                { id: 'm008-o3', text: 'ウ. AC (Actual Cost)', isCorrect: false },
                { id: 'm008-o4', text: 'エ. CPI (Cost Performance Index)', isCorrect: false }
            ]
        },
        {
            id: 'm009',
            text: 'プロジェクトに対する要求事項を定義し、その成果物を受け入れる役割を持つ主要な利害関係者は誰か。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'ステークホルダーマネジメント',
            difficulty: 1,
            explanation: 'プロジェクトスポンサーは、プロジェクトの資金を提供し、組織内でのプロジェクトを擁護する役割を担います。最終的な成果物の受け入れ責任者でもあります。',
            options: [
                { id: 'm009-o1', text: 'ア. プロジェクトマネージャ', isCorrect: false },
                { id: 'm009-o2', text: 'イ. プロジェクトチーム', isCorrect: false },
                { id: 'm009-o3', text: 'ウ. プロジェクトスポンサー', isCorrect: true },
                { id: 'm009-o4', text: 'エ. 運用担当者', isCorrect: false }
            ]
        },
        {
            id: 'm010',
            text: 'PMBOKガイドによれば、プロジェクトマネジメントは10の知識エリアに分類される。次のうち、その知識エリアに含まれないものはどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'PMBOK',
            difficulty: 2,
            explanation: 'PMBOKの10の知識エリアには、統合、スコープ、スケジュール、コスト、品質、資源、コミュニケーション、リスク、調達、ステークホルダーが含まれます。モチベーション管理は資源マネジメントの一部ではありますが、独立した知識エリアではありません。',
            options: [
                { id: 'm010-o1', text: 'ア. リスク・マネジメント', isCorrect: false },
                { id: 'm010-o2', text: 'イ. 調達マネジメント', isCorrect: false },
                { id: 'm010-o3', text: 'ウ. コミュニケーション・マネジメント', isCorrect: false },
                { id: 'm010-o4', text: 'エ. モチベーション・マネジメント', isCorrect: true }
            ]
        },
        {
            id: 'm011',
            text: 'プロジェクトのリスクマネジメント活動において、特定されたリスクの発生確率や影響度を評価し、優先順位付けを行うプロセスはどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'リスクマネジメント',
            difficulty: 2,
            explanation: 'リスク分析（定性的・定量的リスク分析）は、特定された個々のリスクの発生確率と影響度を評価し、それらを組み合わせることでリスクの優先順位を決定するプロセスです。',
            options: [
                { id: 'm011-o1', text: 'ア. リスク特定', isCorrect: false },
                { id: 'm011-o2', text: 'イ. リスク分析', isCorrect: true },
                { id: 'm011-o3', text: 'ウ. リスク対応計画', isCorrect: false },
                { id: 'm011-o4', text: 'エ. リスク監視', isCorrect: false }
            ]
        },
        {
            id: 'm012',
            text: 'ITサービスにおいて、サービスの提供者と利用者の間で合意したサービス品質のレベルを定義した文書はどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'SLA',
            difficulty: 2,
            explanation: 'SLA (Service Level Agreement) は、サービスの提供者と利用者の間で、サービスの品質（可用性、性能、サポート時間など）に関する具体的な目標値を設定し、合意するものです。',
            options: [
                { id: 'm012-o1', text: 'ア. SLA (Service Level Agreement)', isCorrect: true },
                { id: 'm012-o2', text: 'イ. OLA (Operational Level Agreement)', isCorrect: false },
                { id: 'm012-o3', text: 'ウ. UC (Underpinning Contract)', isCorrect: false },
                { id: 'm012-o4', text: 'エ. BCP (Business Continuity Plan)', isCorrect: false }
            ]
        },
        {
            id: 'm013',
            text: 'ITサービスマネジメントのベストプラクティスを集めたフレームワークであり、世界的に広く採用されているものはどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'ITIL',
            difficulty: 1,
            explanation: 'ITIL (Information Technology Infrastructure Library) は、ITサービスマネジメントの成功事例（ベストプラクティス）を体系的にまとめた書籍群であり、多くの組織で参照されています。',
            options: [
                { id: 'm013-o1', text: 'ア. COBIT', isCorrect: false },
                { id: 'm013-o2', text: 'イ. PMBOK', isCorrect: false },
                { id: 'm013-o3', text: 'ウ. ITIL', isCorrect: true },
                { id: 'm013-o4', text: 'エ. ISO 27001', isCorrect: false }
            ]
        },
        {
            id: 'm014',
            text: 'ITサービスマネジメントにおける問題管理プロセスの主な目的はどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'プロセス',
            difficulty: 2,
            explanation: '問題管理は、インシデントの根本原因を特定し、恒久的な解決策を見つけることで、将来のインシデントの再発を防止することを目的とします。',
            options: [
                { id: 'm014-o1', text: 'ア. サービスの中断から可能な限り迅速にサービスを復旧させること。', isCorrect: false },
                { id: 'm014-o2', text: 'イ. インシデントの根本原因を特定し、再発を防止すること。', isCorrect: true },
                { id: 'm014-o3', text: 'ウ. 変更作業によるサービスへの影響を最小限に抑えること。', isCorrect: false },
                { id: 'm014-o4', text: 'エ. ユーザからの問い合わせに対する単一の窓口を提供すること。', isCorrect: false }
            ]
        },
        {
            id: 'm015',
            text: 'ITサービスに対する全ての変更を効率的かつ迅速に処理するためのプロセスはどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'プロセス',
            difficulty: 2,
            explanation: '変更管理は、ITサービスへの変更（ハードウェア、ソフトウェア、ドキュメントなど）を評価、計画、承認、実装、レビューするプロセスです。目的は、変更に伴うリスクを最小化することです。',
            options: [
                { id: 'm015-o1', text: 'ア. インシデント管理', isCorrect: false },
                { id: 'm015-o2', text: 'イ. 問題管理', isCorrect: false },
                { id: 'm015-o3', text: 'ウ. 変更管理', isCorrect: true },
                { id: 'm015-o4', text: 'エ. リリース管理', isCorrect: false }
            ]
        },
        {
            id: 'm016',
            text: 'ITILにおいて、ユーザからの全ての問い合わせやインシデント報告を受け付ける単一の窓口として機能する組織単位はどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: '機能',
            difficulty: 1,
            explanation: 'サービスデスクは、ユーザとITサービス提供者との間の窓口として機能し、インシデントの記録、分類、初期対応、エスカレーションなどを行います。',
            options: [
                { id: 'm016-o1', text: 'ア. サービスデスク', isCorrect: true },
                { id: 'm016-o2', text: 'イ. 技術管理部門', isCorrect: false },
                { id: 'm016-o3', text: 'ウ. アプリケーション管理部門', isCorrect: false },
                { id: 'm016-o4', text: 'エ. 変更諮問委員会 (CAB)', isCorrect: false }
            ]
        },
        {
            id: 'm017',
            text: 'ITILのサービスライフサイクルのうち、サービスの価値、有効性、効率性を継続的に改善していく活動が含まれる段階はどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'ITIL',
            difficulty: 3,
            explanation: '継続的サービス改善（CSI）は、PDCAサイクル（Plan-Do-Check-Act）を用いて、ITサービスとサービスマネジメントプロセスを測定・分析し、改善を推進する段階です。',
            options: [
                { id: 'm017-o1', text: 'ア. サービスストラテジ', isCorrect: false },
                { id: 'm017-o2', text: 'イ. サービストランジション', isCorrect: false },
                { id: 'm017-o3', text: 'ウ. サービスオペレーション', isCorrect: false },
                { id: 'm017-o4', text: 'エ. 継続的サービス改善', isCorrect: true }
            ]
        },
        {
            id: 'm018',
            text: 'インシデント管理と問題管理の主な違いは何か。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'プロセス',
            difficulty: 2,
            explanation: 'インシデント管理は「サービスの迅速な復旧」を目的とするのに対し、問題管理は「インシデントの根本原因の特定と恒久的な解決」を目的とします。',
            options: [
                { id: 'm018-o1', text: 'ア. インシデント管理は緊急性が高く、問題管理は緊急性が低い。', isCorrect: false },
                { id: 'm018-o2', text: 'イ. インシデント管理は暫定対応、問題管理は恒久対応を目指す。', isCorrect: true },
                { id: 'm018-o3', text: 'ウ. インシデント管理はユーザが報告し、問題管理はシステムが自動検知する。', isCorrect: false },
                { id: 'm018-o4', text: 'エ. インシデント管理は技術部門、問題管理は営業部門が担当する。', isCorrect: false }
            ]
        }
,
        {
            id: 'm011',
            text: 'プロジェクトマネジメントの知識エリアで、プロジェクトのスコープ、時間、コスト、品質の目標と制約を統合し、管理するものはどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: '統合マネジメント',
            difficulty: 2,
            explanation: '統合マネジメントは、プロジェクトマネジメントの各プロセス群を調整・統合する役割を担います。スコープ、時間、コスト、品質などの要素間のトレードオフを管理し、プロジェクト全体の目標達成を目指します。',
            options: [
                { id: 'm011-o1', text: 'ア. スコープマネジメント', isCorrect: false },
                { id: 'm011-o2', text: 'イ. コミュニケーションマネジメント', isCorrect: false },
                { id: 'm011-o3', text: 'ウ. 統合マネジメント', isCorrect: true },
                { id: 'm011-o4', text: 'エ. リスクマネジメント', isCorrect: false }
            ]
        },
        {
            id: 'm012',
            text: 'システムの開発が完了し、運用を開始した後の保守作業に含まれないものはどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'システム保守',
            difficulty: 1,
            explanation: '新規機能の追加は、システムの価値を高めるための「改良」や「エンハンスメント」に分類され、通常の保守作業（障害対応や性能改善など）とは区別されることが多いです。',
            options: [
                { id: 'm012-o1', text: 'ア. プログラムのバグ修正', isCorrect: false },
                { id: 'm012-o2', text: 'イ. OSのバージョンアップに伴うプログラム修正', isCorrect: false },
                { id: 'm012-o3', text: 'ウ. 利用者からの問合せ対応', isCorrect: false },
                { id: 'm012-o4', text: 'エ. 全く新しい機能の追加開発', isCorrect: true }
            ]
        },
        {
            id: 'm013',
            text: 'ITサービスマネジメントのフレームワークであり、ベストプラクティスをまとめたものはどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'ITIL',
            difficulty: 2,
            explanation: 'ITIL (Information Technology Infrastructure Library) は、ITサービスマネジメントにおける成功事例（ベストプラクティス）を体系的にまとめた書籍群です。',
            options: [
                { id: 'm013-o1', text: 'ア. PMBOK', isCorrect: false },
                { id: 'm013-o2', text: 'イ. ITIL', isCorrect: true },
                { id: 'm013-o3', text: 'ウ. CMMI', isCorrect: false },
                { id: 'm013-o4', text: 'エ. SWEBOK', isCorrect: false }
            ]
        },
        {
            id: 'm014',
            text: 'プロジェクトのリスクマネジメントにおいて、特定されたリスクの発生確率と影響度を評価し、優先順位を付けるプロセスはどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'リスクマネジメント',
            difficulty: 2,
            explanation: '定性的リスク分析は、各リスクの発生確率とプロジェクト目標への影響度を評価し、優先順位付けを行うプロセスです。これにより、重点的に対応すべきリスクを特定します。',
            options: [
                { id: 'm014-o1', text: 'ア. リスク特定', isCorrect: false },
                { id: 'm014-o2', text: 'イ. 定性的リスク分析', isCorrect: true },
                { id: 'm014-o3', text: 'ウ. リスク対応計画', isCorrect: false },
                { id: 'm014-o4', text: 'エ. リスク監視', isCorrect: false }
            ]
        },
        {
            id: 'm015',
            text: 'システム監査の目的として、最も適切なものはどれか。',
            type: 'single',
            category: 'システム監査',
            subCategory: '監査の目的',
            difficulty: 1,
            explanation: 'システム監査は、独立した第三者の視点から情報システムを評価し、その信頼性、安全性、効率性などが確保されているかを保証（アシュアランス）または助言することを目的とします。',
            options: [
                { id: 'm015-o1', text: 'ア. システム開発者を処罰すること。', isCorrect: false },
                { id: 'm015-o2', text: 'イ. システムの信頼性・安全性・効率性を評価し、保証または助言を与えること。', isCorrect: true },
                { id: 'm015-o3', text: 'ウ. システムの利用者に操作方法を教育すること。', isCorrect: false },
                { id: 'm015-o4', text: 'エ. 競合他社のシステムを分析すること。', isCorrect: false }
            ]
        },
        {
            id: 'm016',
            text: 'SLA (Service Level Agreement) に関する記述として、最も適切なものはどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'サービスレベル管理',
            difficulty: 2,
            explanation: 'SLAは、ITサービスの提供者と利用者の間で合意される、サービスの品質に関する契約です。サービスの範囲、目標レベル、達成できなかった場合のペナルティなどが規定されます。',
            options: [
                { id: 'm016-o1', text: 'ア. サービスの開発手順を定めた内部文書。', isCorrect: false },
                { id: 'm016-o2', text: 'イ. サービスの利用者と提供者の間で結ばれる、サービスの品質に関する合意。', isCorrect: true },
                { id: 'm016-o3', text: 'ウ. システム障害発生時の復旧手順書。', isCorrect: false },
                { id: 'm016-o4', text: 'エ. 新しい技術の導入計画書。', isCorrect: false }
            ]
        },
        {
            id: 'm017',
            text: 'プロジェクトのスケジュール管理で用いられるアローダイアグラム（PERT図）の特徴はどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'スケジュール管理',
            difficulty: 2,
            explanation: 'アローダイアグラムは、作業の前後関係を矢印で示し、プロジェクト全体のクリティカルパス（最も時間のかかる経路）を特定するのに役立ちます。',
            options: [
                { id: 'm017-o1', text: 'ア. プロジェクトのメンバ構成を示す。', isCorrect: false },
                { id: 'm017-o2', text: 'イ. プロジェクトのコストの内訳を示す。', isCorrect: false },
                { id: 'm017-o3', text: 'ウ. 作業間の関連性とクリティカルパスを明確にする。', isCorrect: true },
                { id: 'm017-o4', text: 'エ. プロジェクトのリスクを一覧表示する。', isCorrect: false }
            ]
        },
        {
            id: 'm018',
            text: 'システムの変更要求を一元的に管理し、変更による影響を評価・承認するプロセスを何と呼ぶか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: '変更管理',
            difficulty: 2,
            explanation: '変更管理は、システムへの変更要求を受け付け、その影響評価、承認、実装、レビューまでの一連のプロセスを管理し、無秩序な変更による混乱を防ぐことを目的とします。',
            options: [
                { id: 'm018-o1', text: 'ア. インシデント管理', isCorrect: false },
                { id: 'm018-o2', text: 'イ. 問題管理', isCorrect: false },
                { id: 'm018-o3', text: 'ウ. 構成管理', isCorrect: false },
                { id: 'm018-o4', text: 'エ. 変更管理', isCorrect: true }
            ]
        },
        {
            id: 'm019',
            text: 'プロジェクトのステークホルダとして、適切でないものはどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'ステークホルダ管理',
            difficulty: 1,
            explanation: 'ステークホルダとは、プロジェクトに利害関係を持つ個人や組織のことです。プロジェクトに全く無関係な他社の従業員は、通常ステークホルダには含まれません。',
            options: [
                { id: 'm019-o1', text: 'ア. プロジェクトのスポンサー', isCorrect: false },
                { id: 'm019-o2', text: 'イ. プロジェクトチームのメンバ', isCorrect: false },
                { id: 'm019-o3', text: 'ウ. プロジェクトの成果物を利用する顧客', isCorrect: false },
                { id: 'm019-o4', text: 'エ. プロジェクトに全く関係のない他社の従業員', isCorrect: true }
            ]
        },
        {
            id: 'm020',
            text: 'システム障害が発生した際に、根本原因を特定し、恒久的な対策を講じるためのプロセスはどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: '問題管理',
            difficulty: 2,
            explanation: '問題管理は、インシデント（個々の障害事象）の根本原因を突き止め、再発防止策を講じるプロセスです。インシデント管理が暫定的な復旧を目指すのに対し、問題管理は根本解決を目指します。',
            options: [
                { id: 'm020-o1', text: 'ア. インシデント管理', isCorrect: false },
                { id: 'm020-o2', text: 'イ. 問題管理', isCorrect: true },
                { id: 'm020-o3', text: 'ウ. イベント管理', isCorrect: false },
                { id: 'm020-o4', text: 'エ. 要求実現', isCorrect: false }
            ]
        }
,
        {
            id: 'm021',
            text: 'WBS (Work Breakdown Structure) を作成する主な目的は何か。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'スコープ管理',
            difficulty: 1,
            explanation: 'WBSは、プロジェクトの作業を階層的に分解し、管理可能な単位に分割するものです。これにより、作業の全体像が明確になり、スケジュールやコストの見積もり、進捗管理が容易になります。',
            options: [
                { id: 'm021-o1', text: 'ア. プロジェクトの作業を階層的に分解し、管理しやすくする。', isCorrect: true },
                { id: 'm021-o2', text: 'イ. プロジェクトメンバのスキルを評価する。', isCorrect: false },
                { id: 'm021-o3', text: 'ウ. プロジェクトの資金調達計画を立てる。', isCorrect: false },
                { id: 'm021-o4', text: 'エ. プロジェクトのリスクを洗い出す。', isCorrect: false }
            ]
        },
        {
            id: 'm022',
            text: 'システムの可用性を高めるための対策として、適切でないものはどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: '可用性管理',
            difficulty: 2,
            explanation: 'データの暗号化は、情報の機密性を高めるための対策であり、システムの稼働率を直接高めるものではありません。他の選択肢は、障害発生時の影響を最小限に抑え、システムを継続的に利用できるようにするための可用性対策です。',
            options: [
                { id: 'm022-o1', text: 'ア. サーバを冗長化（クラスタ化）する。', isCorrect: false },
                { id: 'm022-o2', text: 'イ. 定期的にバックアップを取得する。', isCorrect: false },
                { id: 'm022-o3', text: 'ウ. データを暗号化して保存する。', isCorrect: true },
                { id: 'm022-o4', text: 'エ. 負荷分散装置（ロードバランサ）を導入する。', isCorrect: false }
            ]
        },
        {
            id: 'm023',
            text: 'システム監査人が監査を実施する上で、最も重要視すべき原則はどれか。',
            type: 'single',
            category: 'システム監査',
            subCategory: '監査の基本原則',
            difficulty: 2,
            explanation: 'システム監査人は、監査対象の組織から独立した客観的な立場で監査を行う必要があります。独立性と客観性が担保されていなければ、監査結果の信頼性が損なわれます。',
            options: [
                { id: 'm023-o1', text: 'ア. 開発部門の意見を最優先すること。', isCorrect: false },
                { id: 'm023-o2', text: 'イ. 監査対象の組織から独立した客観的な立場を保つこと。', isCorrect: true },
                { id: 'm023-o3', text: 'ウ. 監査コストを最小限に抑えること。', isCorrect: false },
                { id: 'm023-o4', text: 'エ. 監査期間を可能な限り短縮すること。', isCorrect: false }
            ]
        },
        {
            id: 'm024',
            text: 'プロジェクトのコスト管理において、アーンドバリュー分析（EVM）で用いられる指標のうち、現時点での作業の進捗度を金額で表すものはどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'コスト管理',
            difficulty: 3,
            explanation: 'アーンドバリュー（EV）は、現時点までに完了した作業の価値を、当初の予算に基づいて金額換算したものです。計画上の価値（PV）と実績コスト（AC）とを比較することで、プロジェクトの進捗状況やコスト効率を評価します。',
            options: [
                { id: 'm024-o1', text: 'ア. PV (Planned Value)', isCorrect: false },
                { id: 'm024-o2', text: 'イ. EV (Earned Value)', isCorrect: true },
                { id: 'm024-o3', text: 'ウ. AC (Actual Cost)', isCorrect: false },
                { id: 'm024-o4', text: 'エ. BAC (Budget at Completion)', isCorrect: false }
            ]
        },
        {
            id: 'm025',
            text: 'ITILにおける「インシデント」の定義として、最も適切なものはどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'インシデント管理',
            difficulty: 2,
            explanation: 'インシデントとは、サービスの品質を低下させる、または低下させる可能性のある、計画外の出来事です。例えば、システムの停止や性能の著しい低下などが該当します。',
            options: [
                { id: 'm025-o1', text: 'ア. システムへの変更要求。', isCorrect: false },
                { id: 'm025-o2', text: 'イ. サービスの品質を低下させる計画外の出来事。', isCorrect: true },
                { id: 'm025-o3', text: 'ウ. インシデントの根本原因。', isCorrect: false },
                { id: 'm025-o4', text: 'エ. 新しいサービスの導入計画。', isCorrect: false }
            ]
        },
        {
            id: 'm026',
            text: 'プロジェクトの品質マネジメントにおいて、成果物が要求仕様を満たしていることを検証する活動はどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: '品質マネジメント',
            difficulty: 2,
            explanation: '品質コントロールは、プロジェクトの成果物が品質基準や要求仕様を満たしているかを監視・測定し、結果を記録する活動です。テストやレビューがこれに含まれます。',
            options: [
                { id: 'm026-o1', text: 'ア. 品質計画', isCorrect: false },
                { id: 'm026-o2', text: 'イ. 品質保証', isCorrect: false },
                { id: 'm026-o3', text: 'ウ. 品質コントロール', isCorrect: true },
                { id: 'm026-o4', text: 'エ. 品質改善', isCorrect: false }
            ]
        },
        {
            id: 'm027',
            text: 'ファシリティマネジメントの対象として、最も適切なものはどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'ファシリティマネジメント',
            difficulty: 1,
            explanation: 'ファシリティマネジメントは、企業などが保有・使用する施設・設備（ファシリティ）とその環境を、経営的な視点から総合的に企画、管理、活用する活動です。データセンターの電源設備や空調設備は重要な管理対象です。',
            options: [
                { id: 'm027-o1', text: 'ア. ソフトウェアのライセンス', isCorrect: false },
                { id: 'm027-o2', text: 'イ. 従業員の給与計算', isCorrect: false },
                { id: 'm027-o3', text: 'ウ. データセンターの電源・空調設備', isCorrect: true },
                { id: 'm027-o4', text: 'エ. プロジェクトのスケジュール', isCorrect: false }
            ]
        },
        {
            id: 'm028',
            text: 'システム監査の実施後、監査人が監査で発見した問題点や改善提案をまとめて報告する文書はどれか。',
            type: 'single',
            category: 'システム監査',
            subCategory: '監査報告',
            difficulty: 1,
            explanation: 'システム監査報告書は、監査の目的、範囲、実施した手続き、発見事項、結論、および改善提案などを記載し、経営者や被監査部門に報告するための公式な文書です。',
            options: [
                { id: 'm028-o1', text: 'ア. 監査計画書', isCorrect: false },
                { id: 'm028-o2', text: 'イ. 監査調書', isCorrect: false },
                { id: 'm028-o3', text: 'ウ. システム監査報告書', isCorrect: true },
                { id: 'm028-o4', text: 'エ. 意見交換会記録', isCorrect: false }
            ]
        },
        {
            id: 'm029',
            text: 'プロジェクトのコミュニケーションマネジメントにおいて、ステークホルダに対して定期的にプロジェクトの状況を報告する活動はどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'コミュニケーションマネジメント',
            difficulty: 1,
            explanation: 'パフォーマンス報告は、プロジェクトの進捗状況、コスト状況、課題などを収集・分析し、ステークホルダに伝達する活動です。定例会での報告や進捗報告書の配布などが含まれます。',
            options: [
                { id: 'm029-o1', text: 'ア. パフォーマンス報告', isCorrect: true },
                { id: 'm029-o2', text: 'イ. リスク特定', isCorrect: false },
                { id: 'm029-o3', text: 'ウ. スコープ定義', isCorrect: false },
                { id: 'm029-o4', text: 'エ. 要員調達', isCorrect: false }
            ]
        },
        {
            id: 'm030',
            text: 'ITサービスにおける問題管理プロセスの主な目的はどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: '問題管理',
            difficulty: 2,
            explanation: '問題管理の主な目的は、インシデントの根本原因を特定し、それを排除するための恒久的な解決策を見つけ、再発を防止することです。',
            options: [
                { id: 'm030-o1', text: 'ア. サービスを可能な限り迅速に復旧させること。', isCorrect: false },
                { id: 'm030-o2', text: 'イ. インシデントの再発を防止すること。', isCorrect: true },
                { id: 'm030-o3', text: 'ウ. 全てのIT資産情報を正確に維持すること。', isCorrect: false },
                { id: 'm030-o4', text: 'エ. ユーザからの全ての問合せに回答すること。', isCorrect: false }
            ]
        },
        {
            id: 'm031',
            text: 'アジャイル開発手法の一つであるスクラムで、開発チームの作業を妨げる障害物を排除する役割を担うのは誰か。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'アジャイル開発',
            difficulty: 2,
            explanation: 'スクラムマスターは、スクラムチームが円滑に開発を進められるように支援する役割です。その重要な責務の一つに、チームの生産性を阻害する要因（障害物）を取り除くことがあります。',
            options: [
                { id: 'm031-o1', text: 'ア. プロダクトオーナ', isCorrect: false },
                { id: 'm031-o2', text: 'イ. スクラムマスター', isCorrect: true },
                { id: 'm031-o3', text: 'ウ. 開発チーム', isCorrect: false },
                { id: 'm031-o4', text: 'エ. ステークホルダ', isCorrect: false }
            ]
        },
        {
            id: 'm032',
            text: 'BCP (Business Continuity Plan) の説明として、最も適切なものはどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: '事業継続計画',
            difficulty: 2,
            explanation: 'BCP（事業継続計画）は、災害や事故などの不測の事態が発生した際に、重要な業務を中断させない、または中断しても可能な限り短い時間で復旧させるための方針や手順をまとめた計画です。',
            options: [
                { id: 'm032-o1', text: 'ア. 新規事業を立ち上げるための計画。', isCorrect: false },
                { id: 'm032-o2', text: 'イ. 災害などの緊急時に、重要業務を継続・復旧させるための計画。', isCorrect: true },
                { id: 'm032-o3', text: 'ウ. プロジェクトを計画通りに進めるための管理計画。', isCorrect: false },
                { id: 'm032-o4', text: 'エ. 情報セキュリティを確保するための対策計画。', isCorrect: false }
            ]
        },
        {
            id: 'm033',
            text: 'システム監査基準において、監査人が監査意見を表明する際の判断の尺度となるものはどれか。',
            type: 'single',
            category: 'システム監査',
            subCategory: '監査基準',
            difficulty: 3,
            explanation: '監査人は、監査で得た証拠（監査証拠）を、評価の尺度（監査要点）と照らし合わせることで、情報システムのリスクやコントロールの状態を判断し、監査意見を形成します。',
            options: [
                { id: 'm033-o1', text: 'ア. 監査人の個人的な経験', isCorrect: false },
                { id: 'm033-o2', text: 'イ. 経営者の意向', isCorrect: false },
                { id: 'm033-o3', text: 'ウ. 監査要点', isCorrect: true },
                { id: 'm033-o4', text: 'エ. 世間一般の常識', isCorrect: false }
            ]
        },
        {
            id: 'm034',
            text: 'プロジェクトの完了を公式に認めるプロセスはどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: '統合マネジメント',
            difficulty: 1,
            explanation: 'プロジェクトやフェーズの終結プロセスは、プロジェクト全体の、あるいは特定フェーズの完了を公式に認可するプロセスです。成果物の最終的な受入れや、教訓の文書化などが含まれます。',
            options: [
                { id: 'm034-o1', text: 'ア. プロジェクト憲章作成', isCorrect: false },
                { id: 'm034-o2', text: 'イ. プロジェクト作業の指揮・マネジメント', isCorrect: false },
                { id: 'm034-o3', text: 'ウ. プロジェクトやフェーズの終結', isCorrect: true },
                { id: 'm034-o4', text: 'エ. 統合変更管理', isCorrect: false }
            ]
        },
        {
            id: 'm035',
            text: 'ITサービスの提供に必要な、人、プロセス、技術、および情報を管理するためのシステムを何と呼ぶか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'ITIL',
            difficulty: 3,
            explanation: 'サービスナレッジマネジメントシステム（SKMS）は、ITサービスプロバイダがサービスを管理し提供するために使用する、データと情報の集合体です。構成管理データベース（CMDB）もその一部です。',
            options: [
                { id: 'm035-o1', text: 'ア. CMDB (構成管理データベース)', isCorrect: false },
                { id: 'm035-o2', text: 'イ. SKMS (サービスナレッジマネジメントシステム)', isCorrect: true },
                { id: 'm035-o3', text: 'ウ. DML (確定版メディアライブラリ)', isCorrect: false },
                { id: 'm035-o4', text: 'エ. KEDB (既知の誤りデータベース)', isCorrect: false }
            ]
        }
,
        {
            id: 'm036',
            text: 'プロジェクトのスコープが、当初の計画を超えて無秩序に拡大していく現象を何と呼ぶか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'スコープ管理',
            difficulty: 2,
            explanation: 'スコープ・クリープは、プロジェクトの目標や範囲が明確に定義・管理されていない場合に発生しやすく、コスト超過や納期遅延の主な原因となります。',
            options: [
                { id: 'm036-o1', text: 'ア. スコープ・リープ', isCorrect: false },
                { id: 'm036-o2', text: 'イ. スコープ・クリープ', isCorrect: true },
                { id: 'm036-o3', text: 'ウ. スコープ・ボイリング', isCorrect: false },
                { id: 'm036-o4', text: 'エ. スコープ・ダイビング', isCorrect: false }
            ]
        },
        {
            id: 'm037',
            text: 'ITサービスマネジメントにおいて、サービスデスクの役割として適切でないものはどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'サービスデスク',
            difficulty: 2,
            explanation: 'サービスデスクは、ユーザからの問合せやインシデント報告を受け付ける単一の窓口（SPOC）です。システムの新規開発は、開発部門の役割であり、サービスデスクの役割ではありません。',
            options: [
                { id: 'm037-o1', text: 'ア. ユーザからの問合せの受付', isCorrect: false },
                { id: 'm037-o2', text: 'イ. インシデントの記録と一次対応', isCorrect: false },
                { id: 'm037-o3', text: 'ウ. ユーザへの対応状況の報告', isCorrect: false },
                { id: 'm037-o4', text: 'エ. システムの新規開発', isCorrect: true }
            ]
        },
        {
            id: 'm038',
            text: 'システム監査人が、監査対象部門から提出された資料の正当性を、第三者が発行した資料と照合して確認する手続きはどれか。',
            type: 'single',
            category: 'システム監査',
            subCategory: '監査手続き',
            difficulty: 2,
            explanation: '照合は、複数の異なる情報源から得た情報を突き合わせ、その整合性を確認する監査手続きです。これにより、情報の正確性や信頼性を検証します。',
            options: [
                { id: 'm038-o1', text: 'ア. 計算', isCorrect: false },
                { id: 'm038-o2', text: 'イ. 照合', isCorrect: true },
                { id: 'm038-o3', text: 'ウ. 現地調査', isCorrect: false },
                { id: 'm038-o4', text: 'エ. インタビュー', isCorrect: false }
            ]
        },
        {
            id: 'm039',
            text: 'プロジェクトのタイム・マネジメントにおいて、各アクティビティの順序関係を定義するプロセスはどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'スケジュール管理',
            difficulty: 2,
            explanation: 'アクティビティ順序設定は、プロジェクトの作業（アクティビティ）間の依存関係を識別し、文書化するプロセスです。これにより、プロジェクトの作業順序が明確になります。',
            options: [
                { id: 'm039-o1', text: 'ア. アクティビティ定義', isCorrect: false },
                { id: 'm039-o2', text: 'イ. アクティビティ順序設定', isCorrect: true },
                { id: 'm039-o3', text: 'ウ. アクティビティ資源見積り', isCorrect: false },
                { id: 'm039-o4', text: 'エ. スケジュール作成', isCorrect: false }
            ]
        },
        {
            id: 'm040',
            text: 'ITILのサービスライフサイクルのうち、稼働中のITサービスの価値を維持・向上させるための活動が含まれる段階はどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'ITIL',
            difficulty: 3,
            explanation: '継続的サービス改善（CSI）は、ITサービスの有効性、効率性、コスト効果を継続的に改善していくための活動が含まれる段階です。PDCAサイクルを回して改善活動を推進します。',
            options: [
                { id: 'm040-o1', text: 'ア. サービストランジション', isCorrect: false },
                { id: 'm040-o2', text: 'イ. サービスデザイン', isCorrect: false },
                { id: 'm040-o3', text: 'ウ. サービスオペレーション', isCorrect: false },
                { id: 'm040-o4', text: 'エ. 継続的サービス改善', isCorrect: true }
            ]
        },
        {
            id: 'm041',
            text: 'ソフトウェア開発モデルの一つで、要件定義、設計、実装、テストの各工程を順番に行い、前の工程が完了しないと次に進まないモデルはどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: '開発モデル',
            difficulty: 1,
            explanation: 'ウォータフォールモデルは、開発工程を上流から下流へ、水が流れ落ちるように順番に進めていく古典的な開発モデルです。計画が立てやすい反面、後戻りが難しいという特徴があります。',
            options: [
                { id: 'm041-o1', text: 'ア. ウォータフォールモデル', isCorrect: true },
                { id: 'm041-o2', text: 'イ. プロトタイピングモデル', isCorrect: false },
                { id: 'm041-o3', text: 'ウ. スパイラルモデル', isCorrect: false },
                { id: 'm041-o4', text: 'エ. アジャイルモデル', isCorrect: false }
            ]
        },
        {
            id: 'm042',
            text: '構成管理の目的として、最も適切なものはどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: '構成管理',
            difficulty: 2,
            explanation: '構成管理は、ITサービスを構成する全ての要素（構成品目：CI）を明確に識別し、その情報を正確に維持・管理することを目的とします。これにより、他のマネジメントプロセス（変更管理やインシデント管理など）を支援します。',
            options: [
                { id: 'm042-o1', text: 'ア. プロジェクトの進捗を管理する。', isCorrect: false },
                { id: 'm042-o2', text: 'イ. ITサービスを構成する要素を正確に把握し、管理する。', isCorrect: true },
                { id: 'm042-o3', text: 'ウ. システムの利用マニュアルを作成する。', isCorrect: false },
                { id: 'm042-o4', text: 'エ. ユーザの満足度を測定する。', isCorrect: false }
            ]
        },
        {
            id: 'm043',
            text: 'システム監査において、監査人が監査手続きを実施した結果や入手した資料などを記録したものを何と呼ぶか。',
            type: 'single',
            category: 'システム監査',
            subCategory: '監査手続き',
            difficulty: 2,
            explanation: '監査調書（または監査証拠）は、監査人が監査意見を形成するに至った過程を記録したもので、監査の品質を保証し、監査責任を明らかにするための重要な証拠となります。',
            options: [
                { id: 'm043-o1', text: 'ア. 監査報告書', isCorrect: false },
                { id: 'm043-o2', text: 'イ. 監査計画書', isCorrect: false },
                { id: 'm043-o3', text: 'ウ. 監査調書', isCorrect: true },
                { id: 'm043-o4', text: 'エ. 改善提案書', isCorrect: false }
            ]
        },
        {
            id: 'm044',
            text: 'プロジェクトのリスク対応戦略のうち、リスクの発生確率や影響度を低減させるための対策を講じるものはどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'リスクマネジメント',
            difficulty: 2,
            explanation: 'リスク軽減は、リスクの発生確率や発生した場合の影響度を下げるための対策を講じる、積極的なリスク対応戦略です。例えば、信頼性の高い技術を採用したり、テストを強化したりすることが挙げられます。',
            options: [
                { id: 'm044-o1', text: 'ア. 回避', isCorrect: false },
                { id: 'm044-o2', text: 'イ. 転嫁', isCorrect: false },
                { id: 'm044-o3', text: 'ウ. 軽減', isCorrect: true },
                { id: 'm044-o4', text: 'エ. 受容', isCorrect: false }
            ]
        },
        {
            id: 'm045',
            text: 'IT投資評価指標の一つで、投資額を何年で回収できるかを示す指標はどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'IT投資評価',
            difficulty: 2,
            explanation: '回収期間法（Payback Period）は、投資によって得られるキャッシュフローで、初期投資額を回収するまでにかかる期間を計算する指標です。計算が簡単である一方、回収後のキャッシュフローを考慮しないという欠点があります。',
            options: [
                { id: 'm045-o1', text: 'ア. ROI (Return on Investment)', isCorrect: false },
                { id: 'm045-o2', text: 'イ. NPV (Net Present Value)', isCorrect: false },
                { id: 'm045-o3', text: 'ウ. 回収期間法 (Payback Period)', isCorrect: true },
                { id: 'm045-o4', text: 'エ. IRR (Internal Rate of Return)', isCorrect: false }
            ]
        },
        {
            id: 'm046',
            text: 'ソフトウェアのテスト工程で、複数のモジュールを組み合わせて正しく連携して動作するかを確認するテストはどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: '品質マネジメント',
            difficulty: 1,
            explanation: '結合テストは、単体テストが完了した複数のモジュールを組み合わせて、モジュール間のインターフェースが正しく機能するかを検証するテストです。',
            options: [
                { id: 'm046-o1', text: 'ア. 単体テスト', isCorrect: false },
                { id: 'm046-o2', text: 'イ. 結合テスト', isCorrect: true },
                { id: 'm046-o3', text: 'ウ. システムテスト', isCorrect: false },
                { id: 'm046-o4', text: 'エ. 受け入れテスト', isCorrect: false }
            ]
        },
        {
            id: 'm047',
            text: 'サービスデスクの機能の一つで、利用者からの問合せやインシデント報告の窓口を一本化することを何と呼ぶか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'サービスデスク',
            difficulty: 1,
            explanation: 'SPOC (Single Point of Contact) は、利用者が問合せ先で迷うことがないように、全ての問合せを受け付ける単一の窓口を設けることです。サービスデスクがこの役割を担います。',
            options: [
                { id: 'm047-o1', text: 'ア. FAQ', isCorrect: false },
                { id: 'm047-o2', text: 'イ. SPOC', isCorrect: true },
                { id: 'm047-o3', text: 'ウ. BCP', isCorrect: false },
                { id: 'm047-o4', text: 'エ. SLA', isCorrect: false }
            ]
        },
        {
            id: 'm048',
            text: 'システム監査人が、監査対象の情報システムが関連する法規制や契約上の要求事項を遵守しているかを検証することを何と呼ぶか。',
            type: 'single',
            category: 'システム監査',
            subCategory: '監査の種類',
            difficulty: 2,
            explanation: '遵守性監査は、組織の活動が、関連する法令、規則、基準、社内規程などに準拠しているかを検証する監査です。',
            options: [
                { id: 'm048-o1', text: 'ア. 有効性監査', isCorrect: false },
                { id: 'm048-o2', text: 'イ. 効率性監査', isCorrect: false },
                { id: 'm048-o3', text: 'ウ. 遵守性監査', isCorrect: true },
                { id: 'm048-o4', text: 'エ. 信頼性監査', isCorrect: false }
            ]
        },
        {
            id: 'm049',
            text: 'PMBOKにおいて定義されている10の知識エリアに含まれないものはどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'PMBOK',
            difficulty: 2,
            explanation: 'PMBOKガイド第6版では、10の知識エリア（統合、スコープ、スケジュール、コスト、品質、資源、コミュニケーション、リスク、調達、ステークホルダー）が定義されています。モチベーション管理は、資源マネジメントの一部として扱われますが、独立した知識エリアではありません。',
            options: [
                { id: 'm049-o1', text: 'ア. スコープ・マネジメント', isCorrect: false },
                { id: 'm049-o2', text: 'イ. リスク・マネジメント', isCorrect: false },
                { id: 'm049-o3', text: 'ウ. 調達マネジメント', isCorrect: false },
                { id: 'm049-o4', text: 'エ. モチベーション・マネジメント', isCorrect: true }
            ]
        },
        {
            id: 'm050',
            text: 'ITILにおいて、インシデントの根本原因を管理するデータベースはどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: '問題管理',
            difficulty: 3,
            explanation: '既知の誤りデータベース（KEDB: Known Error Database）は、根本原因が特定された問題と、その回避策や恒久的な解決策を記録したデータベースです。インシデント対応の効率化に役立ちます。',
            options: [
                { id: 'm050-o1', text: 'ア. CMDB (構成管理データベース)', isCorrect: false },
                { id: 'm050-o2', text: 'イ. KEDB (既知の誤りデータベース)', isCorrect: true },
                { id: 'm050-o3', text: 'ウ. DML (確定版メディアライブラリ)', isCorrect: false },
                { id: 'm050-o4', text: 'エ. SLM (サービスレベル管理)', isCorrect: false }
            ]
        },
        {
            id: 'm051',
            text: 'プロジェクトマネジメントにおけるクリティカルパスの説明として適切なものはどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'スケジュール管理',
            difficulty: 3,
            explanation: 'クリティカルパスは、プロジェクト全体の工期に影響を与える一連の作業で、このパス上の作業が遅延するとプロジェクト全体が遅延します。',
            options: [
                { id: 'm051-o1', text: 'ア. 最もコストが高い作業の経路', isCorrect: false },
                { id: 'm051-o2', text: 'イ. 最も多くの要員を必要とする作業の経路', isCorrect: false },
                { id: 'm051-o3', text: 'ウ. 全体の工期を決定する最長時間の作業経路', isCorrect: true },
                { id: 'm051-o4', text: 'エ. 最もリスクが高い作業の経路', isCorrect: false }
            ]
        },
        {
            id: 'm052',
            text: 'アローダイアグラムで使用される記号の意味で、「○」で表されるものはどれか。',
            type: 'single',
            category: 'プロジェクトマネジメント',
            subCategory: 'ネットワーク図',
            difficulty: 2,
            explanation: 'アローダイアグラムでは、「○」（ノード）が作業の開始や完了を表すイベント（結合点）を示します。',
            options: [
                { id: 'm052-o1', text: 'ア. 作業（アクティビティ）', isCorrect: false },
                { id: 'm052-o2', text: 'イ. イベント（結合点）', isCorrect: true },
                { id: 'm052-o3', text: 'ウ. ダミー作業', isCorrect: false },
                { id: 'm052-o4', text: 'エ. マイルストーン', isCorrect: false }
            ]
        },
        {
            id: 'm053',
            text: 'ITILにおける「問題管理」の主な目的はどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'ITIL',
            difficulty: 2,
            explanation: '問題管理の主な目的は、インシデントの根本原因を分析し、再発防止策を講じることで、インシデントの発生を未然に防ぐことです。',
            options: [
                { id: 'm053-o1', text: 'ア. サービス中断を迅速に復旧させる', isCorrect: false },
                { id: 'm053-o2', text: 'イ. インシデントの根本原因を分析し再発を防止する', isCorrect: true },
                { id: 'm053-o3', text: 'ウ. サービスレベルを監視・報告する', isCorrect: false },
                { id: 'm053-o4', text: 'エ. 構成情報を管理する', isCorrect: false }
            ]
        },
        {
            id: 'm054',
            text: 'SLA（サービスレベル協定）の説明として適切なものはどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: 'サービスレベル管理',
            difficulty: 2,
            explanation: 'SLAは、サービス提供者と利用者の間で合意されたサービスの品質レベルを定義した協定です。',
            options: [
                { id: 'm054-o1', text: 'ア. システムの性能要件を定義した技術仕様書', isCorrect: false },
                { id: 'm054-o2', text: 'イ. サービス提供者と利用者間のサービス品質に関する合意事項', isCorrect: true },
                { id: 'm054-o3', text: 'ウ. セキュリティポリシーを定義した文書', isCorrect: false },
                { id: 'm054-o4', text: 'エ. プロジェクトのスケジュールを定義した計画書', isCorrect: false }
            ]
        },
        {
            id: 'm055',
            text: '変更管理プロセスにおいて、変更を実施する前に必要なものはどれか。',
            type: 'single',
            category: 'サービスマネジメント',
            subCategory: '変更管理',
            difficulty: 2,
            explanation: '変更管理では、変更によるリスクを評価し、承認を得るためにCAB（変更諮問委員会）のレビューが必要です。',
            options: [
                { id: 'm055-o1', text: 'ア. 利用者からの要望書', isCorrect: false },
                { id: 'm055-o2', text: 'イ. CABによるレビューと承認', isCorrect: true },
                { id: 'm055-o3', text: 'ウ. ベンダーの技術サポート', isCorrect: false },
                { id: 'm055-o4', text: 'エ. システム停止の通知', isCorrect: false }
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
        },
        {
            id: 's003',
            text: '情報システムの企画・開発・保守において、情報システムのライフサイクルを管理する考え方はどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: '情報システム企画',
            difficulty: 2,
            explanation: 'SLCM（Software Life Cycle Management）は、ソフトウェアの企画から開発、導入、保守、廃棄までの一連のライフサイクルを管理する考え方です。',
            options: [
                { id: 's003-o1', text: 'ア. BPR (Business Process Reengineering)', isCorrect: false },
                { id: 's003-o2', text: 'イ. SLCM (Software Life Cycle Management)', isCorrect: true },
                { id: 's003-o3', text: 'ウ. CRM (Customer Relationship Management)', isCorrect: false },
                { id: 's003-o4', text: 'エ. SCM (Supply Chain Management)', isCorrect: false }
            ]
        },
        {
            id: 's004',
            text: '著作権法によって保護される対象はどれか。',
            type: 'single',
            category: '法務',
            subCategory: '知的財産権',
            difficulty: 1,
            explanation: '著作権法は、思想又は感情を創作的に表現したものであって、文芸、学術、美術又は音楽の範囲に属するものを保護の対象とします。プログラムのコードはこれに含まれますが、アルゴリズム自体はアイデアであり、保護の対象外です。',
            options: [
                { id: 's004-o1', text: 'ア. プログラムのアルゴリズム', isCorrect: false },
                { id: 's004-o2', text: 'イ. プログラムのソースコード', isCorrect: true },
                { id: 's004-o3', text: 'ウ. 通信プロトコル', isCorrect: false },
                { id: 's004-o4', text: 'エ. データ形式', isCorrect: false }
            ]
        },
        {
            id: 's005',
            text: '企業全体の業務と情報システムを統一的な手法でモデル化し、将来のあるべき姿（To-Be）を設定して全体最適化を目指す考え方はどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: 'システム企画',
            difficulty: 2,
            explanation: 'EA (Enterprise Architecture) は、企業の業務プロセスと情報システムを体系的に整理し、現状（As-Is）と目標（To-Be）を明確にすることで、組織全体の最適化を図るためのフレームワークです。',
            options: [
                { id: 's005-o1', text: 'ア. BPR (Business Process Reengineering)', isCorrect: false },
                { id: 's005-o2', text: 'イ. EA (Enterprise Architecture)', isCorrect: true },
                { id: 's005-o3', text: 'ウ. SCM (Supply Chain Management)', isCorrect: false },
                { id: 's005-o4', text: 'エ. MOT (Management of Technology)', isCorrect: false }
            ]
        },
        {
            id: 's006',
            text: 'クラウドサービスの提供モデルのうち、利用者がアプリケーションソフトウェアをインターネット経由で利用する形態はどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: 'クラウドコンピューティング',
            difficulty: 1,
            explanation: 'SaaS (Software as a Service) は、ソフトウェアをサービスとして提供するモデルです。利用者は自身のコンピュータにソフトウェアをインストールすることなく、インターネットブラウザなどを通じて利用できます。',
            options: [
                { id: 's006-o1', text: 'ア. IaaS (Infrastructure as a Service)', isCorrect: false },
                { id: 's006-o2', text: 'イ. PaaS (Platform as a Service)', isCorrect: false },
                { id: 's006-o3', text: 'ウ. SaaS (Software as a Service)', isCorrect: true },
                { id: 's006-o4', text: 'エ. DaaS (Desktop as a Service)', isCorrect: false }
            ]
        },
        {
            id: 's007',
            text: '企業がデジタル技術を活用して、ビジネスモデルや業務、組織文化などを根本的に変革し、競争上の優位性を確立する取り組みを何と呼ぶか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: 'DX',
            difficulty: 1,
            explanation: 'DX (デジタルトランスフォーメーション) は、単なるIT化にとどまらず、デジタル技術を前提としてビジネスのあり方そのものを変革していくという概念です。',
            options: [
                { id: 's007-o1', text: 'ア. デジタライゼーション', isCorrect: false },
                { id: 's007-o2', text: 'イ. デジタルトランスフォーメーション (DX)', isCorrect: true },
                { id: 's007-o3', text: 'ウ. ITガバナンス', isCorrect: false },
                { id: 's007-o4', text: 'エ. ビジネスプロセスアウトソーシング (BPO)', isCorrect: false }
            ]
        },
        {
            id: 's008',
            text: '情報システムの調達において、複数のベンダから提案書を提出してもらい、内容を比較評価して契約先を選定する方法はどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: 'システム調達',
            difficulty: 2,
            explanation: 'RFP (Request for Proposal：提案依頼書) を提示し、複数のベンダからの提案を募り、その内容を評価して最適なベンダを選定する方式です。',
            options: [
                { id: 's008-o1', text: 'ア. RFI (Request for Information)', isCorrect: false },
                { id: 's008-o2', text: 'イ. RFP (Request for Proposal)', isCorrect: true },
                { id: 's008-o3', text: 'ウ. RFQ (Request for Quotation)', isCorrect: false },
                { id: 's008-o4', text: 'エ. NDA (Non-Disclosure Agreement)', isCorrect: false }
            ]
        },
        {
            id: 's009',
            text: 'システムの機能をサービスとして部品化し、それらを組み合わせてシステムを構築する設計思想はどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: 'システム設計思想',
            difficulty: 2,
            explanation: 'SOA (Service-Oriented Architecture：サービス指向アーキテクチャ) は、再利用可能なサービスの集合体としてシステムを設計する考え方で、柔軟性や拡張性を高めることを目的とします。',
            options: [
                { id: 's009-o1', text: 'ア. SOA (Service-Oriented Architecture)', isCorrect: true },
                { id: 's009-o2', text: 'イ. MVC (Model-View-Controller)', isCorrect: false },
                { id: 's009-o3', text: 'ウ. マイクロサービスアーキテクチャ', isCorrect: false },
                { id: 's009-o4', text: 'エ. オブジェクト指向', isCorrect: false }
            ]
        },
        {
            id: 's010',
            text: '情報システムへの投資効果を評価する指標のうち、投資額を何年で回収できるかを示す指標はどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: '投資評価',
            difficulty: 2,
            explanation: '回収期間法（Payback Period Method）は、投資によって得られるキャッシュフローで、初期投資額を回収するまでにかかる期間を計算する方法です。',
            options: [
                { id: 's010-o1', text: 'ア. ROI (Return on Investment)', isCorrect: false },
                { id: 's010-o2', text: 'イ. NPV (Net Present Value)', isCorrect: false },
                { id: 's010-o3', text: 'ウ. IRR (Internal Rate of Return)', isCorrect: false },
                { id: 's010-o4', text: 'エ. 回収期間法', isCorrect: true }
            ]
        },
        {
            id: 's011',
            text: 'システムの信頼性を表す指標であるMTBF（平均故障間隔）とMTTR（平均修復時間）を用いて、稼働率を計算する式はどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: '信頼性設計',
            difficulty: 3,
            explanation: '稼働率（Availability）は、システムが正常に稼働している時間の割合を示し、「MTBF / (MTBF + MTTR)」の式で計算されます。',
            options: [
                { id: 's011-o1', text: 'ア. MTBF / (MTBF + MTTR)', isCorrect: true },
                { id: 's011-o2', text: 'イ. MTTR / (MTBF + MTTR)', isCorrect: false },
                { id: 's011-o3', text: 'ウ. MTBF - MTTR', isCorrect: false },
                { id: 's011-o4', text: 'エ. MTBF + MTTR', isCorrect: false }
            ]
        },
        {
            id: 's012',
            text: 'プロダクトポートフォリオマネジメント（PPM）において、市場成長率と市場占有率が共に高い製品カテゴリはどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '経営分析手法',
            difficulty: 2,
            explanation: 'PPMにおける「花形（Star）」は、市場成長率・市場占有率ともに高く、多額の資金流入がありますが、成長維持のための投資も必要となる製品カテゴリです。',
            options: [
                { id: 's012-o1', text: 'ア. 花形 (Star)', isCorrect: true },
                { id: 's012-o2', text: 'イ. 金のなる木 (Cash Cow)', isCorrect: false },
                { id: 's012-o3', text: 'ウ. 問題児 (Problem Child)', isCorrect: false },
                { id: 's012-o4', text: 'エ. 負け犬 (Dog)', isCorrect: false }
            ]
        },
        {
            id: 's013',
            text: 'マーケティングミックスの4Pに含まれないものはどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: 'マーケティング',
            difficulty: 1,
            explanation: 'マーケティングの4Pは、Product（製品）、Price（価格）、Place（流通）、Promotion（プロモーション）です。Solution（解決）は顧客視点の4C（Customer Value, Cost, Convenience, Communication）に関連する考え方です。',
            options: [
                { id: 's013-o1', text: 'ア. 製品 (Product)', isCorrect: false },
                { id: 's013-o2', text: 'イ. 価格 (Price)', isCorrect: false },
                { id: 's013-o3', text: 'ウ. 流通 (Place)', isCorrect: false },
                { id: 's013-o4', text: 'エ. 解決 (Solution)', isCorrect: true }
            ]
        },
        {
            id: 's014',
            text: 'ポーターの競争戦略のうち、特定の顧客層や特定地域などの狭い市場セグメントに経営資源を集中する戦略はどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '競争戦略',
            difficulty: 2,
            explanation: '集中戦略は、特定のターゲット市場（ニッチ市場）に特化し、そこでコスト優位性や差別化を図る戦略です。',
            options: [
                { id: 's014-o1', text: 'ア. コストリーダーシップ戦略', isCorrect: false },
                { id: 's014-o2', text: 'イ. 差別化戦略', isCorrect: false },
                { id: 's014-o3', text: 'ウ. 集中戦略', isCorrect: true },
                { id: 's014-o4', text: 'エ. 市場浸透戦略', isCorrect: false }
            ]
        },
        {
            id: 's015',
            text: '顧客との関係性を管理し、顧客満足度と顧客ロイヤルティの向上を通じて、企業の収益を拡大することを目的とした経営手法はどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: 'CRM',
            difficulty: 2,
            explanation: 'CRM (Customer Relationship Management) は、顧客情報を一元管理し、顧客一人ひとりに合わせたアプローチを行うことで、長期的な良好な関係を築くことを目指す経営手法です。',
            options: [
                { id: 's015-o1', text: 'ア. SCM (Supply Chain Management)', isCorrect: false },
                { id: 's015-o2', text: 'イ. ERP (Enterprise Resource Planning)', isCorrect: false },
                { id: 's015-o3', text: 'ウ. CRM (Customer Relationship Management)', isCorrect: true },
                { id: 's015-o4', text: 'エ. BPR (Business Process Reengineering)', isCorrect: false }
            ]
        },
        {
            id: 's016',
            text: '調達、生産、物流、販売といった一連の業務プロセスを、企業や組織の壁を越えて統合的に管理し、全体の効率と生産性を高める経営手法はどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: 'SCM',
            difficulty: 2,
            explanation: 'SCM (Supply Chain Management) は、原材料の調達から製品が消費者に届くまでのサプライチェーン全体を最適化することで、コスト削減やリードタイム短縮を目指す手法です。',
            options: [
                { id: 's016-o1', text: 'ア. SCM', isCorrect: true },
                { id: 's016-o2', text: 'イ. CRM', isCorrect: false },
                { id: 's016-o3', text: 'ウ. MOT', isCorrect: false },
                { id: 's016-o4', text: 'エ. TQM', isCorrect: false }
            ]
        },
        {
            id: 's017',
            text: 'アンゾフの成長マトリクスにおいて、「既存製品」を「既存市場」に投入し、市場シェアの拡大を目指す戦略はどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '成長戦略',
            difficulty: 2,
            explanation: '市場浸透戦略は、既存の市場で既存の製品の売上を伸ばす戦略です。広告宣伝の強化や販売促進活動などが具体的な施策となります。',
            options: [
                { id: 's017-o1', text: 'ア. 市場浸透戦略', isCorrect: true },
                { id: 's017-o2', text: 'イ. 新製品開発戦略', isCorrect: false },
                { id: 's017-o3', text: 'ウ. 新市場開拓戦略', isCorrect: false },
                { id: 's017-o4', text: 'エ. 多角化戦略', isCorrect: false }
            ]
        },
        {
            id: 's018',
            text: '競争の激しい既存市場（レッドオーシャン）を避け、競争のない未開拓の市場（ブルーオーシャン）を創造することで、高成長を目指す戦略はどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '競争戦略',
            difficulty: 3,
            explanation: 'ブルーオーシャン戦略は、業界の常識を覆すような新しい価値を提供することで、競争相手のいない新たな市場空間を切り開くことを目指します。',
            options: [
                { id: 's018-o1', text: 'ア. ブルーオーシャン戦略', isCorrect: true },
                { id: 's018-o2', text: 'イ. レッドオーシャン戦略', isCorrect: false },
                { id: 's018-o3', text: 'ウ. ニッチ戦略', isCorrect: false },
                { id: 's018-o4', text: 'エ. ランチェスター戦略', isCorrect: false }
            ]
        },
        {
            id: 's019',
            text: '他社には真似のできない、企業独自の強みとなる中核的な能力を何と呼ぶか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '経営理論',
            difficulty: 2,
            explanation: 'コアコンピタンスは、長年の企業活動を通じて培われた、顧客に価値をもたらし、競合他社が模倣困難な、企業の中核となる強みを指します。',
            options: [
                { id: 's019-o1', text: 'ア. シナジー', isCorrect: false },
                { id: 's019-o2', text: 'イ. コアコンピタンス', isCorrect: true },
                { id: 's019-o3', text: 'ウ. ベンチマーキング', isCorrect: false },
                { id: 's019-o4', text: 'エ. ブランドエクイティ', isCorrect: false }
            ]
        },
        {
            id: 's020',
            text: '企業の成長戦略として、他の企業を買収したり合併したりすることを何と呼ぶか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '成長戦略',
            difficulty: 1,
            explanation: 'M&A (Mergers and Acquisitions) は、企業の合併や買収の総称です。新規事業への参入、事業規模の拡大、シナジー効果の創出などを目的として行われます。',
            options: [
                { id: 's020-o1', text: 'ア. アライアンス', isCorrect: false },
                { id: 's020-o2', text: 'イ. アウトソーシング', isCorrect: false },
                { id: 's020-o3', text: 'ウ. M&A', isCorrect: true },
                { id: 's020-o4', text: 'エ. OEM', isCorrect: false }
            ]
        },
        {
            id: 's021',
            text: '企業のビジョンと戦略を、「財務」「顧客」「業務プロセス」「学習と成長」の4つの視点から業績を評価・分析する経営管理手法はどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '経営管理',
            difficulty: 3,
            explanation: 'バランススコアカード（BSC）は、従来の財務指標だけでなく、非財務的な指標も含めて多角的に業績を評価し、戦略の実行を管理するためのフレームワークです。',
            options: [
                { id: 's021-o1', text: 'ア. SWOT分析', isCorrect: false },
                { id: 's021-o2', text: 'イ. バランススコアカード (BSC)', isCorrect: true },
                { id: 's021-o3', text: 'ウ. シックスシグマ', isCorrect: false },
                { id: 's021-o4', text: 'エ. PPM分析', isCorrect: false }
            ]
        },
        {
            id: 's022',
            text: '発明を保護し、その発明者に一定期間の独占的な権利を与える法律はどれか。',
            type: 'single',
            category: '法務',
            subCategory: '知的財産権',
            difficulty: 1,
            explanation: '特許法は、新規性、進歩性などの要件を満たす「発明」を保護するための法律です。特許権の存続期間は、原則として出願日から20年です。',
            options: [
                { id: 's022-o1', text: 'ア. 著作権法', isCorrect: false },
                { id: 's022-o2', text: 'イ. 特許法', isCorrect: true },
                { id: 's022-o3', text: 'ウ. 商標法', isCorrect: false },
                { id: 's022-o4', text: 'エ. 不正競争防止法', isCorrect: false }
            ]
        },
        {
            id: 's023',
            text: '商品やサービスに使用するマーク（ロゴや名称）を保護し、他人のものと区別するための権利はどれか。',
            type: 'single',
            category: '法務',
            subCategory: '知的財産権',
            difficulty: 1,
            explanation: '商標権は、自社の商品・サービスと他社のものを識別するための文字、図形、記号などを保護する権利です。更新することで半永久的に権利を維持できます。',
            options: [
                { id: 's023-o1', text: 'ア. 意匠権', isCorrect: false },
                { id: 's023-o2', text: 'イ. 実用新案権', isCorrect: false },
                { id: 's023-o3', text: 'ウ. 商標権', isCorrect: true },
                { id: 's023-o4', text: 'エ. 著作権', isCorrect: false }
            ]
        },
        {
            id: 's024',
            text: '企業の営業秘密（顧客リスト、製造ノウハウなど）を不正な手段で取得、使用、開示する行為を規制する法律はどれか。',
            type: 'single',
            category: '法務',
            subCategory: '関連法規',
            difficulty: 2,
            explanation: '不正競争防止法は、事業者間の公正な競争を確保するための法律で、営業秘密の侵害、他社商品の模倣、誤認を招く表示などを規制しています。',
            options: [
                { id: 's024-o1', text: 'ア. 不正競争防止法', isCorrect: true },
                { id: 's024-o2', text: 'イ. 個人情報保護法', isCorrect: false },
                { id: 's024-o3', text: 'ウ. 独占禁止法', isCorrect: false },
                { id: 's024-o4', text: 'エ. 不正アクセス禁止法', isCorrect: false }
            ]
        },
        {
            id: 's025',
            text: '労働者の労働条件の最低基準を定めた法律はどれか。',
            type: 'single',
            category: '法務',
            subCategory: '労働関連法規',
            difficulty: 1,
            explanation: '労働基準法は、賃金、労働時間、休日、年次有給休暇など、労働条件に関する最低基準を定めており、全ての労働者に適用されます。',
            options: [
                { id: 's025-o1', text: 'ア. 労働組合法', isCorrect: false },
                { id: 's025-o2', text: 'イ. 労働関係調整法', isCorrect: false },
                { id: 's025-o3', text: 'ウ. 労働基準法', isCorrect: true },
                { id: 's025-o4', text: 'エ. 労働者派遣法', isCorrect: false }
            ]
        },
        {
            id: 's026',
            text: 'システム開発の請負契約において、成果物の所有権は、特約がない限り、一般的にいつ注文者に移転すると解釈されるか。',
            type: 'single',
            category: '法務',
            subCategory: '契約',
            difficulty: 3,
            explanation: '請負契約における成果物の所有権の移転時期は、契約で定めるのが一般的ですが、特約がない場合は、目的物の引き渡し時、または代金完済時に移転すると解釈されることが多いです。判例では引き渡し時に移転するとされることが多いです。',
            options: [
                { id: 's026-o1', text: 'ア. 契約締結時', isCorrect: false },
                { id: 's026-o2', text: 'イ. 開発開始時', isCorrect: false },
                { id: 's026-o3', text: 'ウ. 目的物の引き渡し時', isCorrect: true },
                { id: 's026-o4', text: 'エ. 開発者の裁量', isCorrect: false }
            ]
        },
        {
            id: 's027',
            text: '個人情報保護法における「個人情報」に該当しないものはどれか。',
            type: 'single',
            category: '法務',
            subCategory: '個人情報保護',
            difficulty: 2,
            explanation: '個人情報とは、生存する個人に関する情報で、氏名、生年月日などにより特定の個人を識別できるものを指します。統計情報は、個人を特定できないように加工されているため、個人情報には該当しません。',
            options: [
                { id: 's027-o1', text: 'ア. 個人の氏名と住所', isCorrect: false },
                { id: 's027-o2', text: 'イ. 特定の個人を識別できるメールアドレス', isCorrect: false },
                { id: 's027-o3', text: 'ウ. 個人を特定できないように加工された統計情報', isCorrect: true },
                { id: 's027-o4', text: 'エ. 顔認証データ', isCorrect: false }
            ]
        },
        {
            id: 's028',
            text: '他人のIDとパスワードを無断で使用して、ネットワーク経由でコンピュータを利用する行為を禁止する法律はどれか。',
            type: 'single',
            category: '法務',
            subCategory: '関連法規',
            difficulty: 1,
            explanation: '不正アクセス禁止法は、正当なアクセス権限のない者が、他人のID・パスワードなどを用いてコンピュータに不正にログインする行為（不正アクセス行為）などを禁止しています。',
            options: [
                { id: 's028-o1', text: 'ア. サイバーセキュリティ基本法', isCorrect: false },
                { id: 's028-o2', text: 'イ. 不正アクセス禁止法', isCorrect: true },
                { id: 's028-o3', text: 'ウ. 電子署名法', isCorrect: false },
                { id: 's028-o4', text: 'エ. プロバイダ責任制限法', isCorrect: false }
            ]
        },
        {
            id: 's029',
            text: 'システム開発における契約形態のうち、仕事の完成を目的とせず、一定の事務処理行為を行うことを目的とする契約はどれか。',
            type: 'single',
            category: '法務',
            subCategory: '契約',
            difficulty: 2,
            explanation: '準委任契約は、法律行為ではない事務の処理を委託する契約です。システム開発においては、要件定義や運用・保守などで利用され、受託者は善良な管理者の注意をもって業務を遂行する義務（善管注意義務）を負います。',
            options: [
                { id: 's029-o1', text: 'ア. 請負契約', isCorrect: false },
                { id: 's029-o2', text: 'イ. 準委任契約', isCorrect: true },
                { id: 's029-o3', text: 'ウ. 売買契約', isCorrect: false },
                { id: 's029-o4', text: 'エ. 派遣契約', isCorrect: false }
            ]
        },
        {
            id: 's030',
            text: 'ソフトウェアの使用許諾契約において、一般的に利用が許可されている行為はどれか。',
            type: 'single',
            category: '法務',
            subCategory: '契約',
            difficulty: 2,
            explanation: 'ソフトウェアの使用許諾契約（ライセンス契約）では、通常、バックアップ目的での複製は許可されていますが、リバースエンジニアリング、無断での再配布、改変などは禁止されていることがほとんどです。',
            options: [
                { id: 's030-o1', text: 'ア. バックアップ目的で一部複製すること。', isCorrect: true },
                { id: 's030-o2', text: 'イ. プログラムを解析して仕様を明らかにすること（リバースエンジニアリング）。', isCorrect: false },
                { id: 's030-o3', text: 'ウ. インターネットで不特定多数に再配布すること。', isCorrect: false },
                { id: 's030-o4', text: 'エ. ソフトウェアを自由に改変して販売すること。', isCorrect: false }
            ]
        },
        {
            id: 's031',
            text: '製造物の欠陥によって生命、身体又は財産に損害が生じた場合の製造業者の責任について定めた法律はどれか。',
            type: 'single',
            category: '法務',
            subCategory: '関連法規',
            difficulty: 2,
            explanation: '製造物責任法（PL法）は、製造物の欠陥により消費者に損害が生じた場合に、製造業者が過失の有無にかかわらず損害賠償責任を負うことを定めています。',
            options: [
                { id: 's031-o1', text: 'ア. 消費者契約法', isCorrect: false },
                { id: 's031-o2', text: 'イ. 製造物責任法 (PL法)', isCorrect: true },
                { id: 's031-o3', text: 'ウ. 特定商取引法', isCorrect: false },
                { id: 's031-o4', text: 'エ. 独占禁止法', isCorrect: false }
            ]
        },
        {
            id: 's013',
            text: '企業の経営資源である「ヒト、モノ、カネ、情報」の中で、無形資産に分類されるものはどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '経営資源',
            difficulty: 1,
            explanation: 'ブランド、特許、ノウハウなどの「情報」は、物理的な形を持たない無形資産です。ヒト（人材）、モノ（設備）、カネ（資金）は有形資産や財務資産に分類されます。',
            options: [
                { id: 's013-o1', text: 'ア. 工場の建物', isCorrect: false },
                { id: 's013-o2', text: 'イ. 従業員のスキル', isCorrect: false },
                { id: 's013-o3', text: 'ウ. 製品の特許権', isCorrect: true },
                { id: 's013-o4', text: 'エ. 銀行からの借入金', isCorrect: false }
            ]
        },
        {
            id: 's014',
            text: '著作権法によって保護される対象とならないものはどれか。',
            type: 'single',
            category: '法務',
            subCategory: '知的財産権',
            difficulty: 2,
            explanation: '著作権法は「思想又は感情を創作的に表現したもの」を保護します。単なる事実やデータ、アルゴリズム（アイデア）そのものは保護の対象外です。',
            options: [
                { id: 's014-o1', text: 'ア. 小説のストーリー', isCorrect: false },
                { id: 's014-o2', text: 'イ. プログラムのソースコード', isCorrect: false },
                { id: 's014-o3', text: 'ウ. プログラムのアルゴリズム', isCorrect: true },
                { id: 's014-o4', text: 'エ. 作曲された音楽', isCorrect: false }
            ]
        },
        {
            id: 's015',
            text: '企業の競争戦略の一つである「差別化戦略」の例として、最も適切なものはどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '競争戦略',
            difficulty: 2,
            explanation: '差別化戦略は、製品やサービスの機能、品質、デザイン、ブランドイメージなどで他社と異なる独自の価値を提供し、競争優位を築く戦略です。',
            options: [
                { id: 's015-o1', text: 'ア. 徹底したコスト削減により、業界最安値で製品を提供する。', isCorrect: false },
                { id: 's015-o2', text: 'イ. 独自の技術を用いた高機能な製品を開発し、市場に投入する。', isCorrect: true },
                { id: 's015-o3', text: 'ウ. 特定の顧客層や地域に特化して、経営資源を集中させる。', isCorrect: false },
                { id: 's015-o4', text: 'エ. 競合他社と同じ品質の製品を、同じ価格帯で提供する。', isCorrect: false }
            ]
        },
        {
            id: 's016',
            text: '情報システムの調達において、複数のベンダから提案書を提出してもらい、内容を比較検討して契約先を選定する方法を何と呼ぶか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: '情報システム調達',
            difficulty: 2,
            explanation: 'RFP（Request for Proposal：提案依頼書）を提示し、複数のベンダから具体的な提案を受け、それを評価して最適なベンダを選定する方式です。',
            options: [
                { id: 's016-o1', text: 'ア. RFP (提案依頼書)', isCorrect: true },
                { id: 's016-o2', text: 'イ. RFI (情報提供依頼書)', isCorrect: false },
                { id: 's016-o3', text: 'ウ. RFQ (見積依頼書)', isCorrect: false },
                { id: 's016-o4', text: 'エ. NDA (秘密保持契約)', isCorrect: false }
            ]
        },
        {
            id: 's017',
            text: '企業の財務状況を示す財務諸表のうち、一定期間の経営成績（収益と費用）を表すものはどれか。',
            type: 'single',
            category: '企業活動',
            subCategory: '会計・財務',
            difficulty: 1,
            explanation: '損益計算書（P/L）は、一会計期間における企業の収益と費用を対比させて、利益または損失を示す財務諸表です。貸借対照表は一定時点の財政状態を示します。',
            options: [
                { id: 's017-o1', text: 'ア. 貸借対照表 (B/S)', isCorrect: false },
                { id: 's017-o2', text: 'イ. 損益計算書 (P/L)', isCorrect: true },
                { id: 's017-o3', text: 'ウ. キャッシュフロー計算書', isCorrect: false },
                { id: 's017-o4', text: 'エ. 株主資本等変動計算書', isCorrect: false }
            ]
        },
        {
            id: 's018',
            text: '個人情報保護法において、個人情報取扱事業者が個人情報を第三者に提供する場合に、原則として必要な手続きはどれか。',
            type: 'single',
            category: '法務',
            subCategory: '個人情報保護',
            difficulty: 2,
            explanation: '個人情報保護法では、個人データを第三者に提供する場合、法令に基づく場合などを除き、原則としてあらかじめ本人の同意を得なければならないと定められています。',
            options: [
                { id: 's018-o1', text: 'ア. 事後に本人へ通知すること。', isCorrect: false },
                { id: 's018-o2', text: 'イ. 提供先の企業の同意を得ること。', isCorrect: false },
                { id: 's018-o3', text: 'ウ. あらかじめ本人の同意を得ること。', isCorrect: true },
                { id: 's018-o4', text: 'エ. 国の機関に届け出ること。', isCorrect: false }
            ]
        },
        {
            id: 's019',
            text: 'TOC (Theory of Constraints：制約条件の理論) の考え方として、最も適切なものはどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '生産管理',
            difficulty: 3,
            explanation: 'TOCは、プロセス全体の成果は、そのプロセスに含まれる最も弱い部分（ボトルネック）によって決定されるという考え方に基づき、ボトルネックを特定し、集中的に改善することで全体のパフォーマンスを向上させる手法です。',
            options: [
                { id: 's019-o1', text: 'ア. 全ての工程を均等に改善することで、全体の生産性を向上させる。', isCorrect: false },
                { id: 's019-o2', text: 'イ. プロセス全体の能力を決定するボトルネック工程に集中して改善を行う。', isCorrect: true },
                { id: 's019-o3', text: 'ウ. 従業員の満足度を高めることが、生産性向上に最も効果的である。', isCorrect: false },
                { id: 's019-o4', text: 'エ. 最新の設備を導入することが、常に最良の改善策である。', isCorrect: false }
            ]
        },
        {
            id: 's020',
            text: 'IoTの活用事例として、最も関連性の低いものはどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: 'IoT活用',
            difficulty: 1,
            explanation: 'IoTは「モノのインターネット」であり、様々なモノにセンサーや通信機能を搭載し、データをやり取りする仕組みです。SNSでの友人とのコミュニケーションは、主に人と人との情報交換であり、モノが介在するIoTの典型的な事例とは言えません。',
            options: [
                { id: 's020-o1', text: 'ア. スマートフォンで外出先から自宅のエアコンを操作する。', isCorrect: false },
                { id: 's020-o2', text: 'イ. 工場の機械にセンサーを取り付け、稼働状況を遠隔監視する。', isCorrect: false },
                { id: 's020-o3', text: 'ウ. SNSで友人とメッセージのやり取りや写真の共有を行う。', isCorrect: true },
                { id: 's020-o4', text: 'エ. 農場の土壌にセンサーを埋め込み、水やりのタイミングを自動で判断する。', isCorrect: false }
            ]
        },
        {
            id: 's021',
            text: '労働者派遣契約に関する記述として、最も適切なものはどれか。',
            type: 'single',
            category: '法務',
            subCategory: '労働関連法規',
            difficulty: 2,
            explanation: '労働者派遣では、派遣労働者は派遣元の会社と雇用契約を結び、派遣先の会社から業務の指揮命令を受けます。給与の支払いや社会保険の加入手続きは雇用主である派遣元が行います。',
            options: [
                { id: 's021-o1', text: 'ア. 派遣労働者は、派遣先の会社と直接雇用契約を結ぶ。', isCorrect: false },
                { id: 's021-o2', text: 'イ. 派遣労働者への業務上の指揮命令は、派遣元の会社が行う。', isCorrect: false },
                { id: 's021-o3', text: 'ウ. 派遣労働者の給与は、派遣先の会社が直接支払う。', isCorrect: false },
                { id: 's021-o4', text: 'エ. 派遣労働者は、派遣元の会社と雇用関係にあり、派遣先の指揮命令を受けて働く。', isCorrect: true }
            ]
        },
        {
            id: 's022',
            text: 'AIをビジネスに活用する際の倫理的な課題として、考慮する必要性が最も低いものはどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: 'AI活用',
            difficulty: 2,
            explanation: 'AIのアルゴリズムの計算速度そのものは、技術的な性能指標であり、直接的な倫理的課題とは言えません。一方、AIの判断の公平性、透明性、プライバシーの侵害などは重要な倫理的課題です。',
            options: [
                { id: 's022-o1', text: 'ア. AIの判断結果にバイアスが含まれていないか。', isCorrect: false },
                { id: 's022-o2', text: 'イ. AIがどのように判断を下したのか、人間が説明できるか。', isCorrect: false },
                { id: 's022-o3', text: 'ウ. AIの学習データに、個人のプライバシーを侵害する情報が含まれていないか。', isCorrect: false },
                { id: 's022-o4', text: 'エ. AIのアルゴリズムの計算速度が十分に高速か。', isCorrect: true }
            ]
        },
        {
            id: 's023',
            text: 'BtoC (Business to Consumer) に該当する取引はどれか。',
            type: 'single',
            category: '企業活動',
            subCategory: 'e-ビジネス',
            difficulty: 1,
            explanation: 'BtoCは、企業が一般消費者を対象に行うビジネスモデルです。オンラインショッピングサイトでの商品購入は、企業から個人への販売であり、典型的なBtoCの例です。',
            options: [
                { id: 's023-o1', text: 'ア. 企業が他の企業から部品を調達する。', isCorrect: false },
                { id: 's023-o2', text: 'イ. 個人がオンラインショッピングサイトで商品を購入する。', isCorrect: true },
                { id: 's023-o3', text: 'ウ. 個人がインターネットオークションで私物を販売する。', isCorrect: false },
                { id: 's023-o4', text: 'エ. 官公庁が民間企業からシステムを調達する。', isCorrect: false }
            ]
        },
        {
            id: 's024',
            text: '技術の進歩によって、既存の製品やサービスが価値を失い、市場構造が破壊的に変化する現象を何と呼ぶか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '技術戦略',
            difficulty: 2,
            explanation: 'イノベーションのジレンマは、巨大企業が既存技術の改良に注力するあまり、新興企業がもたらす破壊的な技術革新に対応できず、市場での優位性を失うという現象を指します。',
            options: [
                { id: 's024-o1', text: 'ア. プロダクトライフサイクル', isCorrect: false },
                { id: 's024-o2', text: 'イ. イノベーションのジレンマ', isCorrect: true },
                { id: 's024-o3', text: 'ウ. コモディティ化', isCorrect: false },
                { id: 's024-o4', text: 'エ. デファクトスタンダード', isCorrect: false }
            ]
        },
        {
            id: 's025',
            text: '企業が社会的責任を果たすための活動を指す用語はどれか。',
            type: 'single',
            category: '企業活動',
            subCategory: '企業の社会的責任',
            difficulty: 1,
            explanation: 'CSR (Corporate Social Responsibility) は、企業が利益を追求するだけでなく、環境保護、地域社会への貢献、人権擁護など、社会の一員として果たすべき責任を指します。',
            options: [
                { id: 's025-o1', text: 'ア. BPR (Business Process Reengineering)', isCorrect: false },
                { id: 's025-o2', text: 'イ. CRM (Customer Relationship Management)', isCorrect: false },
                { id: 's025-o3', text: 'ウ. CSR (Corporate Social Responsibility)', isCorrect: true },
                { id: 's025-o4', text: 'エ. SCM (Supply Chain Management)', isCorrect: false }
            ]
        },
        {
            id: 's026',
            text: '特許権の存続期間は、原則として出願日から何年か。',
            type: 'single',
            category: '法務',
            subCategory: '知的財産権',
            difficulty: 2,
            explanation: '日本の特許法において、特許権の存続期間は、原則として特許出願の日から20年をもって終了します。',
            options: [
                { id: 's026-o1', text: 'ア. 10年', isCorrect: false },
                { id: 's026-o2', text: 'イ. 20年', isCorrect: true },
                { id: 's026-o3', text: 'ウ. 30年', isCorrect: false },
                { id: 's026-o4', text: 'エ. 著作者の死後70年', isCorrect: false }
            ]
        },
        {
            id: 's027',
            text: '情報システム全体の最適化を目指し、経営戦略に基づいて全体像を設計する手法はどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: '全体最適化計画',
            difficulty: 2,
            explanation: 'エンタープライズアーキテクチャ（EA）は、組織全体の業務とシステムを、方針、業務、データ、技術の4つの体系で分析し、将来の理想像に向けて全体最適化を図るための手法です。',
            options: [
                { id: 's027-o1', text: 'ア. エンタープライズアーキテクチャ (EA)', isCorrect: true },
                { id: 's027-o2', text: 'イ. バリューチェーン分析', isCorrect: false },
                { id: 's027-o3', text: 'ウ. バランストスコアカード (BSC)', isCorrect: false },
                { id: 's027-o4', text: 'エ. シックスシグマ', isCorrect: false }
            ]
        },
        {
            id: 's028',
            text: '製品やサービスの提供プロセスにおいて、付加価値を生まない活動を排除し、業務効率を向上させる考え方はどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '生産管理',
            difficulty: 2,
            explanation: 'リーン生産方式は、トヨタ生産方式を源流とし、徹底的な無駄の排除（Muda）によって生産効率を高める考え方です。ジャストインタイムやかんばん方式などが含まれます。',
            options: [
                { id: 's028-o1', text: 'ア. リーン生産方式', isCorrect: true },
                { id: 's028-o2', text: 'イ. シックスシグマ', isCorrect: false },
                { id: 's028-o3', text: 'ウ. TOC (制約条件の理論)', isCorrect: false },
                { id: 's028-o4', text: 'エ. BPR (業務プロセスの再設計)', isCorrect: false }
            ]
        },
        {
            id: 's029',
            text: '不正競争防止法で保護される「営業秘密」の3つの要件に含まれないものはどれか。',
            type: 'single',
            category: '法務',
            subCategory: '関連法規',
            difficulty: 3,
            explanation: '営業秘密として法的に保護されるためには、「秘密管理性」「有用性」「非公知性」の3つの要件を満たす必要があります。「新規性」は特許の要件であり、営業秘密の要件ではありません。',
            options: [
                { id: 's029-o1', text: 'ア. 秘密として管理されていること（秘密管理性）', isCorrect: false },
                { id: 's029-o2', text: 'イ. 事業活動に有用な情報であること（有用性）', isCorrect: false },
                { id: 's029-o3', text: 'ウ. 公然と知られていないこと（非公知性）', isCorrect: false },
                { id: 's029-o4', text: 'エ. 全く新しい情報であること（新規性）', isCorrect: true }
            ]
        },
        {
            id: 's030',
            text: '情報システムの企画・開発・保守・運用といった一連のライフサイクルを管理する考え方はどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: '情報システムライフサイクル',
            difficulty: 1,
            explanation: 'SLCP (Software Life Cycle Process) は、ソフトウェアの企画から開発、導入、運用、保守、そして廃棄に至るまでの一連のプロセスを定義し、管理するための枠組みです。',
            options: [
                { id: 's030-o1', text: 'ア. SLCP', isCorrect: true },
                { id: 's030-o2', text: 'イ. SLA', isCorrect: false },
                { id: 's030-o3', text: 'ウ. BCP', isCorrect: false },
                { id: 's030-o4', text: 'エ. RFP', isCorrect: false }
            ]
        },
        {
            id: 's031',
            text: '製造物の欠陥によって消費者の生命や身体、財産に損害が生じた場合に、製造業者が負う損害賠償責任について定めた法律はどれか。',
            type: 'single',
            category: '法務',
            subCategory: '関連法規',
            difficulty: 2,
            explanation: '製造物責任法（PL法）は、製造物の欠陥により消費者に損害が生じた場合に、製造業者が過失の有無にかかわらず損害賠償責任を負うことを定めています。',
            options: [
                { id: 's031-o1', text: 'ア. 消費者契約法', isCorrect: false },
                { id: 's031-o2', text: 'イ. 製造物責任法 (PL法)', isCorrect: true },
                { id: 's031-o3', text: 'ウ. 特定商取引法', isCorrect: false },
                { id: 's031-o4', text: 'エ. 独占禁止法', isCorrect: false }
            ]
        },
        {
            id: 's032',
            text: 'ビッグデータの3つのVと呼ばれる特徴に含まれないものはどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: 'データ活用',
            difficulty: 2,
            explanation: 'ビッグデータは一般的に、Volume（量）、Velocity（速度）、Variety（多様性）の3つのVで特徴づけられます。Value（価値）は、ビッグデータを活用することで生まれるものですが、3Vには含まれません。',
            options: [
                { id: 's032-o1', text: 'ア. Volume (量)', isCorrect: false },
                { id: 's032-o2', text: 'イ. Velocity (速度)', isCorrect: false },
                { id: 's032-o3', text: 'ウ. Variety (多様性)', isCorrect: false },
                { id: 's032-o4', text: 'エ. Value (価値)', isCorrect: true }
            ]
        },
        {
            id: 's033',
            text: 'CIO (Chief Information Officer) の役割として、最も適切なものはどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: '情報システム部門の役割',
            difficulty: 1,
            explanation: 'CIOは、経営戦略の視点から、企業全体の情報システムを統括し、情報化戦略を立案・実行する最高情報責任者です。',
            options: [
                { id: 's033-o1', text: 'ア. 企業の財務戦略を統括する。', isCorrect: false },
                { id: 's033-o2', text: 'イ. 企業の経営戦略に基づいて情報化戦略を統括する。', isCorrect: true },
                { id: 's033-o3', text: 'ウ. 企業の法務全般を担当する。', isCorrect: false },
                { id: 's033-o4', text: 'エ. 個別のシステムのプログラミングを行う。', isCorrect: false }
            ]
        },
        {
            id: 's034',
            text: '企業のコアコンピタンスに関する記述として、最も適切なものはどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '経営戦略論',
            difficulty: 2,
            explanation: 'コアコンピタンスとは、長年の企業活動で培われた、他社が容易に模倣できない、企業独自の強みとなる中核的な能力のことです。',
            options: [
                { id: 's034-o1', text: 'ア. 企業の株価。', isCorrect: false },
                { id: 's034-o2', text: 'イ. 企業の所有する不動産。', isCorrect: false },
                { id: 's034-o3', text: 'ウ. 他社が容易に模倣できない、企業独自の強み。', isCorrect: true },
                { id: 's034-o4', text: 'エ. 企業の短期的な利益。', isCorrect: false }
            ]
        },
        {
            id: 's035',
            text: '電子契約において、契約が本人によって行われ、改ざんされていないことを証明するために利用される技術はどれか。',
            type: 'single',
            category: '法務',
            subCategory: '電子契約',
            difficulty: 2,
            explanation: '電子署名は、電子文書の作成者を証明し、その文書が改ざんされていないことを保証する技術です。公開鍵暗号方式が利用されています。',
            options: [
                { id: 's035-o1', text: 'ア. タイムスタンプ', isCorrect: false },
                { id: 's035-o2', text: 'イ. 電子署名', isCorrect: true },
                { id: 's035-o3', text: 'ウ. ウォーターマーク', isCorrect: false },
                { id: 's035-o4', text: 'エ. アクセス制御', isCorrect: false }
            ]
        },
        {
            id: 's036',
            text: 'BYOD (Bring Your Own Device) の説明として、最も適切なものはどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: '情報システム活用',
            difficulty: 1,
            explanation: 'BYODは、従業員が個人で所有するスマートフォンやノートPCなどのデバイスを、業務に利用することを許可する仕組みです。利便性が向上する一方、セキュリティリスクの管理が課題となります。',
            options: [
                { id: 's036-o1', text: 'ア. 企業が従業員に最新のデバイスを貸与すること。', isCorrect: false },
                { id: 's036-o2', text: 'イ. 従業員が私物のデバイスを業務に利用すること。', isCorrect: true },
                { id: 's036-o3', text: 'ウ. 業務で利用するデバイスを社外に持ち出すことを禁止すること。', isCorrect: false },
                { id: 's036-o4', text: 'エ. 全ての業務をクラウド上の仮想デスクトップで行うこと。', isCorrect: false }
            ]
        },
        {
            id: 's037',
            text: 'マーケティングミックスの4Pに含まれないものはどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: 'マーケティング',
            difficulty: 2,
            explanation: 'マーケティングミックスの4Pは、Product（製品）、Price（価格）、Place（流通）、Promotion（販売促進）です。People（人）は、サービスマーケティングの7Pに含まれる要素です。',
            options: [
                { id: 's037-o1', text: 'ア. Product (製品)', isCorrect: false },
                { id: 's037-o2', text: 'イ. Price (価格)', isCorrect: false },
                { id: 's037-o3', text: 'ウ. Place (流通)', isCorrect: false },
                { id: 's037-o4', text: 'エ. People (人)', isCorrect: true }
            ]
        },
        {
            id: 's038',
            text: 'CRM (Customer Relationship Management) の目的として、最も適切なものはどれか。',
            type: 'single',
            category: '企業活動',
            subCategory: 'マーケティング',
            difficulty: 1,
            explanation: 'CRMは、顧客との関係を管理し、顧客満足度とロイヤリティを高めることで、長期的な収益の最大化を目指す経営手法です。',
            options: [
                { id: 's038-o1', text: 'ア. 顧客情報を一元管理し、顧客との良好な関係を築くこと。', isCorrect: true },
                { id: 's038-o2', text: 'イ. 製品の生産から販売までのプロセスを効率化すること。', isCorrect: false },
                { id: 's038-o3', text: 'ウ. 企業の財務状況を分析すること。', isCorrect: false },
                { id: 's038-o4', text: 'エ. 従業員のスキルアップを図ること。', isCorrect: false }
            ]
        },
        {
            id: 's039',
            text: 'SOA (Service-Oriented Architecture) の説明として、最も適切なものはどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: 'アーキテクチャ',
            difficulty: 3,
            explanation: 'SOAは、ビジネスプロセスの構成単位に合わせて構築された、独立性の高い「サービス」を組み合わせることで、システム全体を構築する設計思想です。ビジネスの変化に柔軟に対応しやすくなります。',
            options: [
                { id: 's039-o1', text: 'ア. 全ての機能を一つの巨大なプログラムとして構築する設計思想。', isCorrect: false },
                { id: 's039-o2', text: 'イ. ネットワーク経由で利用可能な「サービス」を組み合わせてシステムを構築する設計思想。', isCorrect: true },
                { id: 's039-o3', text: 'ウ. データを中心に据えてシステムを設計する思想。', isCorrect: false },
                { id: 's039-o4', text: 'エ. ユーザインタフェースの設計を最優先する思想。', isCorrect: false }
            ]
        },
        {
            id: 's040',
            text: '特定電子メール法（特定電子メールの送信の適正化等に関する法律）で規制されている行為はどれか。',
            type: 'single',
            category: '法務',
            subCategory: '関連法規',
            difficulty: 2,
            explanation: '特定電子メール法は、迷惑メールを規制するための法律です。原則として、受信者の同意を得ずに広告・宣伝メールを送信すること（オプトイン規制違反）を禁止しています。',
            options: [
                { id: 's040-o1', text: 'ア. 受信者の同意なく広告・宣伝メールを送信すること。', isCorrect: true },
                { id: 's040-o2', text: 'イ. 業務上の連絡事項を電子メールで送信すること。', isCorrect: false },
                { id: 's040-o3', text: 'ウ. メールマガジンを購読者に送信すること。', isCorrect: false },
                { id: 's040-o4', text: 'エ. 暗号化されていない電子メールを送信すること。', isCorrect: false }
            ]
        },
        {
            id: 's041',
            text: 'PPM (Product Portfolio Management) 分析において、市場成長率は低いが、市場占有率が高い製品や事業が分類されるカテゴリはどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '経営分析手法',
            difficulty: 2,
            explanation: '「金のなる木」は、市場成長率が低く安定している市場で、高い占有率を確保している製品・事業です。大きな投資を必要とせず、安定したキャッシュを生み出すことが期待されます。',
            options: [
                { id: 's041-o1', text: 'ア. 花形 (Star)', isCorrect: false },
                { id: 's041-o2', text: 'イ. 金のなる木 (Cash Cow)', isCorrect: true },
                { id: 's041-o3', text: 'ウ. 問題児 (Problem Child)', isCorrect: false },
                { id: 's041-o4', text: 'エ. 負け犬 (Dog)', isCorrect: false }
            ]
        },
        {
            id: 's042',
            text: 'SaaS (Software as a Service) の特徴として、最も適切なものはどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: 'クラウドコンピューティング',
            difficulty: 1,
            explanation: 'SaaSは、インターネット経由でソフトウェアの機能を提供するサービスです。利用者はソフトウェアを自身のコンピュータにインストールする必要がなく、Webブラウザなどから利用できます。',
            options: [
                { id: 's042-o1', text: 'ア. ソフトウェアを買い切りで購入し、自身のPCにインストールして利用する。', isCorrect: false },
                { id: 's042-o2', text: 'イ. インターネット経由で、必要なソフトウェアの機能を必要な期間だけ利用する。', isCorrect: true },
                { id: 's042-o3', text: 'ウ. OSやハードウェアなどのプラットフォームを、インターネット経由で利用する。', isCorrect: false },
                { id: 's042-o4', text: 'エ. サーバやストレージなどのインフラを、インターネット経由で利用する。', isCorrect: false }
            ]
        },
        {
            id: 's043',
            text: 'ロングテール現象の説明として、最も適切なものはどれか。',
            type: 'single',
            category: '企業活動',
            subCategory: 'e-ビジネス',
            difficulty: 2,
            explanation: 'ロングテール現象は、インターネット販売などにおいて、販売機会の少ないニッチな商品の売上合計が、売れ筋商品の売上合計を上回る現象を指します。',
            options: [
                { id: 's043-o1', text: 'ア. 全体の売上の大部分は、ごく一部の人気商品によって生み出される。', isCorrect: false },
                { id: 's043-o2', text: 'イ. 販売機会の少ないニッチな商品の売上合計が、人気商品の売上を上回る。', isCorrect: true },
                { id: 's043-o3', text: 'ウ. 商品の価格を下げると、需要が爆発的に増加する。', isCorrect: false },
                { id: 's043-o4', text: 'エ. 口コミによって、商品の人気が急速に広まる。', isCorrect: false }
            ]
        },
        {
            id: 's044',
            text: '企業の基幹業務システムを統合し、経営資源を効率的に活用するためのシステムはどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '経営情報システム',
            difficulty: 1,
            explanation: 'ERP (Enterprise Resource Planning) は、企業の持つヒト・モノ・カネ・情報といった経営資源を統合的に管理し、経営の効率化を図るためのシステムです。',
            options: [
                { id: 's044-o1', text: 'ア. ERP (統合基幹業務システム)', isCorrect: true },
                { id: 's044-o2', text: 'イ. SCM (供給連鎖管理システム)', isCorrect: false },
                { id: 's044-o3', text: 'ウ. CRM (顧客関係管理システム)', isCorrect: false },
                { id: 's044-o4', text: 'エ. BI (ビジネスインテリジェンス) ツール', isCorrect: false }
            ]
        },
        {
            id: 's045',
            text: '営業秘密や個人情報などを不正に取得することを目的として、企業の内部関係者に働きかけて情報を盗み出す攻撃手法を何と呼ぶか。',
            type: 'single',
            category: '法務',
            subCategory: 'セキュリティ関連法規',
            difficulty: 2,
            explanation: 'ソーシャルエンジニアリングは、技術的な手段ではなく、人間の心理的な隙や油断につけ込んで、パスワードなどの秘密情報を不正に取得する手法の総称です。',
            options: [
                { id: 's045-o1', text: 'ア. DoS攻撃', isCorrect: false },
                { id: 's045-o2', text: 'イ. SQLインジェクション', isCorrect: false },
                { id: 's045-o3', text: 'ウ. ソーシャルエンジニアリング', isCorrect: true },
                { id: 's045-o4', text: 'エ. ブルートフォース攻撃', isCorrect: false }
            ]
        },
        {
            id: 's046',
            text: '情報システムの開発・運用・保守などを、外部の専門的な企業に委託することを何と呼ぶか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: 'アウトソーシング',
            difficulty: 1,
            explanation: 'アウトソーシングは、自社の業務の一部または全部を外部の企業に委託することです。IT分野では、システムの運用・保守などを委託するケースが多く見られます。',
            options: [
                { id: 's046-o1', text: 'ア. インソーシング', isCorrect: false },
                { id: 's046-o2', text: 'イ. アウトソーシング', isCorrect: true },
                { id: 's046-o3', text: 'ウ. オフショアリング', isCorrect: false },
                { id: 's046-o4', text: 'エ. M&A', isCorrect: false }
            ]
        },
        {
            id: 's047',
            text: 'FinTech (フィンテック) の事例として、最も適切なものはどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '新技術動向',
            difficulty: 1,
            explanation: 'FinTechは、金融（Finance）と技術（Technology）を組み合わせた造語で、IT技術を活用した革新的な金融サービスを指します。スマートフォン決済サービスは、その代表的な例です。',
            options: [
                { id: 's047-o1', text: 'ア. AIを用いた自動運転技術', isCorrect: false },
                { id: 's047-o2', text: 'イ. スマートフォンを用いた決済サービス', isCorrect: true },
                { id: 's047-o3', text: 'ウ. ドローンを用いた荷物の配送サービス', isCorrect: false },
                { id: 's047-o4', text: 'エ. VR技術を用いた仮想現実ゲーム', isCorrect: false }
            ]
        },
        {
            id: 's048',
            text: '企業が保有する顧客情報や販売履歴などのデータを分析し、経営戦略の意思決定に役立てるシステムやツール群を何と呼ぶか。',
            type: 'single',
            category: '企業活動',
            subCategory: 'データ活用',
            difficulty: 2,
            explanation: 'BI (Business Intelligence) は、企業内外のデータを収集・蓄積・分析・報告することで、経営上の意思決定に役立つ知見を導き出す手法や技術のことです。',
            options: [
                { id: 's048-o1', text: 'ア. BI (ビジネスインテリジェンス)', isCorrect: true },
                { id: 's048-o2', text: 'イ. ERP (統合基幹業務システム)', isCorrect: false },
                { id: 's048-o3', text: 'ウ. SFA (営業支援システム)', isCorrect: false },
                { id: 's048-o4', text: 'エ. DWH (データウェアハウス)', isCorrect: false }
            ]
        },
        {
            id: 's049',
            text: 'Webサイトのコンテンツやデザインなどを複数パターン用意し、どちらがより高い成果を出すかを比較検証する手法はどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: 'Webマーケティング',
            difficulty: 2,
            explanation: 'ABテストは、Webページの一部分（ボタンの色や文言など）を変更した2つのパターンを用意し、どちらがより高いコンバージョン率を達成できるかを実際にユーザに利用させて比較検証する手法です。',
            options: [
                { id: 's049-o1', text: 'ア. ストレステスト', isCorrect: false },
                { id: 's049-o2', text: 'イ. ABテスト', isCorrect: true },
                { id: 's049-o3', text: 'ウ. ユニットテスト', isCorrect: false },
                { id: 's049-o4', text: 'エ. SEO', isCorrect: false }
            ]
        },
        {
            id: 's050',
            text: '意匠法で保護される対象はどれか。',
            type: 'single',
            category: '法務',
            subCategory: '知的財産権',
            difficulty: 2,
            explanation: '意匠法は、工業製品などのデザイン（形状、模様、色彩など）を保護する法律です。物品の美的外観が保護対象となります。',
            options: [
                { id: 's050-o1', text: 'ア. 発明のアイデア', isCorrect: false },
                { id: 's050-o2', text: 'イ. 小説の文章', isCorrect: false },
                { id: 's050-o3', text: 'ウ. 自動車のボディのデザイン', isCorrect: true },
                { id: 's050-o4', text: 'エ. 会社のロゴマーク', isCorrect: false }
            ]
        },
        {
            id: 's051',
            text: '複数の企業が連携し、それぞれの強みを活かして事業を行う経営形態を何と呼ぶか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '経営戦略論',
            difficulty: 2,
            explanation: 'アライアンス（戦略的提携）は、複数の企業が互いの経営資源（技術、販売網、ブランドなど）を出し合い、協力して事業を行うことです。合併や買収とは異なり、各企業は独立性を保ちます。',
            options: [
                { id: 's051-o1', text: 'ア. M&A (合併・買収)', isCorrect: false },
                { id: 's051-o2', text: 'イ. アライアンス', isCorrect: true },
                { id: 's051-o3', text: 'ウ. アウトソーシング', isCorrect: false },
                { id: 's051-o4', text: 'エ. フランチャイズ', isCorrect: false }
            ]
        },
        {
            id: 's052',
            text: '情報システムのコストのうち、システムの稼働後に発生する運用・保守費用のことを何と呼ぶか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: 'コスト管理',
            difficulty: 1,
            explanation: 'ランニングコストは、システムの導入後、継続的に発生する費用のことです。運用人件費、保守料、通信費、消耗品費などが含まれます。初期導入費用はイニシャルコストと呼ばれます。',
            options: [
                { id: 's052-o1', text: 'ア. イニシャルコスト', isCorrect: false },
                { id: 's052-o2', text: 'イ. ランニングコスト', isCorrect: true },
                { id: 's052-o3', text: 'ウ. TCO (総所有コスト)', isCorrect: false },
                { id: 's052-o4', text: 'エ. 機会費用', isCorrect: false }
            ]
        },
        {
            id: 's053',
            text: 'ビジネスモデルキャンバスの構成要素で、「顧客との関係性」を表すものはどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: 'ビジネスモデル',
            difficulty: 2,
            explanation: 'Customer Relationships（顧客との関係性）は、企業が顧客とどのような関係を築き、維持していくかを定義するビジネスモデルキャンバスの構成要素です。',
            options: [
                { id: 's053-o1', text: 'ア. Value Propositions', isCorrect: false },
                { id: 's053-o2', text: 'イ. Customer Segments', isCorrect: false },
                { id: 's053-o3', text: 'ウ. Customer Relationships', isCorrect: true },
                { id: 's053-o4', text: 'エ. Revenue Streams', isCorrect: false }
            ]
        },
        {
            id: 's054',
            text: 'システム開発手法のうち、アジャイル開発の特徴として最も適切なものはどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: '開発手法',
            difficulty: 2,
            explanation: 'アジャイル開発は、短期間の開発サイクルを繰り返し、要件変更に柔軟に対応する開発手法です。',
            options: [
                { id: 's054-o1', text: 'ア. 最初に全要件を詳細に定義する', isCorrect: false },
                { id: 's054-o2', text: 'イ. 短期間のサイクルで開発と評価を繰り返す', isCorrect: true },
                { id: 's054-o3', text: 'ウ. 開発工程を厳密に分離して進める', isCorrect: false },
                { id: 's054-o4', text: 'エ. すべての工程を文書で管理する', isCorrect: false }
            ]
        },
        {
            id: 's055',
            text: 'ERPパッケージを導入するメリットとして適切なものはどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: 'パッケージ選定',
            difficulty: 2,
            explanation: 'ERPパッケージは、統合された業務システムであり、部門間のデータ連携が自動化されることで業務効率が向上します。',
            options: [
                { id: 's055-o1', text: 'ア. 初期導入コストが安い', isCorrect: false },
                { id: 's055-o2', text: 'イ. 完全に自社専用にカスタマイズできる', isCorrect: false },
                { id: 's055-o3', text: 'ウ. 部門間のデータ連携が自動化され業務効率が向上する', isCorrect: true },
                { id: 's055-o4', text: 'エ. 小規模企業に最適である', isCorrect: false }
            ]
        },
        {
            id: 's056',
            text: '情報システムの投資評価手法であるROIの説明として適切なものはどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: '投資評価',
            difficulty: 2,
            explanation: 'ROI（Return on Investment）は、投資に対する収益率を示す指標で、（投資収益－投資額）÷投資額×100で計算されます。',
            options: [
                { id: 's056-o1', text: 'ア. 投資回収期間を示す指標', isCorrect: false },
                { id: 's056-o2', text: 'イ. 投資に対する収益率を示す指標', isCorrect: true },
                { id: 's056-o3', text: 'ウ. 現在価値を考慮した投資効果', isCorrect: false },
                { id: 's056-o4', text: 'エ. リスクを考慮した投資評価', isCorrect: false }
            ]
        },
        {
            id: 's057',
            text: '個人情報保護法で定められている「個人情報」に該当するものはどれか。',
            type: 'single',
            category: '経営戦略',
            subCategory: '法務',
            difficulty: 1,
            explanation: '個人情報保護法では、生存する個人に関する情報で、特定の個人を識別できるものを個人情報と定義しています。',
            options: [
                { id: 's057-o1', text: 'ア. 法人の名称と所在地', isCorrect: false },
                { id: 's057-o2', text: 'イ. 個人の氏名と生年月日', isCorrect: true },
                { id: 's057-o3', text: 'ウ. 公開されている企業情報', isCorrect: false },
                { id: 's057-o4', text: 'エ. 匿名化された統計データ', isCorrect: false }
            ]
        },
        {
            id: 's058',
            text: 'クラウドサービスの形態のうち、IaaSの説明として適切なものはどれか。',
            type: 'single',
            category: 'システム戦略',
            subCategory: 'クラウドコンピューティング',
            difficulty: 2,
            explanation: 'IaaS（Infrastructure as a Service）は、サーバー、ストレージなどのインフラ環境をインターネット経由で提供するサービスです。',
            options: [
                { id: 's058-o1', text: 'ア. アプリケーションを提供するサービス', isCorrect: false },
                { id: 's058-o2', text: 'イ. プラットフォームを提供するサービス', isCorrect: false },
                { id: 's058-o3', text: 'ウ. インフラ環境を提供するサービス', isCorrect: true },
                { id: 's058-o4', text: 'エ. デベロッパー向け開発環境', isCorrect: false }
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
    
    // 指定されたカテゴリの問題を取得
    let questions = [...examData[category]];
    
    // 要求された問題数より少ない場合、他のカテゴリから補充
    if (questions.length < count) {
        console.log(`${category}カテゴリには${questions.length}問しかありません。他のカテゴリから補充します。`);
        
        // 他のすべてのカテゴリから問題を収集
        let otherQuestions = [];
        for (const [catName, catQuestions] of Object.entries(examData)) {
            if (catName !== category) {
                otherQuestions = otherQuestions.concat(catQuestions);
            }
        }
        
        // 他のカテゴリの問題をシャッフルして、足りない分を補充
        otherQuestions.sort(() => 0.5 - Math.random());
        const needed = count - questions.length;
        questions = questions.concat(otherQuestions.slice(0, needed));
    }
    
    // 最終的に要求された数だけシャッフルして返す
    questions.sort(() => 0.5 - Math.random());
    return questions.slice(0, count);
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
