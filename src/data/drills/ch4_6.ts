import type { DrillQuestion } from '../../types';

export const DRILLS_CH4_TO_6: DrillQuestion[] = [
  // ==================== 第4章（6問：6形式すべて網羅） ====================
  {
    id: 'd4-1',
    chapterId: 4,
    type: 'single_choice',
    title: 'サムネ文字と30文字タイトルの役割分担',
    prompt: 'スマホでの視認性（認知負荷）を下げるための「サムネイル内文字」と「タイトル」の正しい組み合わせはどれか？',
    hint: '重複を避け、サムネ文字は極力短く、タイトルは前半15文字に結論のフックを置く！',
    relatedSlideId: 's4-2',
    payload: {
      kind: 'single_choice',
      multiSelect: false,
      options: [
        {
          id: 'opt-1',
          label: 'サムネにタイトルと全く同じ30文字をそのまま大きく表示する',
        },
        {
          id: 'opt-2',
          label: 'サムネ文字は「衝撃・感情の一言（3〜7文字）」に絞り、タイトル前半で「条件＋疑問」を補完する',
        },
        {
          id: 'opt-3',
          label: 'サムネにルールの詳細説明と全結末を5行の文章で記載する',
        },
        {
          id: 'opt-4',
          label: 'タイトルの最初の20文字を挨拶とシリーズ番号だけにして、最後に核心を書く',
        },
      ],
    },
    correctAnswer: ['opt-2'],
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'サムネ文字とタイトルで同じ言葉を繰り返すと、せっかくの枠を1つ無駄にしちゃうんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '正解。サムネ画像（状況）＋サムネ文字（3〜7文字の感情）＋タイトル（具体条件）の3点セットで補完し合うのがベストだよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: 'スマホ画面のタイムラインは想像以上に小さい。パッと見で読める文字数に削ぎ落とすだけでクリック率は大きく変わるんだ。',
      },
    ],
  },
  {
    id: 'd4-2',
    chapterId: 4,
    type: 'fill_blank',
    title: '140字告知ポストの黄金比率',
    prompt: 'テキスト系SNSで思わずスクロールを止めてクリックしたくなる140字告知ポストの構成比率を完成させよう。',
    hint: '40%・35%・25%の3つのブロックがそれぞれ何を担うか当てはめよう。',
    relatedSlideId: 's4-3',
    payload: {
      kind: 'fill_blank',
      segments: [
        { type: 'text', text: '告知ポストは冒頭40%を' },
        { type: 'blank', slotId: 'p1', hintLabel: '1行目の役割' },
        { type: 'text', text: 'に使い、中盤35%で' },
        { type: 'blank', slotId: 'p2', hintLabel: '2行目の役割' },
        { type: 'text', text: 'を伝え、最後の25%に' },
        { type: 'blank', slotId: 'p3', hintLabel: '3行目の役割' },
        { type: 'text', text: 'を置く。' },
      ],
      chips: [
        { id: 'pc-hook', label: '違和感・結論フック' },
        { id: 'pc-value', label: '中身の見どころと問いかけ' },
        { id: 'pc-cta', label: '視聴導線とCTA' },
        { id: 'pc-greet', label: '長文の近況報告と挨拶' },
      ],
    },
    correctAnswer: {
      p1: 'pc-hook',
      p2: 'pc-value',
      p3: 'pc-cta',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '「本日公開しました！」の挨拶を削って、1行目からフックを入れるのが黄金比なんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'その通り。読者が「おっ、何それ？」と思ってから初めて中身の価値とリンクに目が向くんだよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '1行目でスクロールを止められなければ、残りの100文字は存在しないのと同じ。冒頭40%に全力を注ごう。',
      },
    ],
  },
  {
    id: 'd4-3',
    chapterId: 4,
    type: 'ordering',
    title: '広報先行（逆算設計）の制作手順',
    prompt: '「入口を先に作って中身を逆算する」広報先行アプローチの正しい手順を上から順に並べよう。',
    hint: '最初に「タイトル・サムネ」を固定し、それに合わせて冒頭や本編シーンを絞り込む！',
    relatedSlideId: 's4-1',
    payload: {
      kind: 'ordering',
      direction: 'vertical',
      items: [
        { id: 'rev-3', label: '山場の選定：タイトルの約束を果たす必須シーンだけを本編に残す' },
        { id: 'rev-1', label: '入口の確定：クリックされるサムネと30字タイトルを先に決める' },
        { id: 'rev-4', label: '本編の制作：入口と無関係な要素を削ぎ落として効率よく作る' },
        { id: 'rev-2', label: '冒頭フック設計：入口の期待を100%回収する冒頭15秒を組み立てる' },
      ],
    },
    correctAnswer: ['rev-1', 'rev-2', 'rev-3', 'rev-4'],
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'タイトルを先に決めることで、冒頭フックも本編のシーンも迷わず決まっていくんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'そう。逆算設計をすると「せっかく長時間かけて作ったのにタイトルに書けないシーン」という無駄が消えるよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: 'もしステップ1で魅力的なタイトルが思いつかないなら、その企画は作る前に改良すべきというサインになるんだ。',
      },
    ],
  },
  {
    id: 'd4-4',
    chapterId: 4,
    type: 'inclusion',
    title: '入口指標（広報）と中身指標（企画）の切り分け',
    prompt: 'ファネルの各指標と改善対象を「広報（入口）の担当」と「企画（中身）の担当」に仕分けよう。',
    hint: 'クリックする前が広報、クリックした後の体験が企画！',
    relatedSlideId: 's4-4',
    payload: {
      kind: 'inclusion',
      zones: [
        { id: 'z-gate', title: '広報（入口）の担当', description: 'クリック前の期待値形成', accent: 'vpink' },
        { id: 'z-core', title: '企画（中身）の担当', description: 'クリック後の維持と参加誘導', accent: 'peridot' },
      ],
      cards: [
        { id: 'gc-1', label: 'クリック率（CTR）の改善' },
        { id: 'gc-2', label: '冒頭30秒の視聴維持率向上' },
        { id: 'gc-3', label: '140字告知ポストの1行目フック修正' },
        { id: 'gc-4', label: '余白とCTAによるコメント率向上' },
      ],
    },
    correctAnswer: {
      'gc-1': 'z-gate',
      'gc-3': 'z-gate',
      'gc-2': 'z-core',
      'gc-4': 'z-core',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'クリック前が「広報」、クリック後の維持とコメントが「企画」なんですね！すっきりしました！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '役割が明確に分かれているから、数値が落ちた時にどちらを直すべきか一目で判断できるんだよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: 'この境界線を持っておくだけで、企画レビューや振り返り会議の精度が劇的に上がるよ。',
      },
    ],
  },
  {
    id: 'd4-5',
    chapterId: 4,
    type: 'tree_build',
    title: '認知負荷を下げる視線誘導ツリー',
    prompt: '視聴者が0.5秒でクリックを決めるための「3つの視線ステップ」をツリーに配置しよう。',
    hint: '絵（画像）→ 短い文字 → タイトルの順で情報が目に入る！',
    relatedSlideId: 's4-2',
    payload: {
      kind: 'tree_build',
      rootLabel: '0.5秒で理解される入口構造',
      branches: [
        { id: 'v-1', label: '第1視線（0.2秒）', slotIds: ['vs-1'] },
        { id: 'v-2', label: '第2視線（0.5秒）', slotIds: ['vs-2'] },
        { id: 'v-3', label: '第3視線（1.0秒）', slotIds: ['vs-3'] },
      ],
      cards: [
        { id: 'vc-img', label: '構図・対比など視覚的違和感のあるサムネ画像' },
        { id: 'vc-short', label: '画像の感情を補強する3〜7文字の極太サムネ文字' },
        { id: 'vc-title', label: '「対象＋制約＋疑問」を前半に置いた30文字タイトル' },
      ],
    },
    correctAnswer: {
      'vs-1': 'vc-img',
      'vs-2': 'vc-short',
      'vs-3': 'vc-title',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '人間の目は最初に「画像」、次に「大きな数文字」、最後に「タイトル」を読むんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '完璧！第1視線で指を止めさせられなければ、タイトルを読んでもらうことすらできないんだ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '作ったサムネは必ずスマホサイズくらい小さく縮小して、0.5秒だけ見て何が起きているか伝わるかテストしよう。',
      },
    ],
  },
  {
    id: 'd4-6',
    chapterId: 4,
    type: 'matrix_plot',
    title: 'タイトル・サムネ表現の認知負荷診断',
    prompt: '2つの入口案を「情報量の適切さ（認知負荷）」×「期待の伝わりやすさ」の4象限に配置しよう。',
    hint: '情報を詰め込みすぎた案と、3要素が整理された案を見分けよう。',
    relatedSlideId: 's4-2',
    payload: {
      kind: 'matrix_plot',
      xAxisLeft: '情報過多・重複（認知負荷高）',
      xAxisRight: '3要素に整理（認知負荷低）',
      yAxisTop: '期待と違和感が明確',
      yAxisBottom: '何をやるか曖昧',
      quadrants: [
        { id: 'q-noisy', title: 'ごちゃごちゃ案', subtitle: '伝わるが読みにくい' },
        { id: 'q-ideal', title: '即クリック理想案', subtitle: '一瞬で意味が刺さる' },
        { id: 'q-bad', title: 'スルー確定案', subtitle: '重くて意味不明' },
        { id: 'q-plain', title: 'あっさり無難案', subtitle: '軽いがフック不足' },
      ],
      cases: [
        {
          id: 'tcase-1',
          label: 'サムネ：「攻撃0枚！？」＋画像：ピンチの盤面／タイトル：「攻撃カード0枚で定番対戦に挑んだら衝撃の結末に」',
          metricHint: '3要素分担・重複なし',
        },
        {
          id: 'tcase-2',
          label: 'サムネに25文字の細かいルール説明を書き、タイトルにも同じ文章をそのまま並べて後半が切れている案',
          metricHint: '文字過多・タイトル重複',
        },
      ],
    },
    correctAnswer: {
      'tcase-1': 'q-ideal',
      'tcase-2': 'q-bad',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'ケース1は「即クリック理想案」、文字を詰め込みすぎたケース2は「スルー確定案」ですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'そう。伝える情報を減らすほど、結果的に伝わる情報量は増えるという逆転現象が起きるんだよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '「これも説明しなきゃ」と不安になって文字を足すのをグッと堪えるのが、良い入口を作るコツだね。',
      },
    ],
  },

  // ==================== 第5章（6問：6形式すべて網羅） ====================
  {
    id: 'd5-1',
    chapterId: 5,
    type: 'single_choice',
    title: '最も反応率が高いCTA（行動喚起）の型',
    prompt: 'まだファンになっていない初見の視聴者から、最初のコメントを引き出すために最も効果的なCTAはどれか？',
    hint: '視聴者が「何を書けばいいか考える負荷」が一番小さいものを選ぼう。',
    relatedSlideId: 's5-1',
    payload: {
      kind: 'single_choice',
      multiSelect: false,
      options: [
        {
          id: 'opt-a',
          label: '「面白いと思ったら長文で熱い感想をぜひコメント欄に書いてください！」',
        },
        {
          id: 'opt-b',
          label: '「あなたが応援したいのはAルート？Bルート？コメント欄にAかBだけ書いてね」',
        },
        {
          id: 'opt-c',
          label: '「高評価・コメント・拡散・ブックマークのすべてをお願いします！」',
        },
        {
          id: 'opt-d',
          label: 'CTAを一切入れず、視聴者が自発的にコメントしたくなるのを待つ',
        },
      ],
    },
    correctAnswer: ['opt-b'],
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '「AかBだけ書いてね」なら、1秒で答えられるからコメントしやすいですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '正解。思考負荷と入力の手間を極限まで下げた「二択・多数決型」が初見層には一番効くんだ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: 'お願いは「1回につき1つ」に絞るのが鉄則。選択肢を4つも並べると人は結局どれも選ばなくなるよ。',
      },
    ],
  },
  {
    id: 'd5-2',
    chapterId: 5,
    type: 'fill_blank',
    title: 'UGC（二次創作・真似）を誘発する仕掛け',
    prompt: '視聴者が自分のアカウントで企画を真似したくなるUGC誘発メカニズムの穴埋めを完成させよう。',
    hint: '「見るだけ」から「真似できる道具」を渡す発想がポイント！',
    relatedSlideId: 's5-3',
    payload: {
      kind: 'fill_blank',
      segments: [
        { type: 'text', text: 'UGCを広げるには、すごい結果を見せるだけでなく視聴者がそのまま使える' },
        { type: 'blank', slotId: 'u1', hintLabel: '配布するもの' },
        { type: 'text', text: 'と統一の' },
        { type: 'blank', slotId: 'u2', hintLabel: '集合場所' },
        { type: 'text', text: 'を用意し、投稿された作品を企画元が' },
        { type: 'blank', slotId: 'u3', hintLabel: '企画元の動き' },
        { type: 'text', text: 'することで連鎖が加速する。' },
      ],
      chips: [
        { id: 'uc-tmpl', label: '型・テンプレート画像' },
        { id: 'uc-tag', label: '専用ハッシュタグ' },
        { id: 'uc-pick', label: '紹介・リアクション' },
        { id: 'uc-ban', label: '模倣の全面禁止' },
      ],
    },
    correctAnswer: {
      u1: 'uc-tmpl',
      u2: 'uc-tag',
      u3: 'uc-pick',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '型（テンプレート）とハッシュタグを配って、企画元が紹介してあげることで輪が広がるんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'その通り。模倣されるほど本家の影響力が大きくなるのがUGC型の強みだよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '「空欄シート」や「チェックリスト」を1枚添えてあげるだけで、見る専の視聴者も一気に発信者側に回りやすくなるよ。',
      },
    ],
  },
  {
    id: 'd5-3',
    chapterId: 5,
    type: 'ordering',
    title: '心理ハードル別アクション階層の設計',
    prompt: '視聴者の心理ハードルが「最も低い（下段）」ものから「最も高い（頂点）」ものへ、下から上（1→4）の順になるよう並べよう。',
    hint: 'ワンタップ → 1行コメント → 他人への紹介 → 自分で真似して投稿！',
    relatedSlideId: 's5-2',
    payload: {
      kind: 'ordering',
      direction: 'vertical',
      items: [
        { id: 'lv-3', label: 'Level 3：引用・シェア（一言添えて他人に紹介する）' },
        { id: 'lv-1', label: 'Level 1：いいね・保存（ワンタップの非言語反応）' },
        { id: 'lv-4', label: 'Level 4：模倣・二次創作（自分で同じルールを真似して投稿する）' },
        { id: 'lv-2', label: 'Level 2：定型コメント・投票（二択に答えて書き込む）' },
      ],
    },
    correctAnswer: ['lv-1', 'lv-2', 'lv-3', 'lv-4'],
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'いいね・保存 → 定型コメント → シェア → 模倣の階段になっているんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'そう。まずはLevel 1や2で小さく参加してもらうことで、Level 3や4への心理障壁を下げられるんだ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '最初から頂上のLevel 4だけを狙うのではなく、1〜4まで全階層の受け皿を用意しておくのが盤石な設計だよ。',
      },
    ],
  },
  {
    id: 'd5-4',
    chapterId: 5,
    type: 'inclusion',
    title: 'プラットフォーム別の役割・コンテンツ仕分け',
    prompt: '3つの施策を「短尺動画系（発見）」「長尺動画・記事系（没入）」「テキスト系SNS（議論）」の適切なレーンに仕分けよう。',
    hint: 'スライド20のスイムレーン図を参考に、各媒体の強みとマッチさせよう。',
    relatedSlideId: 's5-4',
    payload: {
      kind: 'inclusion',
      zones: [
        { id: 'lane-short', title: '短尺動画系（発見レーン）', description: '新規リーチとフック特化', accent: 'vpink' },
        { id: 'lane-long', title: '長尺・記事系（没入レーン）', description: 'ドラマと山場の体験', accent: 'peridot' },
        { id: 'lane-text', title: 'テキスト系SNS（議論レーン）', description: '会話・投票・型配布', accent: 'ultramarine' },
      ],
      cards: [
        { id: 'pl-1', label: '背景説明を省き「一番衝撃的な15秒」だけを切り出した縦型フック' },
        { id: 'pl-2', label: '制約から逆転勝利までの10分間のストーリー本編' },
        { id: 'pl-3', label: '二択アンケートと1枚図解のセット投稿' },
      ],
    },
    correctAnswer: {
      'pl-1': 'lane-short',
      'pl-2': 'lane-long',
      'pl-3': 'lane-text',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'それぞれの媒体が得意な役割にピタッとはまりました！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '短尺で見つけて、本編でファンになり、テキストSNSで語り合う——この3レーンの接続が大衆化のベルトコンベアになるよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '1つの企画を作ったら、最初からこの3レーン分の変換素材を同時に切り出しておくと運用がとても楽になるよ。',
      },
    ],
  },
  {
    id: 'd5-5',
    chapterId: 5,
    type: 'tree_build',
    title: 'UGC拡散ネットワークの枝分け構築',
    prompt: '「型配布によるUGC拡散」が「プレイヤー層」と「見る専層」のそれぞれでどう広がるかツリーを構築しよう。',
    hint: '実際に遊ぶ人向けの動きと、画像やコメントで参加する人向けの動きを分けよう。',
    relatedSlideId: 's5-3',
    payload: {
      kind: 'tree_build',
      rootLabel: '型配布によるUGC拡散',
      branches: [
        { id: 'br-player', label: 'プレイヤー層への波及', slotIds: ['ug-p1', 'ug-p2'] },
        { id: 'br-viewer', label: '見る専層への波及', slotIds: ['ug-v1', 'ug-v2'] },
      ],
      cards: [
        { id: 'ug-c1', label: '同じ縛り条件で別ルートのクリアに挑戦投稿' },
        { id: 'ug-c2', label: 'さらに条件を厳しくしたアレンジ版ルールを発案' },
        { id: 'ug-c3', label: '配布された空欄シート画像に自分の予想を記入して投稿' },
        { id: 'ug-c4', label: '共通ハッシュタグに集まって他人の回答と盛り上がる' },
      ],
    },
    correctAnswer: {
      'ug-p1': 'ug-c1',
      'ug-p2': 'ug-c2',
      'ug-v1': 'ug-c3',
      'ug-v2': 'ug-c4',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'プレイヤーだけじゃなく、見る専の人も「空欄シート記入」や「タグ観戦」で参加できるんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'そう！市場の9割は見る専層だから、見る専でも遊べる型を配れると拡散の規模が一桁変わるんだよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '「見る専が参加できる余地」まで設計できて初めて、本当の意味での大衆化企画になるんだ。',
      },
    ],
  },
  {
    id: 'd5-6',
    chapterId: 5,
    type: 'matrix_plot',
    title: 'CTAの負荷・効果マッピング',
    prompt: '2つのCTAフレーズを、横軸「回答の具体性（迷わなさ）」×縦軸「心理ハードルの低さ」の4象限に配置しよう。',
    hint: '抽象的で重いお願いと、具体的で5秒で答えられる問いかけを見分けよう。',
    relatedSlideId: 's5-1',
    payload: {
      kind: 'matrix_plot',
      xAxisLeft: '抽象的（何を書くか迷う）',
      xAxisRight: '具体的（フォーマット指定）',
      yAxisTop: '心理ハードル低（即答可）',
      yAxisBottom: '心理ハードル高（手間大）',
      quadrants: [
        { id: 'q-vague', title: 'スルーされがち', subtitle: '低負荷だが曖昧' },
        { id: 'q-gold', title: '高反応CTAゾーン', subtitle: '低負荷×具体的' },
        { id: 'q-heavy', title: '誰も動かないゾーン', subtitle: '高負荷×曖昧' },
        { id: 'q-core', title: '熱心なファン向け', subtitle: '高負荷×具体的' },
      ],
      cases: [
        {
          id: 'cta-1',
          label: '「後半の逆転シーン、何秒目に気づいたか数字だけコメント欄で教えて！」',
          metricHint: 'フォーマット指定×即答可',
        },
        {
          id: 'cta-2',
          label: '「この動画全体の構成について詳細な改善点と感想をたくさん書いてシェアしてね！」',
          metricHint: '抽象的×手間が大きい',
        },
      ],
    },
    correctAnswer: {
      'cta-1': 'q-gold',
      'cta-2': 'q-heavy',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '「何秒目か数字だけ教えて！」なら見返しながらすぐ書けちゃいますね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'そう！見返し再生が増えて維持率も上がり、コメント率も伸びる一石二鳥のCTAだよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: 'CTAを考える時は「視聴者がスマホの親指を何回タップしたら完了するか」を数えてみるといいよ。',
      },
    ],
  },

  // ==================== 第6章（6問：6形式すべて網羅） ====================
  {
    id: 'd6-1',
    chapterId: 6,
    type: 'single_choice',
    title: '追うべき指標と虚栄指標の見極め',
    prompt: '次の指標のうち、企画や広報の「どこを直すべきか」を判断するうえで優先的に追うべき「改善に直結する指標」をすべて選ぼう（複数選択）。',
    hint: '単なる実数ではなく、各ステップの通過率（割合）を表す指標を選ぼう！',
    relatedSlideId: 's6-2',
    payload: {
      kind: 'single_choice',
      multiSelect: true,
      options: [
        {
          id: 'kpi-ctr',
          label: 'クリック率（CTR）：入口（サムネ・タイトル）の成績',
        },
        {
          id: 'kpi-ret',
          label: '冒頭30秒の視聴維持率：期待と中身の一致度',
        },
        {
          id: 'kpi-cmt',
          label: 'コメント・保存率：余白とCTAの有効性',
        },
        {
          id: 'kpi-vanity',
          label: '他人のアカウントの総フォロワー数との表面比較',
        },
      ],
    },
    correctAnswer: ['kpi-ctr', 'kpi-ret', 'kpi-cmt'],
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: 'CTR・冒頭維持率・コメント率の3つを見れば、どこを直せばいいか全部見えてくるんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '正解！他人との表面比較は前提条件が違うから、自分の過去の「率」と比べるのが一番正確だよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: 'この3つの率を毎回メモしておくだけで、半年後には「自分の勝ちパターンの方程式」が手に入るよ。',
      },
    ],
  },
  {
    id: 'd6-2',
    chapterId: 6,
    type: 'fill_blank',
    title: '「隠れた名作」を見つけた時の処方箋',
    prompt: 'クリック率は低いのに見た人の維持率・コメント率が高い状態（広報の失敗）に対する正しい改善文を完成させよう。',
    hint: '中身はすでに優秀なので、作り直すべきでない部分と変えるべき部分を明確に！',
    relatedSlideId: 's6-1',
    payload: {
      kind: 'fill_blank',
      segments: [
        { type: 'text', text: '維持率とコメント率が高くCTRだけが低い場合は「' },
        { type: 'blank', slotId: 'fix1', hintLabel: '診断結果' },
        { type: 'text', text: '」の状態であるため、' },
        { type: 'blank', slotId: 'fix2', hintLabel: '変えない部分' },
        { type: 'text', text: 'は捨てずに維持し、' },
        { type: 'blank', slotId: 'fix3', hintLabel: '差し替える部分' },
        { type: 'text', text: 'を改善する。' },
      ],
      chips: [
        { id: 'fx-hidden', label: '広報の失敗（隠れた名作）' },
        { id: 'fx-body', label: '企画の本編内容' },
        { id: 'fx-gate', label: 'タイトルとサムネイル' },
        { id: 'fx-all', label: '企画すべてを最初から作り直す' },
      ],
    },
    correctAnswer: {
      fix1: 'fx-hidden',
      fix2: 'fx-body',
      fix3: 'fx-gate',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '中身が良かったのに捨ててしまうのが一番もったいないんでしたね！入口だけを差し替えるんだ！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'その通り。多くのプラットフォームでは公開後でもタイトルやサムネイルの差し替えテストが可能だから、すぐ実践できるよ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: 'タイトルを変えただけで過去の作品が突然伸び始める現象は、現場では日常茶飯事だよ。',
      },
    ],
  },
  {
    id: 'd6-3',
    chapterId: 6,
    type: 'ordering',
    title: '低リスク高速検証サイクルの順序',
    prompt: '大作を作って大外れするのを防ぐ「小さく試して高速で回す検証サイクル」を正しい順序に並べよう。',
    hint: '軽量テスト → シグナル計測 → 当たり仮説の本編化 → 型として横展開！',
    relatedSlideId: 's6-3',
    payload: {
      kind: 'ordering',
      direction: 'vertical',
      items: [
        { id: 'cy-3', label: '本投資：反応が良かった仮説だけにコストを投じて本編化' },
        { id: 'cy-1', label: '軽量仮説：140字や30秒の短尺で企画の核だけをテスト投稿' },
        { id: 'cy-4', label: '横展開：成功した縛りやCTAを別ジャンルへ資産転用' },
        { id: 'cy-2', label: '反応確認：保存率やコメント熱量などの初期シグナルを計測' },
      ],
    },
    correctAnswer: ['cy-1', 'cy-2', 'cy-3', 'cy-4'],
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '小さなテストで手応えを確認してから本編に時間を使うなら、失敗してもダメージが小さいですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'そう。しかも反応が悪かったら本編を作る前に修正できるから、時間効率も圧倒的に良いんだ。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '継続できる人の共通点は「打席に立つ回数が多いこと」。1打席のコストを下げれば、誰でも打率を上げられるよ。',
      },
    ],
  },
  {
    id: 'd6-4',
    chapterId: 6,
    type: 'inclusion',
    title: 'KPIの優先度仕分け（追う指標 vs 惑わされない指標）',
    prompt: '4つの指標を「構造改善のために追うKPI」と「単体では打ち手が見えない参考指標」に仕分けよう。',
    hint: '「率」で表される行動指標と、外部環境に左右される結果指標を分けよう。',
    relatedSlideId: 's6-2',
    payload: {
      kind: 'inclusion',
      zones: [
        { id: 'z-action-kpi', title: '追うべき構造KPI', description: '改善箇所を特定できる割合指標', accent: 'peridot' },
        { id: 'z-ignore-kpi', title: '参考程度・虚栄指標', description: '単体では直し方が分からない指標', accent: 'vpink' },
      ],
      cards: [
        { id: 'kp-1', label: 'インプレッションに対するクリック率（CTR）' },
        { id: 'kp-2', label: '他者のバズ動画との総再生数の表面比較' },
        { id: 'kp-3', label: '再生数に対する保存・コメント率' },
        { id: 'kp-4', label: '運や時期に左右されるフォロワー数の増減のみ' },
      ],
    },
    correctAnswer: {
      'kp-1': 'z-action-kpi',
      'kp-3': 'z-action-kpi',
      'kp-2': 'z-ignore-kpi',
      'kp-4': 'z-ignore-kpi',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '総再生数やフォロワー数だけを見て落ち込む必要はなくなるんですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: 'その通り。CTRと保存・コメント率という自分の手で動かせる数字に集中しよう。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '構造KPIを改善し続けていれば、総再生数やフォロワー数はあとから勝手についてくるものだよ。',
      },
    ],
  },
  {
    id: 'd6-5',
    chapterId: 6,
    type: 'tree_build',
    title: '公開前マスターチェックリスト6軸の構築',
    prompt: '第6章スライド24の「公開前6軸チェック」を「企画設計の軸」と「広報・検証の軸」に分けてツリーを完成させよう。',
    hint: '土台・制約・余白が企画側、入口・CTA・検証設計が広報・検証側！',
    relatedSlideId: 's6-4',
    payload: {
      kind: 'tree_build',
      rootLabel: '公開前マスターチェックリスト',
      branches: [
        { id: 'br-plan-axis', label: '体験（企画設計）の3軸', slotIds: ['ax-1', 'ax-2', 'ax-3'] },
        { id: 'br-pr-axis', label: '入口・行動・検証の3軸', slotIds: ['ax-4', 'ax-5', 'ax-6'] },
      ],
      cards: [
        { id: 'm-base', label: '① 既知の土台：元ルールが3秒で伝わるか' },
        { id: 'm-limit', label: '② ズラし・制約：縛りは1〜2個でドラマを生むか' },
        { id: 'm-space', label: '③ 参加の余白：視聴者の口出しスペース30%があるか' },
        { id: 'm-gate', label: '④ 入口（広報）：30字タイトルとサムネ7文字が明確か' },
        { id: 'm-cta', label: '⑤ 具体的CTA：5秒で答えられる二択などがあるか' },
        { id: 'm-kpi', label: '⑥ 検証設計：CTR・維持率・反応率の観測軸を決めたか' },
      ],
    },
    correctAnswer: {
      'ax-1': 'm-base',
      'ax-2': 'm-limit',
      'ax-3': 'm-space',
      'ax-4': 'm-gate',
      'ax-5': 'm-cta',
      'ax-6': 'm-kpi',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '6つの軸を企画側3つ・広報検証側3つに整理すると、全体の抜け漏れがゼロになりますね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '完璧！どの企画を作る時も、この6軸のチェックリストを通す習慣をつけよう。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: 'これで全6章の構造メソッドはすべて君のものだ。実践の中で何度も見返して使いこなしていこう！',
      },
    ],
  },
  {
    id: 'd6-6',
    chapterId: 6,
    type: 'matrix_plot',
    title: '数値結果からのボトルネック診断（4象限）',
    prompt: '公開された企画の数値データ2件を、4象限診断マトリクスに正しく配置してボトルネックを特定しよう。',
    hint: 'CTR（縦軸）と維持率・コメント率（横軸）の高低を組み合わせて診断しよう！',
    relatedSlideId: 's6-1',
    payload: {
      kind: 'matrix_plot',
      xAxisLeft: '中身（維持・反応率）が低い',
      xAxisRight: '中身（維持・反応率）が高い',
      yAxisTop: '入口（CTR）が高い',
      yAxisBottom: '入口（CTR）が低い',
      quadrants: [
        { id: 'q-tl-hook', title: '① 期待ギャップ型', subtitle: '入口◎ × 中身△' },
        { id: 'q-tr-win', title: '② 勝ちパターン', subtitle: '入口◎ × 中身◎' },
        { id: 'q-bl-reset', title: '③ 全面再設計型', subtitle: '入口△ × 中身△' },
        { id: 'q-br-gem', title: '④ 広報の失敗（隠れた名作）', subtitle: '入口△ × 中身◎' },
      ],
      cases: [
        {
          id: 'diag-1',
          label: 'CTRは平均の2倍だが、冒頭30秒で7割の視聴者が離脱しコメントもゼロ',
          metricHint: 'CTR高 × 維持率低',
        },
        {
          id: 'diag-2',
          label: 'CTRは高いうえに維持率・コメント率も過去最高で、二次創作も生まれ始めている',
          metricHint: 'CTR高 × 反応率高',
        },
      ],
    },
    correctAnswer: {
      'diag-1': 'q-tl-hook',
      'diag-2': 'q-tr-win',
    },
    explanation: [
      {
        guideId: 'sora',
        emotion: 'explain',
        message: '1件目は入口だけ成功している「期待ギャップ型」、2件目は「勝ちパターン」ですね！',
      },
      {
        guideId: 'ren',
        emotion: 'explain',
        message: '正解！1件目なら冒頭30秒の導線と期待値一致を直し、2件目ならシリーズ化と型配布で一気に伸ばそう。',
      },
      {
        guideId: 'takumi',
        emotion: 'insight',
        message: '数値を見てすぐ次のアクションが浮かぶようになれば、もう立派な企画・広報のプロだよ！',
      },
    ],
  },
];
