import type { SlideData } from '../../types';

export const SLIDES_CH4_TO_6: SlideData[] = [
  // ==================== 第4章：広報先行の作法（逆算設計） ====================
  {
    id: 's4-1',
    chapterId: 4,
    order: 13,
    title: '中身より先に「入口」を作る理由',
    keyMessage: '広報（タイトル・サムネ・告知）を先に固定し、そこに向けて中身を逆算制作すると手戻りがなくなる。',
    diagramType: 'timeline',
    diagramPayload: {
      kind: 'timeline',
      variant: 'reverse',
      steps: [
        {
          stepLabel: '起点（ゴール）',
          title: '1. 入口を確定する',
          detail: '「誰が思わずクリックするサムネ・30字タイトルか」を先に書く',
          accent: 'vpink',
        },
        {
          stepLabel: '逆算 Step 2',
          title: '2. 冒頭フックを設計',
          detail: '入口の期待を100%回収する冒頭15秒の構成を決める',
          accent: 'peridot',
        },
        {
          stepLabel: '逆算 Step 3',
          title: '3. 山場だけを絞る',
          detail: 'タイトルの約束を果たす必須シーンだけを本編に残す',
          accent: 'ultramarine',
        },
        {
          stepLabel: '着地（制作）',
          title: '4. 無駄なく制作する',
          detail: '入口と無関係な要素を削ぎ落とし制作工数も圧縮する',
          accent: 'gold',
        },
      ],
      caption: '「作ってから宣伝文を考える」のではなく「一番刺さる宣伝文から中身を逆算」する',
    },
    bulletPoints: [
      '中身から作ると「伝えたいことが5個ある」状態になり、結果として何も刺さらないタイトルになる',
      '先にサムネイルとタイトルを作る時点で魅力が弱ければ、企画自体の見直しを制作前に判断できる',
      '入口で約束したことと本編冒頭を直結させることで、クリック直後の離脱を防げる',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'question',
        message: '先にタイトルを決めたら、中身を作る自由度が減って窮屈になりませんか？',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'むしろ逆なんだ。ゴール（入口の約束）が決まることで「このシーンは本編に要らないな」と迷わず削れるようになるんだよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '映画の予告編を最初に作るようなものだね。予告編が面白くなければ、2時間の本編を作っても観てもらえないんだ。',
      },
    ],
  },
  {
    id: 's4-2',
    chapterId: 4,
    order: 14,
    title: '30文字タイトルとサムネイルの認知負荷',
    keyMessage: '視聴者がスマホ画面をスクロールして判断する時間は0.5秒。情報は「3要素・1メッセージ」に絞る。',
    diagramType: 'funnel',
    diagramPayload: {
      kind: 'funnel',
      variant: 'hierarchy',
      layers: [
        {
          label: '第1視線：視覚的違和感（サムネ画像）',
          detail: '構図・表情・ビフォーアフターの対比で指を止める',
          metric: '0.2秒で認識',
          widthPercent: 100,
          accent: 'vpink',
        },
        {
          label: '第2視線：サムネ内短文（3〜7文字）',
          detail: '画像の意味を一瞬で補強する極太キーワード（タイトルの重複はNG）',
          metric: '0.5秒で理解',
          widthPercent: 78,
          accent: 'peridot',
        },
        {
          label: '第3視線：30文字タイトル',
          detail: '「対象＋制約＋結末への疑問」を前半15文字に集約する',
          metric: '1.0秒でクリック判断',
          widthPercent: 56,
          accent: 'ultramarine',
        },
      ],
      caption: '画像・サムネ文字・タイトルで役割を分担させ、同じ言葉を重複させない',
    },
    bulletPoints: [
      'サムネに文字を15文字以上詰め込むと、スマホの小さな表示では読めず認知負荷が跳ね上がる',
      'サムネ文字とタイトルに同じフレーズを書くと情報枠を1つ無駄にするため、補完関係にする',
      'タイトル後半は省略される環境が多いため、最も強いフックは必ず先頭15文字以内に置く',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'question',
        message: '親切だと思って、サムネにルールも結果も全部文字で書いてしまっていました……。',
      },
      {
        guideId: 'ren',
        emotion: 'warn',
        message: '文字が多いほど「読むのが面倒」と脳が判断してスクロールされちゃうんだ。サムネ文字は最大7文字程度に抑えるのが鉄則だよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: 'サムネは「状況の1コマ」、サムネ文字は「感情や衝撃の一言」、タイトルは「具体的な企画条件」と役割を3分割すると見違えるよ。',
      },
    ],
  },
  {
    id: 's4-3',
    chapterId: 4,
    order: 15,
    title: '140字告知ポストの黄金比',
    keyMessage: '告知ポストは「結論フック40%：具体中身35%：行動誘導25%」の3層で構成する。',
    diagramType: 'formula',
    diagramPayload: {
      kind: 'formula',
      variant: 'ratio',
      ratioSegments: [
        {
          label: '1行目フック（興味・違和感）',
          percent: 40,
          example: '「常識を捨てて“攻撃カード0枚”で対戦したら、予想外の結末になった」',
          accent: 'vpink',
        },
        {
          label: '中身の価値・見どころ',
          percent: 35,
          example: '「序盤の絶望から相手の心理を突く逆転劇を10分に凝縮。あなたならどう戦う？」',
          accent: 'ultramarine',
        },
        {
          label: 'CTA・視聴メリット',
          percent: 25,
          example: '「本編は固定リンクから▼ 別の縛り案もリプで募集中！」',
          accent: 'peridot',
        },
      ],
      caption: '「新作公開しました！」だけの挨拶告知はスルーされる。1行目でスクロールを止める',
    },
    bulletPoints: [
      '「お知らせ：新しい企画を投稿しました」から始めるとタイムラインの最初の1行で読まれなくなる',
      '40%のフック部分で「何が異質なのか」「どんな感情が動くのか」を先に提示する',
      'テキスト系SNSでは画像や短尺プレビュー動画を添え、リンククリックの心理障壁を下げる',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'question',
        message: 'いつも「本日19時に新作公開しました！ぜひ見てください！」って書いてました……。',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '悪くはないけど、まだファンじゃない人には「見る理由」が伝わらないんだ。割合バーのように40%を「1行目のフック」に割くだけで反応が変わるよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: 'テキスト系SNSは「1行目が看板、2行目が立ち読み、3行目がレジへの案内」。挨拶は省いて最初から魅力を差し出そう。',
      },
    ],
  },
  {
    id: 's4-4',
    chapterId: 4,
    order: 16,
    title: 'クリック率とコメント率の役割分担',
    keyMessage: 'CTR（入口）が母数を広げ、維持率とコメント率（中身）がアルゴリズムの推奨を加速させる。',
    diagramType: 'funnel',
    diagramPayload: {
      kind: 'funnel',
      variant: 'funnel',
      layers: [
        {
          label: 'インプレッション（表示回数）',
          detail: 'プラットフォームが試しに露出させた人数',
          metric: '出発点',
          widthPercent: 100,
          accent: 'ultramarine',
        },
        {
          label: 'クリック率 / CTR（広報の成績）',
          detail: 'サムネ・タイトル・告知文の吸引力',
          metric: '目標の入口関門',
          widthPercent: 76,
          accent: 'vpink',
        },
        {
          label: '視聴維持率（企画の骨格）',
          detail: '冒頭フックと展開のテンポによる離脱防止',
          metric: '満足度の証明',
          widthPercent: 56,
          accent: 'peridot',
        },
        {
          label: 'コメント・共有率（大衆化エンジン）',
          detail: '余白とCTAが引き出した参加アクション',
          metric: '拡散ブースト',
          widthPercent: 38,
          accent: 'gold',
        },
      ],
      caption: '広報が機能しても中身が維持できなければ伸び止まり、中身が良くてもCTRが低ければ届かない',
    },
    bulletPoints: [
      'クリック率（CTR）は主に「広報（タイトル・サムネ）」の責任範囲',
      '維持率とコメント率は主に「企画（展開・余白・CTA）」の責任範囲',
      'ファネルのどこで急落しているかを見れば、次に直すべき箇所が1つに特定できる',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'ファネルで並べると、クリック率とコメント率が別々の役割を担っているのが一目で分かりますね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'そう。上流のCTRは「期待の翻訳」、下流のコメント率は「参加の余白」がそれぞれ担当しているんだ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '多くのプラットフォームの推薦アルゴリズムは「CTR×維持時間×反応率」の掛け算で次の露出を決める。1つが0だと全体が0になるから要注意だよ。',
      },
    ],
  },

  // ==================== 第5章：CTAと拡散導線の設計 ====================
  {
    id: 's5-1',
    chapterId: 5,
    order: 17,
    title: '「面白かった」で終わらせないCTAの型',
    keyMessage: '「コメントしてね」という漠然としたお願いではなく、迷わず動ける具体的な型を差し出す。',
    diagramType: 'table',
    diagramPayload: {
      kind: 'table',
      variant: 'standard',
      headers: ['CTAの型', '視聴者への問いかけ例', '心理効果・強み'],
      rows: [
        {
          label: '二択・多数決型',
          cells: ['「あなたはA派？B派？番号だけで教えて」', '考える負荷ゼロで回答率が高い'],
          highlight: 'peridot',
        },
        {
          label: '次回リクエスト型',
          cells: ['「次に試してほしい縛り条件を1つ募集！」', '継続視聴とオーナーシップを生む'],
          highlight: 'ultramarine',
        },
        {
          label: '自己投影・経験型',
          cells: ['「あなたが一番焦った失敗談はどれ？」', '長文コメントや共感の連鎖が起きる'],
          highlight: 'vpink',
        },
        {
          label: '役割分担・予想型',
          cells: ['「後半の逆転に気づいた人は何秒目か書いて」', '見返し再生と発見の自慢を促す'],
          highlight: 'gold',
        },
      ],
      caption: '「感想ください」は自由すぎて何も書けない。回答フォーマットを指定してあげるのが親切',
    },
    bulletPoints: [
      '「コメントやシェアお願いします！」という抽象的CTAは、視聴者が何を書けばいいか迷いスルーされる',
      '「1文字・単語だけで答えられる質問」にすると最初のコメントのハードルが劇的に下がる',
      'CTAは動画や記事の最後だけでなく、最も感情が動いた山場の直後に配置すると効果的',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'question',
        message: '最後に「高評価とコメントよろしくお願いします！」って毎回言っているのに、なかなか増えません……。',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '視聴者は「何を書けばいいか」を考えるのが一番面倒なんだ。表のように「AかBの数字だけ書いて」と選択肢を渡すと反応率が跳ね上がるよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '優秀な司会者は「今日の感想をどうぞ」とは言わず、「AとB、どっちが意外だったか手を挙げて！」と聞く。CTAも同じだよ。',
      },
    ],
  },
  {
    id: 's5-2',
    chapterId: 5,
    order: 18,
    title: '視聴者の心理ハードル別アクション階層',
    keyMessage: 'いきなり「拡散して」は重い。低ハードルな反応から段階的に深い参加へ階段を設計する。',
    diagramType: 'funnel',
    diagramPayload: {
      kind: 'funnel',
      variant: 'pyramid',
      layers: [
        {
          label: 'Level 4：模倣・二次創作（UGC）',
          detail: '自分のアカウントでルールを真似して投稿・アレンジする',
          metric: '最高熱量（拡散の核）',
          widthPercent: 40,
          accent: 'gold',
        },
        {
          label: 'Level 3：引用・他者への紹介（シェア）',
          detail: '一言コメントを添えて友人やフォロワーに広める',
          metric: '高ハードル（社会的評価）',
          widthPercent: 60,
          accent: 'vpink',
        },
        {
          label: 'Level 2：定型コメント・投票',
          detail: '二択への回答や感想を1行書き込む',
          metric: '中ハードル（5秒の参加）',
          widthPercent: 80,
          accent: 'peridot',
        },
        {
          label: 'Level 1：いいね・保存・クリック',
          detail: 'ワンタップで完結する非言語リアクション',
          metric: '最低ハードル（0.5秒）',
          widthPercent: 100,
          accent: 'ultramarine',
        },
      ],
      caption: '下の段（Level 1→2）で小さく参加した人ほど、上の段（Level 3→4）へ進みやすくなる',
    },
    bulletPoints: [
      'シェア（Level 3）は「自分のセンスとして他人に勧める」行為のため心理ハードルが高い',
      'まずはLevel 1〜2の軽い行動を踏ませることで「自分も参加した」という一貫性の心理が働く',
      '「保存したくなるまとめ図解」や「語りたくなる二択」など、各階層ごとに仕掛けを用意する',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'question',
        message: 'いきなり「ぜひ拡散（シェア）してください！」とお願いするのは逆効果なんですか？',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'まだ関係が浅い段階でピラミッドの頂上を求めても動けないんだ。まずは「AかBを選んでタップ」のようなLevel 1〜2を用意しよう。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '人間は「自分が少しでも関わったもの」を他人に紹介したくなる生き物。コメントで参加させてからシェア導線を見せるのが定石だよ。',
      },
    ],
  },
  {
    id: 's5-3',
    chapterId: 5,
    order: 19,
    title: 'UGC（二次創作・真似）を誘発する型配布',
    keyMessage: '視聴者が「自分でもやってみたい」と思った瞬間に使えるテンプレートを配ると、企画が勝手に増殖する。',
    diagramType: 'tree',
    diagramPayload: {
      kind: 'tree',
      variant: 'network',
      root: {
        label: 'オリジナル企画＋「使える型」の配布',
        sublabel: 'ルール画像・お題テンプレ・比較シート',
      },
      branches: [
        {
          id: 'u1',
          label: 'プレイヤー層が真似する',
          sublabel: '「同じ縛りで挑戦してみた」',
          accent: 'peridot',
          children: [
            { id: 'u1-1', label: '別結果・別ルートの投稿', sublabel: '「こっちの解法もあった！」' },
            { id: 'u1-2', label: '難易度アレンジ版の派生', sublabel: '「さらに条件を厳しくした」' },
          ],
        },
        {
          id: 'u2',
          label: '見る専層がコメント・画像で遊ぶ',
          sublabel: '「自分の診断結果・予想表」',
          accent: 'vpink',
          children: [
            { id: 'u2-1', label: '空欄テンプレへの記入投稿', sublabel: '「私ならこの4マスにする」' },
            { id: 'u2-2', label: '共通ハッシュタグでの集合', sublabel: 'タイムラインが祭り化する' },
          ],
        },
      ],
      caption: '「見て終わり」ではなく「遊ぶ道具（型）」を渡すことでUGC（ユーザー生成コンテンツ）が生まれる',
    },
    bulletPoints: [
      '「すごいけど自分には真似できない」ではなく「ルール表を借りれば今日自分もできる」が拡散する',
      '統一ハッシュタグや空欄シート画像・チェックリストを最初からセットで用意しておく',
      '発生したUGCを企画元が積極的に紹介・リアクションすることで、さらなる参入者を呼び込める',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'question',
        message: '自分の企画の型やテンプレートを配ったら、他の人に企画を取られちゃいませんか？',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'むしろ逆！型が広まるほど「元祖・本家」としての認知と検索が自分のところに集まって、巨大なムーブメントになるんだよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '遊びのルールそのものを配布できる企画は最強の広報装置。「真似しやすさ」を設計に組み込むと広告費ゼロで広がっていくよ。',
      },
    ],
  },
  {
    id: 's5-4',
    chapterId: 5,
    order: 20,
    title: 'プラットフォーム特性と導線の接続',
    keyMessage: 'メディアごとに役割が違う。「短尺で発見させ、本編で深く楽しませ、テキストSNSで議論させる」。',
    diagramType: 'table',
    diagramPayload: {
      kind: 'table',
      variant: 'swimlane',
      headers: ['主な役割', '強み・視聴者の姿勢', '最適なコンテンツと次への導線'],
      rows: [
        {
          label: '短尺動画系（発見レーン）',
          cells: ['受動的スクロール・新規リーチ最強', '30秒以内で山場や違和感を提示', '「結末と全編は本編へ」と誘導'],
          highlight: 'vpink',
        },
        {
          label: '長尺動画・記事系（没入レーン）',
          cells: ['能動的視聴・深いストーリー理解', '制約→工夫→逆転のドラマをじっくり体験', '「参加投票・型配布」を案内'],
          highlight: 'peridot',
        },
        {
          label: 'テキスト系SNS（議論・拡散レーン）',
          cells: ['即時性・引用・会話の連鎖', '二択投票・図解まとめ・UGCの共有', '「祭りの会場」として新規を呼び戻す'],
          highlight: 'ultramarine',
        },
      ],
      caption: '1つの企画を3つのレーンに最適化して接続すると、新規流入とファン定着が同時に回る',
    },
    bulletPoints: [
      '長尺の本編をそのままテキストSNSに貼るだけでは再生されにくい（プラットフォーム間の壁）',
      '短尺では「一番意外な15秒」だけを切り出し、背景説明を省いてフックに特化させる',
      'テキスト系SNSでは画像1枚で分かるまとめ図解や二択アンケートに変換して再放流する',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '全部のSNSに同じURLを貼るだけじゃダメなんですね！それぞれの得意分野に合わせて変換するんだ。',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'スイムレーン図の通り、短尺は「チラシ配り」、長尺は「本店の体験」、テキストSNSは「感想を語り合う広場」と役割分担させるのが効率的だよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '1本の企画から「本編1本＋短尺切り抜き2本＋図解ポスト1本」を最初からセットで設計しておくと、労力1.2倍で露出は5倍になるよ。',
      },
    ],
  },

  // ==================== 第6章：数値検証と改善ループ ====================
  {
    id: 's6-1',
    chapterId: 6,
    order: 21,
    title: '失敗の切り分け：広報の失敗 vs 企画の失敗',
    keyMessage: '伸びなかった原因を「入口（CTR）」と「中身（維持・反応率）」の4象限で切り分ければ迷わない。',
    diagramType: 'matrix',
    diagramPayload: {
      kind: 'matrix',
      variant: 'quadrant',
      xAxisLeft: '中身（維持・反応率）が低い',
      xAxisRight: '中身（維持・反応率）が高い',
      yAxisTop: '入口（CTR）が高い',
      yAxisBottom: '入口（CTR）が低い',
      quadrants: [
        {
          title: '① 企画・期待ギャップ型（釣り状態）',
          subtitle: 'クリックされるがすぐ離脱される',
          items: [
            '原因：サムネの期待を本編冒頭が裏切っている',
            '対策：冒頭15秒のテンポと導入を再構築する',
          ],
          accent: 'vpink',
        },
        {
          title: '② 勝ちパターン（スケール対象）',
          subtitle: '入口も中身も高水準で伸びる',
          items: [
            '状態：推薦アルゴリズムが自走する黄金帯',
            '対策：シリーズ化・型配布・他媒体展開を加速',
          ],
          accent: 'peridot',
        },
        {
          title: '③ 全面再設計型（撤退・刷新）',
          subtitle: 'クリックもされず見られもしない',
          items: [
            '原因：ターゲットの興味とルール構造の両方が弱い',
            '対策：掛け算の土台（既知要素）から見直す',
          ],
          accent: 'gold',
        },
        {
          title: '④ 広報の失敗（隠れた名作）',
          subtitle: '見た人の満足度は高いがクリックされない',
          items: [
            '原因：中身は面白いのにタイトル・サムネが地味',
            '対策：中身はいじらず、入口（30字＋画像）を差し替える',
          ],
          accent: 'ultramarine',
        },
      ],
      caption: '「全部ダメだった」と落ち込む前に4象限のどこにいるかプロットするだけで次の一手が決まる',
    },
    bulletPoints: [
      '「再生されない＝企画がつまらない」と決めつけて中身を捨ててしまうのが最大の損失',
      '維持率やコメント率が高いのにクリック率が低い場合（④）は、タイトルとサムネの差し替えだけで化ける',
      'クリック率が高いのにすぐ離脱される場合（①）は、広報は成功しているため本編の導入だけを直す',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'question',
        message: '数字が伸びなかった時、いつも「自分の企画センスがゼロだったんだ」と全部作り直していました……。',
      },
      {
        guideId: 'ren',
        emotion: 'warn',
        message: 'それはもったいない！④「隠れた名作」のケースなら、中身はそのままにタイトルとサムネを変えるだけで一気に伸びることが多いんだ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '医者の診断と同じで、「どこが痛いか」を切り分けずに薬を出してはいけない。この4象限はクリエイターの聴診器だね。',
      },
    ],
  },
  {
    id: 's6-2',
    chapterId: 6,
    order: 22,
    title: '見るべきKPIと無視していい指標',
    keyMessage: '「コントロール可能で次の行動につながる指標」だけを追い、総再生数だけの虚栄指標に振り回されない。',
    diagramType: 'tree',
    diagramPayload: {
      kind: 'tree',
      variant: 'hierarchy',
      root: {
        label: '企画・広報の改善KPIツリー',
        sublabel: '次の修正アクションに直結する指標を見極める',
      },
      branches: [
        {
          id: 'k1',
          label: '追うべき指標（改善できるKPI）',
          sublabel: '構造のどこを直すか教えてくれる',
          accent: 'peridot',
          children: [
            { id: 'k1-1', label: 'クリック率（CTR）', sublabel: 'サムネ・タイトルの吸引力' },
            { id: 'k1-2', label: '冒頭30秒維持率', sublabel: '入口と本編の一致度' },
            { id: 'k1-3', label: 'コメント・保存・共有率', sublabel: '余白とCTAの有効性' },
          ],
        },
        {
          id: 'k2',
          label: '参考程度・無視していい指標',
          sublabel: '単体では次の打ち手が見えない',
          accent: 'vpink',
          children: [
            { id: 'k2-1', label: '単純な総再生数・フォロワー数', sublabel: '時期や外部要因に左右される結果指標' },
            { id: 'k2-2', label: '他人のバズとの表面比較', sublabel: '前提の母数や文脈が違うため再現不可' },
          ],
        },
      ],
      caption: '「結果指標（再生数）」ではなく「先行・構造指標（率）」を見ると改善点が浮かび上がる',
    },
    bulletPoints: [
      'フォロワー数や単純な再生数（実数）は外部運にも左右され、それだけ見ても直し方が分からない',
      '「クリック率」「冒頭維持率」「コメント率（反応÷再生）」の3つの割合指標を定点観測する',
      '数字が落ちた時は「どの率が目標を下回ったか」だけを見れば感情的に落ち込まずに済む',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'question',
        message: '毎日アクセスして「総再生数」や「フォロワー数」ばかり見て一喜一憂してしまいます……。',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '実数は天気みたいなもの。見るべきは「CTR（入口）」「冒頭維持率（導入）」「コメント率（参加）」の3つの率だよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '「なぜ伸びたか」「なぜ止まったか」を説明できない指標は、見ていても時間を奪うだけ。次のアクションに繋がる数字だけを味方にしよう。',
      },
    ],
  },
  {
    id: 's6-3',
    chapterId: 6,
    order: 23,
    title: '小さく試して高速で回す検証サイクル',
    keyMessage: '100時間かけて1本の超大作を出すより、10分の1のコストで3パターンの仮説を検証する。',
    diagramType: 'timeline',
    diagramPayload: {
      kind: 'timeline',
      variant: 'forward',
      steps: [
        {
          stepLabel: 'Step 1（軽量仮説）',
          title: '短尺・テキストで事前テスト',
          detail: '企画の核（コンセプトや二択）だけを140字や30秒で先出し',
          accent: 'ultramarine',
        },
        {
          stepLabel: 'Step 2（反応確認）',
          title: '初期シグナルを計測',
          detail: '保存率・コメントの熱量から「手応えあり」を見極める',
          accent: 'vpink',
        },
        {
          stepLabel: 'Step 3（本投資）',
          title: '当たり仮説だけ本編化',
          detail: '反応が良かったテーマにだけ時間と制作コストを集中投下',
          accent: 'peridot',
        },
        {
          stepLabel: 'Step 4（横展開）',
          title: '型として資産化・再配分',
          detail: '成功した縛りやCTAを別ジャンルにも転用して打率を維持',
          accent: 'gold',
        },
      ],
      caption: '「全部作って世に出す」前に「最小の入口」で市場の反応を見るのが低リスク検証の極意',
    },
    bulletPoints: [
      '大作を1本作って外れると、精神的ダメージもコストの損失も大きく継続できなくなる',
      'まずはテキストSNSの二択投稿や30秒の試作で「そもそも人が興味を持つ題か」を検証する',
      '反応の良かった仮説だけを長尺化・シリーズ化することで、実質的な勝率を大幅に高められる',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'なるほど！いきなり大掛かりな企画を作る前に、SNSの投稿や短い動画で「面白がられるか」をテストできるんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'そう。小さなプロトタイプで反応を見て、当たった芽だけに水をやるイメージだね。これなら失敗のダメージも最小限で済むよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: 'ヒットメーカーに見える人ほど、裏では小さな実験を何十回も高速で回して、反応があったものだけを表舞台で大きく育てているんだ。',
      },
    ],
  },
  {
    id: 's6-4',
    chapterId: 6,
    order: 24,
    title: '企画・広報マスターチェックリスト',
    keyMessage: '公開前に「6つの構造軸」を点検し、1つでも欠けていれば公開前に補強する。',
    diagramType: 'formula',
    diagramPayload: {
      kind: 'formula',
      variant: 'radar',
      radarAxes: [
        {
          axis: '1. 既知の土台',
          score: 90,
          checklist: '元ルールは初見が3秒で理解できる定番か？',
        },
        {
          axis: '2. ズラし・制約',
          score: 85,
          checklist: '縛りは1〜2個に絞られ、ドラマを生むか？',
        },
        {
          axis: '3. 入口（広報）',
          score: 95,
          checklist: '30字タイトルとサムネ7文字で魅力が伝わるか？',
        },
        {
          axis: '4. 参加の余白',
          score: 85,
          checklist: '視聴者が口出し・予想できる30%の隙間があるか？',
        },
        {
          axis: '5. 具体的CTA',
          score: 90,
          checklist: '二択など5秒で答えられる行動導線があるか？',
        },
        {
          axis: '6. 検証設計',
          score: 80,
          checklist: 'CTR・維持率・反応率のどこを見るか決めたか？',
        },
      ],
      caption: '全6章のメソッドを凝縮した「公開前6軸チェック」。1軸が0点にならないようバランスを整える',
    },
    bulletPoints: [
      '1つだけ100点でも、別の軸（例：入口やCTA）が0点だと企画全体の拡散力が止まる',
      '公開前の最終確認として6軸を見直すことで、致命的な「作り損」や「伝え漏れ」を防げる',
      'この6軸は企画の事前設計だけでなく、公開後の振り返りテンプレートとしても機能する',
    ],
    dialogues: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '第1章から第6章までの学びが、この6角形のレーダーチャート1枚に全部つながりました！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '企画を作る前にこの6軸をチェックリストとして使えば、もう「何から手を付ければいいか分からない」と迷うことはなくなるよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: 'お疲れさま！知識は使って初めて力になる。次は実践ドリルで思考の型を体に染み込ませて、ぜひ自分だけの企画を形にしてみてね。',
      },
    ],
  },
];
