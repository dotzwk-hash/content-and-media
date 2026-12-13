import type { SlideData } from '../../types';

export const SLIDES_CH1_TO_3: SlideData[] = [
  // ==================== 第1章：企画・広報の基本構造 ====================
  {
    id: 's1-1',
    chapterId: 1,
    order: 1,
    title: '企画と広報の境界線',
    keyMessage: '企画は「体験の設計」、広報は「期待の翻訳」。重なる中心にサムネイルとタイトルがある。',
    diagramType: 'venn',
    diagramPayload: {
      kind: 'venn',
      variant: 'standard',
      leftTitle: '企画の領域（体験設計）',
      leftItems: [
        'ルール・制約・勝利条件の設計',
        '盛り上がる山場（ドラマ）の仕込み',
        '視聴者が参加できる余白の設計',
      ],
      rightTitle: '広報の領域（期待翻訳）',
      rightItems: [
        'ターゲットの悩み・欲求への接続',
        '140字告知・投稿タイミング設計',
        'プラットフォーム別の導線最適化',
      ],
      overlapTitle: '交差点（企画×広報）',
      overlapItems: [
        '30文字タイトルの一言コンセプト',
        '一瞬で状況が伝わるサムネ構図',
        '冒頭5秒で期待と中身を一致させるフック',
      ],
      caption: '企画と広報は別工程ではなく、中央の「入口設計」で強く結びついている',
    },
    bulletPoints: [
      '中身がどれほど緻密でも、入口（期待の翻訳）が伝わらなければ誰にも再生されない',
      '逆に広報だけを盛って中身が伴わないと、離脱率が悪化し信頼を失う',
      '「一目でルールと面白さが分かる状態」を企画段階から同時に設計する',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'question',
        message: '企画って「中身を考える人」、広報って「完成後にSNSで宣伝する人」というイメージでした。',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '実は真ん中のベン図が重なる場所——つまり「タイトルやサムネでどう魅力を言語化するか」が一番大事なんだ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '良い企画は、タイトルを聞いた瞬間に視聴者の頭の中で映像が再生される。企画と広報は最初から一体で考えるのが鉄則だよ。',
      },
    ],
  },
  {
    id: 's1-2',
    chapterId: 1,
    order: 2,
    title: 'なぜ「センス」ではなく「構造」なのか',
    keyMessage: 'ヒットは閃きの産物ではなく、「既存要素の再配置＋ルール設計＋検証」の再現可能な構造。',
    diagramType: 'table',
    diagramPayload: {
      kind: 'table',
      variant: 'standard',
      headers: ['観点', 'センス依存型（属人的）', '構造設計型（再現可能）'],
      rows: [
        {
          label: '企画の出し方',
          cells: ['白紙から天才的な閃きを待つ', '既存ジャンル×制約の掛け算で量産する'],
          highlight: 'peridot',
        },
        {
          label: '失敗した時',
          cells: ['「自分には才能がない」と落ち込む', '「入口（広報）」と「中身（企画）」を切り分けて修正'],
          highlight: 'ultramarine',
        },
        {
          label: 'チーム共有',
          cells: ['本人の感覚頼りで言語化できない', '図解や構造式で他者にも引き継げる'],
          highlight: 'peridot',
        },
        {
          label: '視聴者の反応',
          cells: ['一過性の驚きで終わりやすい', '「真似したい」「議論したい」が連鎖する'],
          highlight: 'vpink',
        },
      ],
      caption: '属人的な「センス」を分解すると、誰でも使える構造テンプレートになる',
    },
    bulletPoints: [
      'センスに見えるものの正体は、無意識に蓄積された「構造パターンの引き出し」の多さ',
      '構造で設計すれば、外れた理由を数値と仮説で特定し次に活かせる',
      'チームや外部協力者に「何が面白さの核か」を1枚で共有できる',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'question',
        message: 'やっぱり面白い企画を思いつく人って、特別なセンスや才能があるんじゃないですか？',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '比較表を見ると分かる通り、センス依存は「再現できない」のが弱点。構造設計なら既存ルールの組み合わせで誰でも打率を上げられるよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'warn',
        message: '現場で一番危ないのは「なんとなく面白そう」で走り出して、滑った時に理由が分からない状態。構造化は自分の心を守る防具でもあるんだ。',
      },
    ],
  },
  {
    id: 's1-3',
    chapterId: 1,
    order: 3,
    title: '視聴者が「参加者」に変わる瞬間',
    keyMessage: '大衆化は「鑑賞」から「自分事化・参加」へ状態が遷移した瞬間に起きる。',
    diagramType: 'flow',
    diagramPayload: {
      kind: 'flow',
      variant: 'linear',
      nodes: [
        {
          id: 'n1',
          label: '1. 認知（通過）',
          sublabel: 'タイムラインで見かける',
          trigger: '違和感・既視感のフック',
          accent: 'ultramarine',
        },
        {
          id: 'n2',
          label: '2. 興味（鑑賞）',
          sublabel: 'ルールを理解して見る',
          trigger: '3秒で分かる明快さ',
          accent: 'ultramarine',
        },
        {
          id: 'n3',
          label: '3. 共感（自分事）',
          sublabel: '「自分ならこうする」と想像',
          trigger: '意図的な余白・二択',
          accent: 'vpink',
        },
        {
          id: 'n4',
          label: '4. 参加（発信）',
          sublabel: 'コメント・投票・真似・共有',
          trigger: '低ハードルなCTA',
          accent: 'peridot',
        },
      ],
      caption: '「面白い」で止まらず「自分ならどう動くか」が浮かぶと視聴者は参加者に変わる',
    },
    bulletPoints: [
      '受動的な「すごい（鑑賞）」だけでは拡散は鈍く、アルゴリズムにも評価されにくい',
      '視聴者の脳内に「自分だったらこう選ぶ」というシミュレーションを起こさせるのが鍵',
      '各ステップの遷移条件（トリガー）を事前に仕込むことで参加率を高められる',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'question',
        message: '見てもらえて「面白かった」と思ってもらえれば、それだけで成功じゃないんですか？',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'フロー図の2番「鑑賞」で止まると静かに消費されて終わるんだ。3番「自分ならこうする」という余白が4番のコメントや拡散を生むんだよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '「すごい人を見る」より「自分も参加できる祭り」の方が人は人を呼びたくなる。大衆化のスイッチは3→4の境界線にある。',
      },
    ],
  },
  {
    id: 's1-4',
    chapterId: 1,
    order: 4,
    title: '企画立案から検証までの全体像',
    keyMessage: '「仮説→入口設計→制作→公開→検証」を一気通貫のタイムラインで捉える。',
    diagramType: 'timeline',
    diagramPayload: {
      kind: 'timeline',
      variant: 'forward',
      steps: [
        {
          stepLabel: 'Phase 1',
          title: '核と掛け算の仮説立て',
          detail: '既存ルール×制約×ターゲットの欲求を1行で定義',
          accent: 'ultramarine',
        },
        {
          stepLabel: 'Phase 2',
          title: '入口（広報）の先作り',
          detail: 'タイトル・サムネ・告知文を先に作り期待値を検証',
          accent: 'vpink',
        },
        {
          stepLabel: 'Phase 3',
          title: '本編制作（余白とCTA）',
          detail: '入口の期待を裏切らず視聴者が口出しできる余白を配置',
          accent: 'peridot',
        },
        {
          stepLabel: 'Phase 4',
          title: '公開＆導線接続',
          detail: 'プラットフォーム特性に合わせ初速コメントと拡散を促す',
          accent: 'peridot',
        },
        {
          stepLabel: 'Phase 5',
          title: '数値切り分け＆改善',
          detail: 'クリック率と維持率から次の改善ポイントを決める',
          accent: 'gold',
        },
      ],
      caption: '広報（Phase 2）を制作（Phase 3）の前に置くのが構造設計の要',
    },
    bulletPoints: [
      '多くの失敗はPhase 3から始めてしまい、最後に「どう売るか」で迷子になること',
      '入口を先に作れば、制作中に軸がブレたときにすぐ軌道修正できる',
      'Phase 5の検証結果が次のPhase 1の仮説精度を押し上げるループになる',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'question',
        message: 'Phase 2が制作より先に来ているのが意外です！まだ中身ができていないのにタイトルを作るんですか？',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'そう。「魅力的な30文字のタイトルとサムネが作れない企画」は、作っても届かない可能性が高いから早めにふるいにかけられるんだ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '第4章で詳しくやるけど、先にレストランの看板とメニュー写真を決めてから料理を仕込むイメージだね。手戻りが劇的に減るよ。',
      },
    ],
  },

  // ==================== 第2章：ルールハックと掛け算 ====================
  {
    id: 's2-1',
    chapterId: 2,
    order: 5,
    title: '既存ルールをズラす4つの視点',
    keyMessage: 'ゼロから新ルールを発明する必要はない。既知のルールを4象限のどれかでズラせば即座に企画になる。',
    diagramType: 'matrix',
    diagramPayload: {
      kind: 'matrix',
      variant: 'quadrant',
      xAxisLeft: '足し算・拡張（増やす）',
      xAxisRight: '引き算・制限（減らす）',
      yAxisTop: 'ルール・勝利条件をズラす',
      yAxisBottom: '環境・人数・視点をズラす',
      quadrants: [
        {
          title: '① 勝利条件の逆転',
          subtitle: '目的をひっくり返す',
          items: [
            '例：定番レースで「最下位が勝ち」',
            '例：対戦カードゲームで「相手に勝たせる」',
          ],
          accent: 'vpink',
        },
        {
          title: '② 制約（縛り）の付与',
          subtitle: '使える手段を削る',
          items: [
            '例：ホラーアクションを「視覚情報ゼロ・音のみ」で攻略',
            '例：制作ゲームで「使用ブロックを1種類に限定」',
          ],
          accent: 'peridot',
        },
        {
          title: '③ スケール・人数の拡張',
          subtitle: '規模や参加枠を変える',
          items: [
            '例：1対1の定番ボードゲームを「100人同時投票」に拡張',
            '例：制限時間10分の作業を「リレー形式」で繋ぐ',
          ],
          accent: 'ultramarine',
        },
        {
          title: '④ 役割・立場・環境の置換',
          subtitle: '視点や場所を入れ替える',
          items: [
            '例：勇者側ではなく「ダンジョンの運営側」視点で設計',
            '例：静かなパズルを「制限時間30秒の早押し」に変更',
          ],
          accent: 'gold',
        },
      ],
      caption: '視聴者が元ルールを知っているほど、「ズレ」の面白さが0.5秒で理解される',
    },
    bulletPoints: [
      '「まったく新しいオリジナルルール」は説明コストが高すぎて初見が離脱する',
      '定番ジャンルや誰もが知るルールを土台にすると、変更点1つだけ伝えれば済む',
      '4象限のうち複数を掛け合わせると独自性が増すが、やりすぎは理解不能を招く',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'question',
        message: '既存のルールをちょっと変えるだけで本当にオリジナル企画になるんですか？真似だと思われないか心配です。',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '視聴者は「知っている前提」があるからこそ「えっ、その勝利条件が逆なの！？」と一瞬で面白さに気づけるんだよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '音楽のカバーやアレンジと同じだね。原曲が知られているほど、1箇所のズラしが鮮やかな発明として映えるんだ。',
      },
    ],
  },
  {
    id: 's2-2',
    chapterId: 2,
    order: 6,
    title: '異種コンテンツ掛け算の構造式',
    keyMessage: '「既知の土台 × 異ジャンルの制約 ＋ 視聴者トリガー」の3ブロックで企画の骨格を組み上げる。',
    diagramType: 'formula',
    diagramPayload: {
      kind: 'formula',
      variant: 'equation',
      blocks: [
        {
          label: '既知の土台',
          role: '認知コストを下げる（例：定番サバイバル）',
          accent: 'ultramarine',
          operatorAfter: '×',
        },
        {
          label: '異ジャンルの緊張感',
          role: '意外性と化学反応（例：即興推理・心理戦）',
          accent: 'vpink',
          operatorAfter: '＋',
        },
        {
          label: '視聴者トリガー',
          role: '参加の理由（例：コメントで妨害を投票）',
          accent: 'peridot',
          operatorAfter: '＝',
        },
      ],
      resultLabel: '唯一無二の大衆化企画（説明5秒で全員が参加できる新体験）',
      caption: '近いジャンル同士ではなく、離れた文脈を掛け合わせるほど記憶に残る',
    },
    bulletPoints: [
      '「料理×時短」のような同系掛け算は既視感が強く埋もれやすい',
      '「サンドボックス型制作ゲーム×不動産査定」「ホラー探索×お買い物リスト」など異分野をぶつける',
      '最後の「＋視聴者トリガー」があることで単なる一発ネタから参加型コンテンツへ昇華する',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'なるほど！ただ好きなものを2つ並べるだけじゃなく、役割ごとにブロックをはめるんですね。',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'そう。第1ブロックで「誰でも分かる安心感」、第2ブロックで「予想外のギャップ」、第3ブロックで「視聴者の出番」を作るのが黄金式だよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'warn',
        message: '注意したいのは「第1ブロックまでマイナーなもの」を選ばないこと。両方マイナーだと誰にも引っかからない掛け算になってしまうよ。',
      },
    ],
  },
  {
    id: 's2-3',
    chapterId: 2,
    order: 7,
    title: '制約（縛り）がドラマを生むメカニズム',
    keyMessage: '自由度を下げるほど工夫・失敗・逆転の物語が自動生成される。',
    diagramType: 'flow',
    diagramPayload: {
      kind: 'flow',
      variant: 'cycle',
      nodes: [
        {
          id: 'c1',
          label: '1. 明確な制約（縛り）',
          sublabel: '「使える資源は1つだけ」「無言で伝える」等',
          accent: 'vpink',
        },
        {
          id: 'c2',
          label: '2. 不便と危機の発生',
          sublabel: '通常のセオリーが通用しないピンチ',
          accent: 'gold',
        },
        {
          id: 'c3',
          label: '3. 奇策・工夫・誤算',
          sublabel: '制約を乗り越えるための意外な行動',
          accent: 'peridot',
        },
        {
          id: 'c4',
          label: '4. 視聴者の感情揺さぶり',
          sublabel: '笑い・ハラハラ・応援・ツッコミが連鎖',
          accent: 'ultramarine',
        },
      ],
      caption: '制約は表現を狭めるのではなく、「予測不能なドラマ」を生むエンジンになる',
    },
    bulletPoints: [
      '「何でもできる自由な企画」は予定調和になりやすく、見どころが散漫になる',
      'あえて手足を縛ることで「どうやって解決するのか？」という明確な興味の軸が立つ',
      '視聴者も制限を共有しているため、少しの突破や失敗でも大きなカタルシスが生まれる',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'question',
        message: '視聴者を楽しませるなら、制限なんてなくして何でもアリにした方が豪華に見えませんか？',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '実は逆なんだ。制限があると「不便→ピンチ→工夫」の因果ループが勝手に回って、台本なしでも見どころが生まれるんだよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: 'スポーツに「手を使ってはいけない」という制約があるからドラマが生まれるのと同じ。制約こそが企画に骨格と緊張感を与えるんだ。',
      },
    ],
  },
  {
    id: 's2-4',
    chapterId: 2,
    order: 8,
    title: '「カオス」と「面白い縛り」の境界線',
    keyMessage: '制約は「ルールが1行で理解でき、打開の余地があるスイートスポット」に収める。',
    diagramType: 'table',
    diagramPayload: {
      kind: 'table',
      variant: 'spectrum',
      headers: ['状態', '制約の量・質', '視聴者の体験', '判定'],
      rows: [
        {
          label: '退屈（予定調和）',
          cells: ['制約が弱すぎる・普通すぎる', '先が読めてしまい離脱される', '要改善：縛りを1段強める'],
          highlight: 'ultramarine',
        },
        {
          label: '面白い縛り（黄金帯）',
          cells: ['ルールは1〜2個で明快・工夫で突破可能', 'ピンチと機転にワクワクし応援したくなる', '最適：大衆化しやすい'],
          highlight: 'peridot',
        },
        {
          label: 'カオス（自己満足）',
          cells: ['ルールが5個以上で複雑・理不尽', '今何が起きているか分からず視聴者が置いてけぼり', '危険：ルールを削る'],
          highlight: 'vpink',
        },
      ],
      caption: 'ルールを増やすほど面白くなるわけではない。1つに絞る勇気が視聴者を救う',
    },
    bulletPoints: [
      '企画者が考え込むほどルールを足したくなるが、視聴者が初見で覚えられる制約は最大2つまで',
      '「運だけで決まる理不尽な縛り」は工夫の余地がなく、視聴者の応援感情が乗らない',
      '公開前に「小学生にも10秒でルールを説明できるか？」をセルフチェックする',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'question',
        message: '特殊ルールをたくさん重ねた方が「凝ったすごい企画」に見える気がして、つい盛り込んでしまいます。',
      },
      {
        guideId: 'ren',
        emotion: 'warn',
        message: 'それがまさに「カオス」の罠！スペクトラムの右側に行くと、視聴者はルール把握だけで疲れて離脱してしまうんだ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '一流の企画者ほど「削る作業」に時間を使う。核になる縛りを1つだけ残し、残りは全部捨てるのがプロの仕事だよ。',
      },
    ],
  },

  // ==================== 第3章：大衆化と「余白」の設計 ====================
  {
    id: 's3-1',
    chapterId: 3,
    order: 9,
    title: '完璧な作品が拡散されない理由',
    keyMessage: '100%完成された作品は「称賛」で完結し、視聴者が入り込む隙間がない。',
    diagramType: 'venn',
    diagramPayload: {
      kind: 'venn',
      variant: 'nested',
      leftTitle: '作者領域（設計・土台）',
      leftItems: [
        '破綻しない基本クオリティ（70%）',
        '世界観とルールの明確な提示',
        '安全な進行管理とゴール設定',
      ],
      rightTitle: '視聴者領域（参加・解釈）',
      rightItems: [
        'ツッコミ・補足・考察の余地（30%）',
        '「自分ならこうする」の選択肢',
        '二次創作や真似ができる隙間',
      ],
      overlapTitle: '大衆化の接点（共犯スペース）',
      overlapItems: [
        'あえて結論を言い切らない問いかけ',
        '少し抜けた愛嬌・予想外のハプニング',
        '視聴者の声で完成するラストピース',
      ],
      caption: '作者が100%埋め尽くすと視聴者は「お客さん」で終わる。70%で止めて30%の余白を渡す',
    },
    bulletPoints: [
      '隙のない完璧な解説や完成品は「すごかった」の一言で閉じられ、会話が生まれない',
      '「未完成の30%」とは手抜きではなく、視聴者が参加して初めて埋まる設計上の余白',
      '人は「完成品を見る」より「自分も完成に関わった」と感じたものを他人に広めたくなる',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'question',
        message: 'えっ！？抜けや漏れがないように100%完璧に仕上げる方がプロの仕事じゃないんですか？',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '作品としてはそれでもいいけど、「拡散・大衆化」を狙うなら70%の土台＋30%の視聴者領域を残す構造が有効なんだ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '塗り絵の線画を思い出してごらん。全部塗り終わっていたら人は見物するだけだけど、白い余白があるから自分の色を塗りたくなるんだ。',
      },
    ],
  },
  {
    id: 's3-2',
    chapterId: 3,
    order: 10,
    title: '共犯関係を作る3つの余白パターン',
    keyMessage: '余白は「未決定」「ツッコミ代」「解釈の分岐」の3つの型で意図的に仕込める。',
    diagramType: 'tree',
    diagramPayload: {
      kind: 'tree',
      variant: 'hierarchy',
      root: {
        label: '視聴者を巻き込む「余白」設計',
        sublabel: '参加・議論・拡散のトリガー',
      },
      branches: [
        {
          id: 'b1',
          label: '① 未決定の余白',
          sublabel: '続きや選択を委ねる',
          accent: 'peridot',
          children: [
            { id: 'b1-1', label: '次回ルールの投票募集', sublabel: '「次の縛りはAとBどっち？」' },
            { id: 'b1-2', label: '名前・称号の公募', sublabel: '視聴者考案のネーミング採用' },
          ],
        },
        {
          id: 'b2',
          label: '② ツッコミ代の余白',
          sublabel: '愛嬌あるズレを残す',
          accent: 'vpink',
          children: [
            { id: 'b2-1', label: 'あえて不器用な仮説', sublabel: '視聴者が知識を教えたくなる' },
            { id: 'b2-2', label: '突拍子もない比較対象', sublabel: '「そこ比べる！？」の笑い' },
          ],
        },
        {
          id: 'b3',
          label: '③ 解釈・考察の余白',
          sublabel: '答えを1つに絞らない',
          accent: 'ultramarine',
          children: [
            { id: 'b3-1', label: '伏線や背景を語りすぎない', sublabel: '「つまりこういうこと？」を誘発' },
            { id: 'b3-2', label: '結末の余韻・二通りの見方', sublabel: 'コメント欄での議論が伸びる' },
          ],
        },
      ],
      caption: '「偶然ウケた」ではなく、3パターンのどこに余白を置くか狙って設計する',
    },
    bulletPoints: [
      '「未決定」はアクションのしやすさNo.1で、低ハードルなコメント増加に直結する',
      '「ツッコミ代」は視聴者に「教えてあげる優越感」や「突っ込む楽しさ」を提供する',
      '「解釈の余白」はコアファンや考察好きの熱量を高め、長期的なコミュニティを形成する',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '「余白」って抽象的だと思ってましたが、3つのパターンに分けると具体的にどこを空ければいいか見えてきました！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '最初は①「未決定の余白」から試すのがおすすめだよ。「AとBどっちが見たい？」と問いを置くだけで反応が返ってくるからね。',
      },
      {
        guideId: 'takumi',
        emotion: 'warn',
        message: 'ただし②「ツッコミ代」は、ルール違反や他人を傷つけるミスではなく「計算された愛嬌」に留めるのが鉄則だよ。',
      },
    ],
  },
  {
    id: 's3-3',
    chapterId: 3,
    order: 11,
    title: '議論・考察が自然発生する二項対立',
    keyMessage: '人は「正論」には頷いて終わるが、「どちらも一理ある二択」には自分の意見を言いたくなる。',
    diagramType: 'matrix',
    diagramPayload: {
      kind: 'matrix',
      variant: 'balance',
      xAxisLeft: 'A派',
      xAxisRight: 'B派',
      yAxisTop: '正解が1つに決まらない構造',
      yAxisBottom: '価値観・戦略が拮抗する設計',
      quadrants: [
        { title: 'A派', subtitle: '', items: [], accent: 'vpink' },
        { title: 'B派', subtitle: '', items: [], accent: 'peridot' },
        { title: '', subtitle: '', items: [] },
        { title: '', subtitle: '', items: [] },
      ],
      balanceLeft: {
        title: '安定・王道ルート（A派）',
        points: [
          '低リスクで堅実にゴールを目指す',
          '「序盤を固めるのが一番合理的」',
          '失敗しにくいが爆発力に欠ける',
        ],
      },
      balanceRight: {
        title: 'ハイリスク・ロマンルート（B派）',
        points: [
          '一点突破で一発逆転を狙う',
          '「企画としてはBの方が盛り上がる」',
          '成功すれば伝説だが失敗リスク大',
        ],
      },
      balanceFulcrum: '企画の分岐点（45% vs 55%の拮抗）',
      caption: '99対1の自明な選択ではなく、50対50に近い天秤を置くと議論が自走する',
    },
    bulletPoints: [
      '「良いか悪いか」の100:0の議論はすぐ結論が出て伸びない',
      '「効率 vs ロマン」「短期決戦 vs 長期育成」など、どちらの主張にも正当性がある対立軸を作る',
      'コメント欄で視聴者同士が議論を始めると、滞在時間とエンゲージメントが急上昇する',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'question',
        message: '炎上みたいな喧嘩にならないか不安です。対立を作るのって怖くないですか？',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'ここで言う二項対立は人格否定じゃなくて「戦略や好みの違い」だよ。どちらも面白い・一理あると認め合える天秤を設計するのがポイント。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '「きのことたけのこ」型の論争が理想だね。参加する誰もが安心して自分の推し陣営を語れるテーマだと、楽しいお祭りになるよ。',
      },
    ],
  },
  {
    id: 's3-4',
    chapterId: 3,
    order: 12,
    title: '視聴者にオーナーシップを渡す共創モデル',
    keyMessage: '視聴者の参加が企画に反映される循環を作ると、「自分の企画」として自発的に拡散してくれる。',
    diagramType: 'flow',
    diagramPayload: {
      kind: 'flow',
      variant: 'cycle',
      nodes: [
        {
          id: 'o1',
          label: '1. 企画者が種を蒔く',
          sublabel: '余白付きのルール・お題を提示',
          accent: 'ultramarine',
        },
        {
          id: 'o2',
          label: '2. 視聴者が案・反応を投じる',
          sublabel: 'コメント・投票・アイデア投稿',
          accent: 'vpink',
        },
        {
          id: 'o3',
          label: '3. 企画に採用・可視化',
          sublabel: '「〇〇さんの案で検証！」と明示',
          accent: 'peridot',
        },
        {
          id: 'o4',
          label: '4. オーナーシップ醸成',
          sublabel: '「自分が関わった企画」として拡散',
          accent: 'gold',
        },
      ],
      caption: '採用を可視化することで「次は自分のアイデアも載るかも」という期待循環が回る',
    },
    bulletPoints: [
      '視聴者が送った意見が実際に採用・紹介された瞬間、その人は熱狂的な応援者に変わる',
      '全案を採用する必要はなく、代表的な2〜3件を画面上でピックアップするだけで循環が動く',
      '「自分の案が使われた回」は視聴者が自らSNSでシェアしてくれるため宣伝効果が倍増する',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'たしかに、自分がコメントした案が採用されたら嬉しくて友達にも見せたくなります！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'これが「オーナーシップ（当事者意識）」の力だね。図の3番で「誰のどの案を採用したか」を分かりやすく可視化するのが鍵だよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '単発で終わらずシリーズ化できる企画は、例外なくこの共創ループが回っている。企画者と視聴者が同じ船に乗る設計を目指そう。',
      },
    ],
  },
];
