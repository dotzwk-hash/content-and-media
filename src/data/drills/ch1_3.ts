import type { DrillQuestion } from '../../types';

export const DRILLS_CH1_TO_3: DrillQuestion[] = [
  // ==================== 第1章（6問：6形式すべて網羅） ====================
  {
    id: 'd1-1',
    chapterId: 1,
    type: 'single_choice',
    title: '企画と広報が重なる「最重要接点」',
    prompt: '企画（体験設計）と広報（期待翻訳）が交差する中心領域として、企画の初期段階から同時に設計すべき要素はどれか？',
    hint: '第1章スライド1のベン図で、左円と右円が重なっている領域を思い出そう。',
    relatedSlideId: 's1-1',
    payload: {
      kind: 'single_choice',
      multiSelect: false,
      options: [
        {
          id: 'opt-a',
          label: '30文字タイトルと一目で状況が伝わるサムネ構図',
          description: '中身の核と視聴者の期待を一瞬で接続する入口設計',
        },
        {
          id: 'opt-b',
          label: '公開後1か月間のアクセス解析レポート形式',
          description: '事後検証のためのデータ集計フォーマット',
        },
        {
          id: 'opt-c',
          label: '本編のエンドロールやBGMの詳細な音量調整',
          description: '制作の最終工程で行う仕上げ作業',
        },
        {
          id: 'opt-d',
          label: '企画者だけが把握している裏設定ノート',
          description: '外部には公開しない内部メモ',
        },
      ],
    },
    correctAnswer: ['opt-a'],
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'タイトルとサムネは「完成したあとに広報が考えるオマケ」じゃなかったんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '正解！「何のルールで何が起きるか」を一言で表すタイトルとサムネは、企画と広報の両方が交わる心臓部だよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: 'ここが曖昧なまま制作に入ると、あとから広報でどれだけ飾っても魅力が伝わらないんだ。',
      },
    ],
  },
  {
    id: 'd1-2',
    chapterId: 1,
    type: 'fill_blank',
    title: '構造設計型の企画マインドセット',
    prompt: '下の語句チップをタップまたはドラッグして、構造設計型の企画観を表す文章を完成させよう。',
    hint: 'スライド2の比較表を参考に、「天才の閃き」に代わる要素を当てはめよう。',
    relatedSlideId: 's1-2',
    payload: {
      kind: 'fill_blank',
      segments: [
        { type: 'text', text: 'ヒット企画は才能の閃きではなく、' },
        { type: 'blank', slotId: 'slot1', hintLabel: '土台となるもの' },
        { type: 'text', text: 'に意図的な' },
        { type: 'blank', slotId: 'slot2', hintLabel: 'ズラしの要素' },
        { type: 'text', text: 'を掛け合わせ、公開後は' },
        { type: 'blank', slotId: 'slot3', hintLabel: '見直す対象' },
        { type: 'text', text: 'を切り分けて改善する再現可能な構造である。' },
      ],
      chips: [
        { id: 'c-existing', label: '既存のルール' },
        { id: 'c-constraint', label: '制約・ズラし' },
        { id: 'c-split', label: '入口と中身' },
        { id: 'c-luck', label: '偶然のバズ' },
        { id: 'c-budget', label: '広告予算だけ' },
      ],
    },
    correctAnswer: {
      slot1: 'c-existing',
      slot2: 'c-constraint',
      slot3: 'c-split',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '「既存のルール」と「制約・ズラし」、そして振り返りでは「入口と中身」を切り分けるんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'バッチリ！この3つが揃うことで、センス頼みではなく毎回一定の打率を出せる構造になるんだ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '偶然のバズは再現できないけど、構造から生み出したヒットは次の企画にも確実に転用できるよ。',
      },
    ],
  },
  {
    id: 'd1-3',
    chapterId: 1,
    type: 'ordering',
    title: '視聴者が「参加者」へ変わる状態遷移',
    prompt: '視聴者がタイムラインで企画を見かけてから「参加者」として発信するまでの4段階を正しい順序に並べよう。',
    hint: '外から見て「すごい」と思う段階と、「自分ならこうする」と思う段階の順番に注意！',
    relatedSlideId: 's1-3',
    payload: {
      kind: 'ordering',
      direction: 'vertical',
      items: [
        { id: 'step-3', label: '共感（自分事化）：「自分ならどう動くか」と想像する' },
        { id: 'step-1', label: '認知（通過）：タイムラインで違和感のあるフックを見かける' },
        { id: 'step-4', label: '参加（発信）：コメント・投票・真似・共有の行動を起こす' },
        { id: 'step-2', label: '興味（鑑賞）：ルールを理解し、展開を見守る' },
      ],
    },
    correctAnswer: ['step-1', 'step-2', 'step-3', 'step-4'],
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'いきなり参加するんじゃなくて、認知→興味→自分事化を経て参加に変わるんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'その通り。「興味（鑑賞）」で止まっている人に「自分ならどうする？」という余白を渡すことで次の段階へ進むんだ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '多くの人は2から4へ一気に飛ばそうとするけれど、間の3「自分事化」を設計できるかが分かれ目だよ。',
      },
    ],
  },
  {
    id: 'd1-4',
    chapterId: 1,
    type: 'inclusion',
    title: '「企画の役割」と「広報の役割」の仕分け',
    prompt: '次の4つの要素を「企画固有の役割」「広報固有の役割」「両方に跨る交差点」の3ゾーンに仕分けよう。',
    hint: 'サムネイルやタイトルがどちらにも跨る接点であることに注目しよう。',
    relatedSlideId: 's1-1',
    payload: {
      kind: 'inclusion',
      zones: [
        {
          id: 'z-plan',
          title: '企画の役割（体験設計）',
          description: '本編内のルールや山場の設計',
          accent: 'ultramarine',
        },
        {
          id: 'z-both',
          title: '交差点（企画×広報）',
          description: '魅力の核と期待値を一致させる接点',
          accent: 'peridot',
        },
        {
          id: 'z-pr',
          title: '広報の役割（期待翻訳）',
          description: '外部への届け方と導線設計',
          accent: 'vpink',
        },
      ],
      cards: [
        { id: 'card-rule', label: '制約ルールと勝利条件の設計' },
        { id: 'card-thumb', label: '30文字タイトルとサムネ構図' },
        { id: 'card-post', label: '140字告知ポストの投稿時間帯調整' },
        { id: 'card-margin', label: '本編中盤に設ける視聴者投票の余白' },
      ],
    },
    correctAnswer: {
      'card-rule': 'z-plan',
      'card-margin': 'z-plan',
      'card-thumb': 'z-both',
      'card-post': 'z-pr',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'ルールや本編の余白は「企画」、投稿時間や告知文は「広報」、タイトルとサムネはその交差点なんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '完璧な仕分けだね。交差点の役割を意識するだけで、中身と入口がバラバラになる事故を防げるよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '分業しているチームでも、この交差点だけは企画担当と広報担当が一緒に膝を突き合わせて決めるべきなんだ。',
      },
    ],
  },
  {
    id: 'd1-5',
    chapterId: 1,
    type: 'tree_build',
    title: '企画立案〜検証タイムラインの構造化',
    prompt: '「再現可能な企画・広報プロセス」をルートとして、前半（制作前）と後半（公開後）の正しい手順をツリーに配置しよう。',
    hint: '制作（Phase 3）の前に「入口の先作り」が来ることが最大のポイント！',
    relatedSlideId: 's1-4',
    payload: {
      kind: 'tree_build',
      rootLabel: '企画立案〜検証の全体像',
      branches: [
        {
          id: 'br-before',
          label: '前半：制作前に決めること',
          slotIds: ['tb-1', 'tb-2'],
        },
        {
          id: 'br-after',
          label: '後半：制作・公開後の動き',
          slotIds: ['tb-3', 'tb-4'],
        },
      ],
      cards: [
        { id: 'c-hypo', label: '① 核と掛け算の仮説立て' },
        { id: 'c-gate', label: '② タイトル・サムネの先作り' },
        { id: 'c-pub', label: '③ 本編制作と導線公開' },
        { id: 'c-check', label: '④ クリック率と維持率の数値検証' },
      ],
    },
    correctAnswer: {
      'tb-1': 'c-hypo',
      'tb-2': 'c-gate',
      'tb-3': 'c-pub',
      'tb-4': 'c-check',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '「仮説→入口の先作り」を前半に固めてから、「本編制作→数値検証」に進むんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'そう。制作を始める前に入口をテストすることで、企画の方向性がブレなくなるんだ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '検証結果が次の仮説に還元されるようになれば、企画力は複利で伸びていくよ。',
      },
    ],
  },
  {
    id: 'd1-6',
    chapterId: 1,
    type: 'matrix_plot',
    title: '「企画力」と「広報力」のバランス診断',
    prompt: '以下の2つの企画ケースを、横軸「体験の中身（企画）」×縦軸「入口の吸引力（広報）」の4象限に配置しよう。',
    hint: 'クリックされるのにすぐ見られなくなるケースと、見始めれば好評なのにクリックされないケースを見極めよう。',
    relatedSlideId: 's1-1',
    payload: {
      kind: 'matrix_plot',
      xAxisLeft: '中身（体験設計）が弱い',
      xAxisRight: '中身（体験設計）が強い',
      yAxisTop: '入口（広報翻訳）が強い',
      yAxisBottom: '入口（広報翻訳）が弱い',
      quadrants: [
        { id: 'q-tl', title: '期待倒れ型', subtitle: '入口◎ × 中身△' },
        { id: 'q-tr', title: '大衆化ヒット型', subtitle: '入口◎ × 中身◎' },
        { id: 'q-bl', title: '埋没型', subtitle: '入口△ × 中身△' },
        { id: 'q-br', title: '隠れた名作型', subtitle: '入口△ × 中身◎' },
      ],
      cases: [
        {
          id: 'case-1',
          label: '衝撃タイトルで多くクリックされたが、冒頭でルールが伝わらず即離脱された企画',
          metricHint: 'クリック率高・維持率低',
        },
        {
          id: 'case-2',
          label: '再生した人のコメント満足度は非常に高いのに、地味なタイトルでクリックされない企画',
          metricHint: 'クリック率低・維持率高',
        },
      ],
    },
    correctAnswer: {
      'case-1': 'q-tl',
      'case-2': 'q-br',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'ケース1は「期待倒れ型」、ケース2は「隠れた名作型」ですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'その通り。どちらの象限にいるかが分かれば、「導入を直す」のか「タイトルを直す」のか打ち手が一瞬で決まるよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'warn',
        message: '一番もったいないのは「隠れた名作型」を企画ごとボツにしてしまうこと。入口を磨くだけで大化けする可能性が高いんだ。',
      },
    ],
  },

  // ==================== 第2章（6問：6形式すべて網羅） ====================
  {
    id: 'd2-1',
    chapterId: 2,
    type: 'single_choice',
    title: '既存ルールを土台にする最大のメリット',
    prompt: 'ゼロから完全オリジナルのルールを発明するよりも、定番ジャンルや既存ルールをズラす方が大衆化しやすい理由はどれか？',
    hint: '視聴者が冒頭で「ルールを理解するコスト」に注目しよう。',
    relatedSlideId: 's2-1',
    payload: {
      kind: 'single_choice',
      multiSelect: false,
      options: [
        {
          id: 'opt-1',
          label: '前提が共有されているため、変更点（ズレ）1つ伝えるだけで0.5秒で面白さが伝わるから',
        },
        {
          id: 'opt-2',
          label: 'ルール説明を10分間じっくり行えば視聴者の理解が深まるから',
        },
        {
          id: 'opt-3',
          label: '既存の定番ルールをそのまま1ミリも変えずに再現する方が安全だから',
        },
        {
          id: 'opt-4',
          label: '制作に一切の工夫や準備が不要になるから',
        },
      ],
    },
    correctAnswer: ['opt-1'],
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '視聴者が「元のルール」を知っているからこそ、そこからのズレが一瞬で伝わるんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '正解。認知コストを限りなくゼロに近づけることで、興味から没入への離脱を防げるんだよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '完全オリジナルは「世界観の説明」だけで視聴者が疲れてしまう。既知の土台は最強の時短装置なんだ。',
      },
    ],
  },
  {
    id: 'd2-2',
    chapterId: 2,
    type: 'fill_blank',
    title: '異種コンテンツ掛け算の黄金式',
    prompt: '「定番カードゲーム」をベースにした大衆化企画の掛け算構造式を完成させよう。',
    hint: '第1ブロック＝安心感（既知）、第2ブロック＝意外性（異ジャンル）、第3ブロック＝視聴者の出番！',
    relatedSlideId: 's2-2',
    payload: {
      kind: 'fill_blank',
      segments: [
        { type: 'text', text: '[ ' },
        { type: 'blank', slotId: 'f1', hintLabel: '既知の土台' },
        { type: 'text', text: ' ] × [ ' },
        { type: 'blank', slotId: 'f2', hintLabel: '異ジャンルの緊張感' },
        { type: 'text', text: ' ] ＋ [ ' },
        { type: 'blank', slotId: 'f3', hintLabel: '視聴者トリガー' },
        { type: 'text', text: ' ]' },
      ],
      chips: [
        { id: 'chip-base', label: '定番カードゲーム' },
        { id: 'chip-twist', label: '制限時間10秒の心理推理' },
        { id: 'chip-trigger', label: 'コメント欄での山札投票' },
        { id: 'chip-minor', label: 'マイナー自作ルール10個' },
      ],
    },
    correctAnswer: {
      f1: 'chip-base',
      f2: 'chip-twist',
      f3: 'chip-trigger',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '「定番カードゲーム × 10秒心理推理 ＋ コメント山札投票」！聞くだけでワクワクしますね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '3つのブロックそれぞれが異なる役割を果たしているから、短時間で魅力が伝わる構造式になっているよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: 'この構造式に自分の好きなジャンルを当てはめるだけで、何十通りもの企画案が即座に生み出せるんだ。',
      },
    ],
  },
  {
    id: 'd2-3',
    chapterId: 2,
    type: 'ordering',
    title: '制約（縛り）がドラマを生む因果ループ',
    prompt: '企画に「縛り」を入れた時に予測不能なドラマが生まれるまでの因果サイクルを正しい順序に並べよう。',
    hint: 'まず制約を置き、そこからどんな不便やピンチが起きるかを辿ってみよう。',
    relatedSlideId: 's2-3',
    payload: {
      kind: 'ordering',
      direction: 'vertical',
      items: [
        { id: 'ord-3', label: '奇策・工夫・誤算：ピンチを突破する意外な行動が飛び出す' },
        { id: 'ord-1', label: '明確な制約の付与：「使える資源は1つだけ」等の縛りを課す' },
        { id: 'ord-4', label: '感情の揺さぶり：笑い・ハラハラ・応援が視聴者に連鎖する' },
        { id: 'ord-2', label: '不便と危機の発生：通常のセオリーが通用しない状況になる' },
      ],
    },
    correctAnswer: ['ord-1', 'ord-2', 'ord-3', 'ord-4'],
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '制約があるからこそ「不便→奇策→感情の揺さぶり」が生まれるんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'そう。何でも自由にできる企画には「2. 不便と危機」が発生しないから、結果的にドラマも起きにくいんだ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '失敗や誤算すらも最高のエンターテインメントに変えてくれるのが、明確な制約の力だよ。',
      },
    ],
  },
  {
    id: 'd2-4',
    chapterId: 2,
    type: 'inclusion',
    title: '「面白い縛り」と「カオス（やりすぎ）」の仕分け',
    prompt: '4つの企画アイデアを「面白い縛り（黄金帯）」「カオス（複雑・理不尽）」「退屈（制約不足）」に仕分けよう。',
    hint: '視聴者が初見10秒で理解でき、かつ工夫で打開できるかどうかが基準！',
    relatedSlideId: 's2-4',
    payload: {
      kind: 'inclusion',
      zones: [
        { id: 'z-boring', title: '退屈（制約不足）', description: '普通すぎて先が読める', accent: 'ultramarine' },
        { id: 'z-sweet', title: '面白い縛り（黄金帯）', description: '1〜2個の明快なルール＋工夫の余地', accent: 'peridot' },
        { id: 'z-chaos', title: 'カオス（やりすぎ）', description: '複雑すぎ・理不尽で置いてけぼり', accent: 'vpink' },
      ],
      cards: [
        { id: 'k-1', label: 'ホラー探索を「音だけで判断（画面極小）」で挑む' },
        { id: 'k-2', label: '7つの禁止事項＋毎分ランダムで操作が反転する対戦' },
        { id: 'k-3', label: '通常の難易度で普通に最後までクリアするだけの企画' },
        { id: 'k-4', label: '制作ゲームで「1種類の素材だけ」で城を建てる' },
      ],
    },
    correctAnswer: {
      'k-1': 'z-sweet',
      'k-4': 'z-sweet',
      'k-2': 'z-chaos',
      'k-3': 'z-boring',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '音だけや素材1種類は一言で伝わって工夫も見えますけど、7つも縛りがあるとカオスになりますね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'その通り！視聴者が覚えられる縛りは最大1〜2個までと覚えておこう。',
      },
      {
        guideId: 'takumi',
        emotion: 'warn',
        message: '企画会議でアイデアが盛り上がりすぎると「7つの縛り」を足しがち。勇気を持って引き算しようね。',
      },
    ],
  },
  {
    id: 'd2-5',
    chapterId: 2,
    type: 'tree_build',
    title: 'ルールズラしの4視点ツリー構築',
    prompt: '「既存ルールのズラし方」を「増やす・広げる視点」と「削る・逆転する視点」に整理してツリーを完成させよう。',
    hint: 'スライド5の2×2マトリクスの縦横の軸を思い浮かべよう。',
    relatedSlideId: 's2-1',
    payload: {
      kind: 'tree_build',
      rootLabel: '既存ルールのズラし方',
      branches: [
        {
          id: 'br-expand',
          label: '拡張・置換（規模や立場を変える）',
          slotIds: ['s-exp-1', 's-exp-2'],
        },
        {
          id: 'br-restrict',
          label: '制限・逆転（手段や目的をズラす）',
          slotIds: ['s-res-1', 's-res-2'],
        },
      ],
      cards: [
        { id: 'card-scale', label: '1対1を「100人同時参加」にスケール拡張' },
        { id: 'card-role', label: '勇者ではなく「ダンジョン運営側」の視点に置換' },
        { id: 'card-win', label: '最下位が勝ちになる「勝利条件の逆転」' },
        { id: 'card-limit', label: '使える手段を1つに絞る「制約の付与」' },
      ],
    },
    correctAnswer: {
      's-exp-1': 'card-scale',
      's-exp-2': 'card-role',
      's-res-1': 'card-win',
      's-res-2': 'card-limit',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '拡張・置換と、制限・逆転の4つの引き出しがあれば、どんな定番ジャンルもアレンジできそうです！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'しかもこの4つは独立しているから、1つ選ぶだけでも十分に企画の核になるよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: 'まずは「勝利条件の逆転」か「制約の付与」から試すと、説明が一番短くて済むのでおすすめだよ。',
      },
    ],
  },
  {
    id: 'd2-6',
    chapterId: 2,
    type: 'matrix_plot',
    title: 'ルールズラし4象限マッピング',
    prompt: '提示された2つの企画案を、ズラしの4象限マトリクスの適切な位置にドロップしよう。',
    hint: '「何を削ったか」「何を増やしたか」「何を変えたか」を軸に沿って判断しよう。',
    relatedSlideId: 's2-1',
    payload: {
      kind: 'matrix_plot',
      xAxisLeft: '足し算・拡張（規模を増やす）',
      xAxisRight: '引き算・制限（条件を絞る）',
      yAxisTop: '勝利条件・ルールを変える',
      yAxisBottom: '人数・視点・環境を変える',
      quadrants: [
        { id: 'q-rule-add', title: '新ルール追加', subtitle: '足し算×ルール' },
        { id: 'q-rule-sub', title: '勝利条件逆転・縛り', subtitle: '引き算×ルール' },
        { id: 'q-env-add', title: '人数・規模拡張', subtitle: '足し算×環境' },
        { id: 'q-env-sub', title: '視点・時間制限置換', subtitle: '引き算×環境' },
      ],
      cases: [
        {
          id: 'case-a',
          label: '定番レースゲームで「最下位でゴールした人が優勝」という目的で戦う',
          metricHint: 'ルールの引き算・逆転',
        },
        {
          id: 'case-b',
          label: '普段1人用の制作ゲームを「100人が1マスずつ交代で作る」形式に広げる',
          metricHint: '人数の拡張',
        },
      ],
    },
    correctAnswer: {
      'case-a': 'q-rule-sub',
      'case-b': 'q-env-add',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '最下位が優勝は「勝利条件の逆転」、100人リレーは「人数・規模の拡張」ですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '正解！マトリクスのどの象限に偏っているか見返すと、自分の企画のバリエーションも広がりやすいよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: 'ヒット企画を分析する時もこの4象限にプロットすると「どこをズラしたからウケたか」が丸裸になるよ。',
      },
    ],
  },

  // ==================== 第3章（6問：6形式すべて網羅） ====================
  {
    id: 'd3-1',
    chapterId: 3,
    type: 'single_choice',
    title: '100%完璧な作品が拡散されにくい理由',
    prompt: '大衆化（拡散・議論・参加）を狙う際、作者がすべてを100%完璧に語り切らない方が良いとされる最大の理由は？',
    hint: 'スライド9「作者領域70% vs 視聴者領域30%」の包含関係図を思い出そう。',
    relatedSlideId: 's3-1',
    payload: {
      kind: 'single_choice',
      multiSelect: false,
      options: [
        {
          id: 'opt-1',
          label: '手抜きをして制作時間を極限までゼロに減らせるから',
        },
        {
          id: 'opt-2',
          label: '視聴者がツッコミ・考察・参加で入り込む「余白（30%）」がないと「鑑賞」で完結してしまうから',
        },
        {
          id: 'opt-3',
          label: '未完成のバグや誤字をそのまま公開すると炎上して注目されるから',
        },
        {
          id: 'opt-4',
          label: '視聴者は完成度の高い作品をそもそも好まないから',
        },
      ],
    },
    correctAnswer: ['opt-2'],
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '手抜きじゃなくて「視聴者が参加して完成する余白」を意図的に残すということですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'その通り。基本の土台70%はしっかり作り込みつつ、ラスト30%を視聴者のツッコミや選択に委ねる設計が大事なんだ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '人は「完璧な展示物」の前では拍手して帰るだけ。でも「自分の一言で完成する場」には何度でも通いたくなるんだよ。',
      },
    ],
  },
  {
    id: 'd3-2',
    chapterId: 3,
    type: 'fill_blank',
    title: '議論が生まれる二項対立の黄金バランス',
    prompt: 'コメント欄で建設的な議論が自然発生する「二項対立」の設計原則をチップで穴埋めしよう。',
    hint: '99対1ではなく、どちらにも正当性がある拮抗した天秤がキーワード！',
    relatedSlideId: 's3-3',
    payload: {
      kind: 'fill_blank',
      segments: [
        { type: 'text', text: '人は100%正しい結論には頷いて終わるが、' },
        { type: 'blank', slotId: 'b1', hintLabel: '対立の性質' },
        { type: 'text', text: 'かつ勝率が' },
        { type: 'blank', slotId: 'b2', hintLabel: '比率のイメージ' },
        { type: 'text', text: 'に拮抗する二択には、自分の' },
        { type: 'blank', slotId: 'b3', hintLabel: '視聴者の行動' },
        { type: 'text', text: 'を語りたくなる。' },
      ],
      chips: [
        { id: 'ch-both', label: 'どちらにも一理ある' },
        { id: 'ch-half', label: '45%対55%' },
        { id: 'ch-opinion', label: '推し陣営や戦略' },
        { id: 'ch-obvious', label: '99%対1%' },
        { id: 'ch-personal', label: '人格攻撃' },
      ],
    },
    correctAnswer: {
      b1: 'ch-both',
      b2: 'ch-half',
      b3: 'ch-opinion',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '「どちらにも一理ある」「45%対55%」の拮抗が大事なんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'そう。「安全王道ルート vs ハイリスクロマンルート」のように価値観が綺麗に割れるテーマを選ぶと、平和で熱い議論が起きるよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '結論が自明なアンケートは誰も答えない。少し迷うくらいの絶妙な天秤を用意しよう。',
      },
    ],
  },
  {
    id: 'd3-3',
    chapterId: 3,
    type: 'ordering',
    title: 'オーナーシップ共創循環の4ステップ',
    prompt: '視聴者が企画を「自分のもの」と感じて自発的に拡散するまでの共創サイクルを正しい順に並べよう。',
    hint: '種まき → 反応 → 採用の可視化 → 当事者意識による拡散！',
    relatedSlideId: 's3-4',
    payload: {
      kind: 'ordering',
      direction: 'vertical',
      items: [
        { id: 'co-3', label: '企画への採用・可視化：「〇〇さんの案を検証！」と明示する' },
        { id: 'co-1', label: '種まき：企画者が余白付きのお題・ルールを提示する' },
        { id: 'co-4', label: 'オーナーシップ醸成：「自分が関わった企画」として拡散する' },
        { id: 'co-2', label: '反応の投下：視聴者がコメント・投票・アイデアを投稿する' },
      ],
    },
    correctAnswer: ['co-1', 'co-2', 'co-3', 'co-4'],
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'コメントをもらった後に「3. 企画への採用と可視化」をちゃんとやるのがポイントなんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'その通り。反応を募集しただけでスルーすると次から来なくなるけど、実際に採用して画面に出すと熱量が跳ね上がるよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '「自分のアイデアが企画を動かした」という原体験が、視聴者を一生のファン（共犯者）に変えるんだ。',
      },
    ],
  },
  {
    id: 'd3-4',
    chapterId: 3,
    type: 'inclusion',
    title: '「作者領域（70%）」と「視聴者領域（30%）」の仕分け',
    prompt: '企画の構成要素を「作者が責任を持つ70%領域」と「視聴者に委ねる30%領域」に仕分けよう。',
    hint: '土台の安全性や基本クオリティは作者、解釈・投票・突っ込みは視聴者側！',
    relatedSlideId: 's3-1',
    payload: {
      kind: 'inclusion',
      zones: [
        { id: 'z-author', title: '作者領域（70%の土台）', description: '破綻しない設計とルールの明示', accent: 'ultramarine' },
        { id: 'z-viewer', title: '視聴者領域（30%の余白）', description: '参加・考察・選択の余地', accent: 'peridot' },
      ],
      cards: [
        { id: 'av-1', label: '初見でも3秒で理解できる基本ルールの整備' },
        { id: 'av-2', label: '次回採用する追加ルールのアンケート二択' },
        { id: 'av-3', label: '視聴者が見つけて指摘できる小ネタや仮説の隙間' },
        { id: 'av-4', label: '企画が途中で崩壊しない進行管理と安全設計' },
      ],
    },
    correctAnswer: {
      'av-1': 'z-author',
      'av-4': 'z-author',
      'av-2': 'z-viewer',
      'av-3': 'z-viewer',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '土台や安全設計を70%きっちり固めるからこそ、30%の余白が安心して機能するんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'そう！基本ルールが曖昧なのを「余白」とは言わない。70%の完成度があって初めて30%の余白が輝くんだ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '公園の遊具と同じで、頑丈な土台（作者領域）があるから子ども（視聴者）が自由に遊び方（余白）を発明できるんだよ。',
      },
    ],
  },
  {
    id: 'd3-5',
    chapterId: 3,
    type: 'tree_build',
    title: '3つの余白パターン・ツリー構築',
    prompt: '「共犯関係を作る余白」の3つの枝（未決定・ツッコミ代・解釈）に、具体的な施策カードを正しく配置しよう。',
    hint: 'スライド10のツリー構造図を思い出しながら当てはめよう。',
    relatedSlideId: 's3-2',
    payload: {
      kind: 'tree_build',
      rootLabel: '共犯関係を作る「余白」',
      branches: [
        { id: 'br-undecided', label: '① 未決定の余白', slotIds: ['sl-u1'] },
        { id: 'br-tsukkomi', label: '② ツッコミ代の余白', slotIds: ['sl-t1'] },
        { id: 'br-interpret', label: '③ 解釈・考察の余白', slotIds: ['sl-i1'] },
      ],
      cards: [
        { id: 'm-undecided', label: '次回挑戦する縛り内容を視聴者投票で決める' },
        { id: 'm-tsukkomi', label: 'あえて不器用な仮説を立てて視聴者に教えてもらう' },
        { id: 'm-interpret', label: '結末の背景をすべて説明せず二通りの見方を残す' },
      ],
    },
    correctAnswer: {
      'sl-u1': 'm-undecided',
      'sl-t1': 'm-tsukkomi',
      'sl-i1': 'm-interpret',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '3つの余白それぞれに具体的な仕掛け方があるんですね！これなら狙って作れそう！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '全問正解！企画のタイプに合わせて3つのうち1つか2つを組み込むだけで、視聴者の反応率が大きく変わるよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '特に初心者におすすめなのは「①未決定」と「②ツッコミ代」。誰でも参加しやすい温かい空気が作れるよ。',
      },
    ],
  },
  {
    id: 'd3-6',
    chapterId: 3,
    type: 'matrix_plot',
    title: '余白・対立軸の有効性診断',
    prompt: '2つの質問・お題案を、横軸「議論の余地（拮抗度）」×縦軸「参加ハードルの低さ」の4象限に配置しよう。',
    hint: '答えが1つに決まっていて参加しにくいものと、50:50で誰でも答えやすいものを区別しよう。',
    relatedSlideId: 's3-3',
    payload: {
      kind: 'matrix_plot',
      xAxisLeft: '結論が自明（議論なし）',
      xAxisRight: '意見が拮抗（50:50で議論）',
      yAxisTop: '参加ハードルが低い（5秒で回答）',
      yAxisBottom: '参加ハードルが高い（長文必須）',
      quadrants: [
        { id: 'q-easy-dry', title: '挨拶・確認止まり', subtitle: '低ハードル×自明' },
        { id: 'q-best', title: '祭り発生ゾーン', subtitle: '低ハードル×拮抗' },
        { id: 'q-worst', title: '無反応ゾーン', subtitle: '高ハードル×自明' },
        { id: 'q-deep', title: 'コア考察ゾーン', subtitle: '高ハードル×拮抗' },
      ],
      cases: [
        {
          id: 'qcase-1',
          label: '「堅実な守備ルートAと一発逆転の攻撃ルートB、あなたならどっちを選ぶ？番号だけ教えて！」',
          metricHint: '5秒で回答可×意見が割れる',
        },
        {
          id: 'qcase-2',
          label: '「このゲームで不正行為をするのと正々堂々遊ぶの、どちらが良いと思いますか？400字で述べてください」',
          metricHint: '長文必須×結論が自明',
        },
      ],
    },
    correctAnswer: {
      'qcase-1': 'q-best',
      'qcase-2': 'q-worst',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'ケース1が「祭り発生ゾーン」、ケース2が「無反応ゾーン」ですね！比較すると差がはっきり分かります！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'そう。大衆化を狙うなら、まずは「低ハードル×意見拮抗」の右上ゾーンに問いかけを設計するのがセオリーだよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '右下の「コア考察ゾーン」も濃いファンには有効だけど、最初の入口としてはまず右上を仕込むのが鉄則だね。',
      },
    ],
  },
];
