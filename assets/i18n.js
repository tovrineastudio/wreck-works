/**
 * インチキ解体業者 / WRECK WORKS — Totally Legit Demolition Co.
 * Static Japanese / English Localization Engine & Dialogue Script
 *
 * Character voices:
 * - Gen-san (ゲンさん): Boisterous, warm-hearted, slightly shady Namba demolition boss.
 *   Natural blue-collar showman English (no stereotyped regional accents).
 * - Miki (ミキ): Sharp, practical partner. Crisp standard English & deadpan delivery in story;
 *   warmer coaching tone in tutorials; shifts from "Gen-san" to "Boss" in Ch. 6 & Ending.
 * - 14 distinct clients (Stage 14 & 15 share the Prime Contractor), individualized in BOTH ja & en.
 */

const LANG_STORAGE_KEY = "inchiki_kaitai_lang_v1";

function loadLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === "en" ? "en" : "ja";
  } catch {
    return "ja";
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // ignore storage errors
  }
}

function fmtHighPair(top, limit) {
  const limNum = Number(limit.toFixed(2));
  let topNum = Number(top.toFixed(2));
  if (top > limit && topNum <= limNum) {
    topNum = Math.ceil(top * 100) / 100;
    if (topNum <= limNum) topNum = Number((limNum + 0.01).toFixed(2));
  }
  return [topNum.toFixed(2), limNum.toFixed(2)];
}

function fmtDamageVal(d, tol) {
  if (!d) return "0.0";
  if (d > 0 && d < 0.1) return Math.max(0.01, Math.ceil(d * 100) / 100).toFixed(2);
  if (tol > 0 && d > tol && Number(d.toFixed(1)) <= tol) {
    return Math.max(Math.ceil(d * 100) / 100, tol + 0.01).toFixed(2);
  }
  return d.toFixed(1);
}

// ---------------------------------------------------------------------------
// Story Scripts (8 Episodes — translated as cohesive banter scenes)
// ---------------------------------------------------------------------------

const STORIES = {
  ja: {
    op: {
      title: "口だけ一人前、仕事はこれから",
      lines: [
        ["ゲンさん", "「今日も元気にいこか！ 難波の解体は、ぜーんぶワシに任せとき！」"],
        ["ミキ", "「その前に、この請求書を見てください。道具代に家賃……。仕事が増えないと、本当に厳しいですよ。」"],
        ["ゲンさん", "「な、何を言うとんねん！ ワシは難波一の解体職人やぞ！」"],
        ["ミキ", "「近所では『あのインチキくさい解体屋』って呼ばれてますけどね。『どんな建物も一瞬で更地に！』なんて宣伝するからです。」"],
        ["ゲンさん", "「インチキちゃうわ！ ちょっと景気のええこと言うただけや！」"],
        ["ミキ", "「景気がよくないのは、うちの経営なんですが。」"],
        ["ゲンさん", "「……せやけどな、古い建物を片づけて、新しいもんが建つ場所を作る。ワシはこの仕事が好きなんや。」"],
        ["ミキ", "「だからこそ、口じゃなくて仕事で信用してもらいましょう。ちょうど最初の依頼が来ています。」"],
        ["ゲンさん", "「おっ、どんな仕事や？」"],
        ["ミキ", "「古い二階建ての木造住宅です。まずは一軒、きっちり片づけてください。」"],
        ["ゲンさん", "「よっしゃ！ 今日から評判ひっくり返したるで！」"],
      ],
    },
    "chapter-1": {
      title: "第1章「駆け出し解体屋」",
      subtitle: "壊すにも、順番がある",
      lines: [
        ["ゲンさん", "「ほな、初仕事や！ 切断機でつなぎ目を切ったら、あとは重力に任せときゃええんやろ？」"],
        ["ミキ", "「切る場所が重要です。支えが残ったら、建材は落ちませんから。」"],
        ["ゲンさん", "「なるほどな。適当に切ったらあかんっちゅうことか。」"],
        ["ミキ", "「次の現場では重りも使えます。どこに重さをかけるかで、崩れ方も変わりますよ。」"],
        ["ゲンさん", "「切るだけやのうて、重さも考えるんか。奥が深いなあ。」"],
        ["ミキ", "「増築された古民家には斜めの支えもあります。まずは柱のつながりを見るところからですね。」"],
        ["ゲンさん", "「よっしゃ。ワシの職人魂、見せたるで！」"],
        ["ミキ", "「職人魂もいいですが、依頼書も見てくださいね。」"],
      ],
    },
    "chapter-2": {
      title: "第2章「ご近所トラブル」",
      subtitle: "壊したらあかんもんもある",
      lines: [
        ["ゲンさん", "「住宅の解体も慣れてきたし、次はどんな仕事や？」"],
        ["ミキ", "「今回は隣の家を絶対に傷つけないこと。さらに、商店街の看板や両隣の建物を守る依頼も続きます。」"],
        ["ゲンさん", "「そら厄介やな……。壊す仕事やのに、壊したらあかんもんだらけや！」"],
        ["ミキ", "「そこでワイヤーが使えるようになります。引っ張る方向を考えれば、崩れ方を調整できますよ。」"],
        ["ゲンさん", "「よっしゃ、ワイヤーでぐいっと引っ張ったら安心やな！」"],
        ["ミキ", "「引く場所を間違えたら逆効果です。ちゃんと考えてください。」"],
        ["ゲンさん", "「分かっとる！ 商店街で悪評広められたら、たまったもんやないしな。」"],
        ["ミキ", "「逆に、きちんと守れたら評判が変わるかもしれませんよ。」"],
        ["ゲンさん", "「ほな見とき！ 隣の家には指一本触れへんで！」"],
        ["ミキ", "「指じゃなくて、建材を当てないでください。」"],
      ],
    },
    "chapter-3": {
      title: "第3章「厄介な依頼」",
      subtitle: "壊すものと、残すもの",
      lines: [
        ["ゲンさん", "「最近は依頼が増えてきたな！ やっぱりワシの腕が認められたんや！」"],
        ["ミキ", "「ただし、注文も難しくなっています。今回は建物を壊しても、金庫はできるだけ傷つけられません。」"],
        ["ゲンさん", "「建物は壊して金庫は残すんか。頑丈そうやけど、放っといてええわけちゃうんやな。」"],
        ["ミキ", "「クッション材で落下の衝撃を和らげられます。次の倉庫では、ジャッキで下から押し上げることもできますよ。」"],
        ["ゲンさん", "「受け止めたり、押し上げたり……解体屋の道具もいろいろあるもんやな！」"],
        ["ミキ", "「さらに工場では大型機械を守る必要があります。そこでは広い範囲に作用する新しい道具も使えるようになります。」"],
        ["ゲンさん", "「おっ、なんや面白そうなもんが出てくるんか！」"],
        ["ミキ", "「面白がって、守るべきものまで壊さないでくださいね。」"],
      ],
    },
    "chapter-4": {
      title: "第4章「大型案件」",
      subtitle: "デカい仕事には、デカい責任",
      lines: [
        ["ゲンさん", "「見てみい、ミキ！ ついに五階建てマンションや！ 最初のボロ家から、えらい出世したもんやなあ。」"],
        ["ミキ", "「上の階ほど床が小さい構造です。下の階だけ見ていたら、支えの関係を見落としますよ。」"],
        ["ゲンさん", "「なるほど。デカい仕事ほど、建物全体を見なあかんのやな。」"],
        ["ミキ", "「次は横に長い立体駐車場です。縦に大きい建物とは、また違う難しさがあります。」"],
        ["ゲンさん", "「縦も横も、ワシの仕事がどんどんデカなってくな！」"],
        ["ミキ", "「そういえば、大手の元請け会社から、うちの実績について問い合わせがありました。」"],
        ["ゲンさん", "「ほんまか!? とうとう難波一の解体屋に近づいてきたんちゃうか！」"],
        ["ミキ", "「まだ依頼は決まっていません。まずは今の仕事を片づけましょう。」"],
      ],
    },
    "chapter-5": {
      title: "第5章「ワケあり物件」",
      subtitle: "見えてるもんが、全部ちゃう",
      lines: [
        ["ゲンさん", "「なんやこの豪邸、右に傾いとるやないか！ おまけに隣の家も近いで。」"],
        ["ミキ", "「重量も右寄りです。今回から使える精密型ダイナマイトなら、通常型より狭い範囲に作用します。ただし、周りへの影響は考えてくださいね。」"],
        ["ゲンさん", "「なるほど。強い道具を使うんやのうて、現場に合う道具を選ぶんやな。」"],
        ["ミキ", "「それから次の依頼は、何度も増築された幽霊屋敷です。夜中に床が鳴るそうですよ。」"],
        ["ゲンさん", "「ゆ、幽霊屋敷!? そんなん聞いてへんで！」"],
        ["ミキ", "「斜めの補強材が入っているので、床鳴りも構造が原因かもしれません。現場を見ないと分かりませんけど。」"],
        ["ゲンさん", "「そ、そうや！ 幽霊なんかおるわけない！ ……昼のうちに終わらせよな？」"],
        ["ミキ", "「怖いんですね。」"],
      ],
    },
    "chapter-6": {
      title: "第6章「伝説の解体業者」",
      subtitle: "会社の看板、背負うとるんや",
      lines: [
        ["ミキ", "「親方。以前問い合わせのあった元請け会社から、正式に依頼が来ました。まず四階建ての建物で、隣の事務所と内部のサーバーを守る仕事です。」"],
        ["ゲンさん", "「外も中もか。こらまた、手強い仕事やな。」"],
        ["ミキ", "「さらに最後は、難波の八階建てビル。通り沿いの建物を傷つけず、管理端末の損傷も抑えなければなりません。」"],
        ["ゲンさん", "「八階建て……。正直、ちょっと怖いわ。ここでしくじったら、会社の看板に傷がつく。」"],
        ["ミキ", "「でも、元請けの担当者は、これまでの仕事ぶりを見て声をかけてくれたんです。守るべきものにも配慮できる業者だからって。」"],
        ["ゲンさん", "「……そら、うれしいこと言うてくれるな。せやけど、ここまで来たんは道具が増えたからだけちゃう。何を壊して、何を守るか、現場で考えてきたからや。」"],
        ["ミキ", "「ええ。最後まで、その調子でお願いします。」"],
        ["ゲンさん", "「よっしゃ！ 口だけのインチキ解体屋やないとこ、見せたるで！」"],
      ],
    },
    ed: {
      title: "ほんまもんの解体屋",
      subtitle: "壊した先に、残ったもん",
      lines: [
        ["ゲンさん", "「……終わったなあ。最初はボロい家一軒やったのに、とうとう八階建てのビルまで片づけてもうた。」"],
        ["ミキ", "「隣の家に商店街の看板、金庫に大型機械……。壊しちゃいけないものも、ずいぶん増えましたね。」"],
        ["ゲンさん", "「せやな。昔は派手に壊せたら一人前やと思っとった。でも違うんやな。壊すもんを壊して、残すもんを守る。それがほんまの解体屋の仕事なんや。」"],
        ["ミキ", "「……親方、いいこと言いますね。」"],
        ["ゲンさん", "「ここまで来られたんも、ミキのおかげや。おおきにな。」"],
        ["ミキ", "「こちらこそ。親方と一緒だから、ここまで来られたんですよ。」"],
        ["ゲンさん", "「よっしゃ！ これでワシらも難波一の解体屋や！ 今日は盛大に祝杯やで！」"],
        ["ミキ", "「その前に事務所の請求書と領収書、全部整理してくださいね。」"],
        ["ゲンさん", "「……八階建てより難しい仕事、最後に残っとったんかい！」"],
        ["", "―― おしまい ――"],
      ],
    },
  },

  en: {
    op: {
      title: "Big Talk, Bigger Bills",
      lines: [
        ["Gen-san", '"Alright, let\'s get fired up! Need something torn down in Namba? Leave the whole thing to me!"'],
        ["Miki", '"Before you start bragging, look at this stack of bills. Gear, rent... If we don\'t land more jobs soon, we\'re in real trouble."'],
        ["Gen-san", '"Whoa, hold on! You\'re talking to the best demolition pro in all of Namba!"'],
        ["Miki", '"Funny—the whole neighborhood calls us \'that shady demolition crew.\' Probably because your flyers promise \'Any Building Flattened in Seconds!\'"'],
        ["Gen-san", '"We\'re not shady! I just gave our pitch a little extra boom!"'],
        ["Miki", '"The only thing going bust around here is our bank account."'],
        ["Gen-san", '"...Look, clearing out old buildings so something new can rise in their place—I genuinely love this work, alright?"'],
        ["Miki", '"Then let\'s earn their trust with our work instead of big talk. Lucky for us, our first job just came in."'],
        ["Gen-san", '"Oh yeah? What are we knocking down?"'],
        ["Miki", '"An old two-story wooden house. Start by clearing one place properly."'],
        ["Gen-san", '"You got it! Starting today, we\'re turning our name right around!"'],
      ],
    },
    "chapter-1": {
      title: 'Ch. 1: "Rookie Wreckers"',
      subtitle: "There's an Order to Breaking Things",
      lines: [
        ["Gen-san", '"Alright, first job! Slice the joints with the cutter and let gravity do the rest, right?"'],
        ["Miki", '"Where you cut matters. If the load-bearing supports stay standing, nothing\'s coming down."'],
        ["Gen-san", '"Gotcha. So hacking away at random isn\'t gonna cut it, huh?"'],
        ["Miki", '"On the next site, you\'ll have weights too. Where you drop that extra load changes how the whole structure gives way."'],
        ["Gen-san", '"Not just cutting, gotta think about weight too? There\'s real craft to this!"'],
        ["Miki", '"And that expanded traditional house has diagonal bracing. Start by tracing how the columns connect."'],
        ["Gen-san", '"Watch me! Time to show \'em a real craftsman\'s instincts!"'],
        ["Miki", '"Instincts are great. Reading the work order is even better."'],
      ],
    },
    "chapter-2": {
      title: 'Ch. 2: "Touchy Neighbors"',
      subtitle: "Some Things Aren't Meant to Break",
      lines: [
        ["Gen-san", '"Starting to get the hang of house jobs! What\'s next on the docket?"'],
        ["Miki", '"This time, not a single scratch on the house next door. After that, we\'ve got a famous shopping-street sign and neighbors on both sides to protect."'],
        ["Gen-san", '"Now that\'s a headache... We\'re in the wrecking business, and suddenly half the block is off-limits!"'],
        ["Miki", '"That\'s why we\'re bringing in wires. Pull from the right angle, and you can steer the collapse."'],
        ["Gen-san", '"Aha! Give it one big yank with a wire and we\'re golden!"'],
        ["Miki", '"Yank from the wrong spot and you\'ll pull it straight into the neighbor. Think before you anchor."'],
        ["Gen-san", '"I know, I know! Last thing we need is bad word-of-mouth tearing through the shopping arcade."'],
        ["Miki", '"On the flip side—keep everyone\'s property spotless, and our reputation might actually recover."'],
        ["Gen-san", '"Just watch! I won\'t lay a single finger on the house next door!"'],
        ["Miki", '"It\'s not your fingers I\'m worried about. Keep the timber off it."'],
      ],
    },
    "chapter-3": {
      title: 'Ch. 3: "Tricky Contracts"',
      subtitle: "What Goes Down, What Stays Intact",
      lines: [
        ["Gen-san", '"Jobs are rolling in left and right lately! Folks are finally seeing what I can do!"'],
        ["Miki", '"The requests are getting trickier, too. This next one wants the house gone, but the safe inside needs to survive with minimal damage."'],
        ["Gen-san", '"Flatten the house, save the safe? Looks built like a tank, though—still can\'t just let it drop, huh?"'],
        ["Miki", '"Cushions can soften a hard landing. And at the warehouse after that, you\'ll have jacks to push structures up from below."'],
        ["Gen-san", '"Catching things, lifting things... Funny how many ways there are to knock something down!"'],
        ["Miki", '"Then at the factory, we have to protect a piece of heavy machinery—and you\'ll unlock a new tool that affects a wide area."'],
        ["Gen-san", '"Ooh, sounds like we\'re breaking out the fun stuff!"'],
        ["Miki", '"Try not to have so much fun that you blow up what we\'re paid to save."'],
      ],
    },
    "chapter-4": {
      title: 'Ch. 4: "Big-League Jobs"',
      subtitle: "Bigger Buildings, Bigger Stakes",
      lines: [
        ["Gen-san", '"Would you look at that, Miki—a five-story apartment building! Pretty wild climb from that creaky shack we started on."'],
        ["Miki", '"The upper floors taper in. If you only look at the ground floor, you\'ll miss how the load carries down."'],
        ["Gen-san", '"Fair point. Bigger the building, more you gotta step back and read the whole frame."'],
        ["Miki", '"Next up is a wide multi-story parking garage—a completely different challenge from tall towers."'],
        ["Gen-san", '"Tall, wide, bring \'em all on! Our jobs keep getting bigger and bigger!"'],
        ["Miki", '"Speaking of which, a major prime contractor called earlier asking about our track record."'],
        ["Gen-san", '"Seriously?! Are we actually closing in on Namba\'s #1 demolition crew?!"'],
        ["Miki", '"Nothing\'s signed yet. Let\'s finish the buildings in front of us first."'],
      ],
    },
    "chapter-5": {
      title: 'Ch. 5: "Shady Properties"',
      subtitle: "More Than Meets the Eye",
      lines: [
        ["Gen-san", '"Whoa, what\'s with this mansion? The whole thing\'s leaning to the right—and the neighbor\'s practically hugging the fence!"'],
        ["Miki", '"The weight\'s shifted right, too. Our new Precision Dynamite hits a much tighter area than standard sticks—just watch what\'s inside the blast ring."'],
        ["Gen-san", '"Got it. It\'s not about packing the biggest punch—it\'s picking the right tool for the site."'],
        ["Miki", '"Also, the job after this is a haunted manor that\'s been expanded over and over. Word is the floorboards creak by themselves at midnight."'],
        ["Gen-san", '"A h-haunted manor?! Nobody mentioned ghosts!"'],
        ["Miki", '"There\'s diagonal reinforcement built inside, so the creaking is probably just structural stress. Probably."'],
        ["Gen-san", '"R-right! Ghosts aren\'t even real! ...Hey, we\'re wrapping this one up before sundown, right?"'],
        ["Miki", '"You\'re scared, aren\'t you."'],
      ],
    },
    "chapter-6": {
      title: 'Ch. 6: "Demolition Legends"',
      subtitle: "Our Name Is on the Line",
      lines: [
        ["Miki", '"Boss. That prime contractor who inquired earlier just sent an official contract. First is a four-story building—we have to protect both the neighboring office and a server inside."'],
        ["Gen-san", '"Inside and out, huh? Now that\'s a real test."'],
        ["Miki", '"And the finale is an eight-story high-rise right in Namba. Not a mark on the streetfront buildings, and the ground-floor control terminal has to stay intact."'],
        ["Gen-san", '"Eight stories... Honestly, my knees are shaking a bit. Botch this one, and our company name is mud."'],
        ["Miki", '"They called us because they saw our track record, Boss. They wanted a crew that knows how to protect what matters."'],
        ["Gen-san", '"...Well, damn if that doesn\'t feel good to hear. We didn\'t make it here just by buying fancier gear—we thought through every site, what comes down and what stays safe."'],
        ["Miki", '"Exactly. Keep that same focus all the way to the finish."'],
        ["Gen-san", '"Alright! Time to prove we\'re way more than some all-talk shady wreckers!"'],
      ],
    },
    ed: {
      title: "The Real Deal",
      subtitle: "What Remains After the Dust Settles",
      lines: [
        ["Gen-san", '"...We actually did it. Started with one rundown wooden house, and now we\'ve brought down an eight-story Namba high-rise."'],
        ["Miki", '"Neighbors\' houses, a shopping-street sign, a safe, heavy machinery... Sure feels like the list of things not to break kept growing."'],
        ["Gen-san", '"Yeah. Used to think making a big loud mess was what made you a pro. Turns out I had it backwards. Drop what needs dropping, protect what needs saving—that\'s real demolition."'],
        ["Miki", '"...Well said, Boss."'],
        ["Gen-san", '"Wouldn\'t have made it halfway here without you, Miki. Really appreciate everything."'],
        ["Miki", '"Same here. I only made it this far because I was working beside you, Boss."'],
        ["Gen-san", '"Alright! Officially Namba\'s #1 demolition crew! Tonight, drinks are on me!"'],
        ["Miki", '"Right after you organize every single invoice and receipt sitting on your desk."'],
        ["Gen-san", '"...Wait, the toughest job of all is worse than an eight-story tower?!"'],
        ["", "— The End —"],
      ],
    },
  },
};

// ---------------------------------------------------------------------------
// Chapters, Tools, and Quick-Guide Tutorials
// ---------------------------------------------------------------------------

const CHAPTERS = {
  ja: ["駆け出し解体屋", "ご近所トラブル", "厄介な依頼", "大型案件", "ワケあり物件", "伝説の解体業者"],
  en: ["Rookie Wreckers", "Touchy Neighbors", "Tricky Contracts", "Big-League Jobs", "Shady Properties", "Demolition Legends"],
};

const TOOL_GROUPS = {
  ja: { base: "基本道具", burst: "爆発系" },
  en: { base: "Core Tools", burst: "Explosives" },
};

const TOOLS = {
  ja: {
    cut: {
      name: "切断機",
      desc: "支えを外して、上を落とす",
      hint: "丸い印で、切るつながりを選びます。",
      use: "残った支えが建物を持ちこたえることもあります。",
    },
    weight: {
      name: "重り",
      desc: "床に重さをかけて崩す",
      hint: "床の上に出る印をクリックします。",
      use: "落としたい側に載せると、そちらに重さがかかります。",
    },
    wire: {
      name: "ワイヤー",
      desc: "引っ張って、倒れる向きを変える",
      hint: "地面の印を選び、次に引く建材を選びます。",
      use: "線が張ると、つないだ建材が地面の固定点へ引かれます。",
    },
    jack: {
      name: "ジャッキ",
      desc: "下から押して、バランスを崩す",
      hint: "地面の印を選び、次に真上の梁を選びます。",
      use: "下から持ち上げて傾きを変えます。荷物の反対側を押して逃がす作戦にも使えます。",
    },
    pad: {
      name: "クッション材",
      desc: "落ちてくる物を受け止める",
      hint: "地面の印を選び、点線の範囲で落下物を受けます。",
      use: "落ちてきた物がパッドに当たると、衝撃をやわらげます。",
    },
    blast: {
      name: "通常型ダイナマイト",
      desc: "広い範囲のつながりをゆるめる",
      hint: "印に合わせ、オレンジの作用範囲を確認します。",
      use: "架空の範囲効果です。保護対象が範囲に入ると損傷することがあります。",
    },
    precise: {
      name: "精密型ダイナマイト",
      desc: "狭い範囲に作用を集中する",
      hint: "印に合わせ、水色の作用範囲を確認します。",
      use: "狭い範囲に作用を集中し、保護対象のすぐ近くでも密集した接合部を狙えます。",
    },
  },
  en: {
    cut: {
      name: "Cutter",
      desc: "Sever a joint to drop what's above",
      hint: "Click a circular marker to choose which joint to sever.",
      use: "Remaining supports may still hold the structure up.",
    },
    weight: {
      name: "Weight",
      desc: "Load a floor to force a collapse",
      hint: "Click a marker on top of a beam to drop extra weight.",
      use: "Placing weight on one side shifts the load and tips the collapse.",
    },
    wire: {
      name: "Wire",
      desc: "Pull beams to steer the collapse",
      hint: "Pick a ground anchor first, then pick the structural member to pull.",
      use: "Once taut, the cable pulls the attached member toward the anchor.",
    },
    jack: {
      name: "Jack",
      desc: "Push upward to tip the balance",
      hint: "Pick a ground point first, then pick the beam directly above it.",
      use: "Lifts from underneath to shift the tilt—lifting the opposite bay can even steer cargo down gently.",
    },
    pad: {
      name: "Cushion",
      desc: "Soften the landing of falling objects",
      hint: "Pick a ground point to cushion falling objects within the dashed zone.",
      use: "Absorbs impact force when falling cargo or debris lands on the pad.",
    },
    blast: {
      name: "Dynamite",
      desc: "Loosen joints across a wide radius",
      hint: "Hover a marker and check the orange blast radius.",
      use: "Stylized wide-area blast. Protected assets inside the radius may take damage.",
    },
    precise: {
      name: "Precision TNT",
      desc: "Focus force into a tight radius",
      hint: "Hover a marker and check the cyan blast radius.",
      use: "Focuses force on tight joint clusters even near protected assets—just keep assets outside the cyan ring.",
    },
  },
};

// Miki's warmer coaching tone + Gen-san's energetic go-time lines
const QUICK_GUIDES = {
  ja: {
    cut: {
      place: (label) => `ミキ「まずは輪で光る${label}に置いてみて。」`,
      run: "ゲンさん「切断機を1点置いたで！ ほかにどの柱や接合部を外したら建物全体が崩れ落ちるか予想して、準備ができたら解体開始や！」",
    },
    weight: {
      place: (label) => `ミキ「輪で光る${label}に置いてみて。下の支えに重さがかかるよ。」`,
      run: "ゲンさん「重りで床に荷重をかけるで！ 下の支えにどう力がかかるか予想して、切断機とも組み合わせたら解体開始や！」",
    },
    wire: {
      place: (label) => `ミキ「次は${label}を選ぼう。固定点の方へ引っ張るよ。」`,
      run: "ゲンさん「線が張る向きに注目や。ほかの配置も決まったら解体開始！」",
    },
    pad: {
      place: (label) => `ミキ「${label}に置こう。当たった落下物の衝撃をやわらげるよ。」`,
      run: "ゲンさん「落ちてくる先を考えるんやな。ほかの配置も決まったら解体開始！」",
    },
    jack: {
      place: (label) => `ミキ「次は真上の${label}を選ぼう。下から持ち上げるよ。」`,
      run: "ゲンさん「ジャッキで下から押し上げるで！ 持ち上げた側と反対側の傾き方や、積み荷の落ち先を予想して解体開始や！」",
    },
    blast: {
      place: () => "ミキ「オレンジの円が作用範囲。大型機械が円に入らない印を選んでね。」",
      run: "ゲンさん「周りの建材がどう動くか見てみよか。ほかの配置も決まったら解体開始！」",
    },
    precise: {
      place: () => "ミキ「水色の円が作用範囲。狭くても保護対象と重ならない印を選んでね。」",
      run: "ゲンさん「狙った辺りの動きに注目や。ほかの配置も決まったら解体開始！」",
    },
  },
  en: {
    cut: {
      place: (label) => `Miki: "Try placing it on the glowing ring at ${label} first."`,
      run: 'Gen-san: "That\'s one cutter set! Picture how the frame will fold once the remaining supports let go, then hit Demolish when you\'re ready!"',
    },
    weight: {
      place: (label) => `Miki: "Place it on the glowing ring at ${label}. That'll load the supports underneath."`,
      run: 'Gen-san: "Time to put some real weight on that floor! Picture how the load pushes the supports below, pair it with cuts if needed, and hit Demolish!"',
    },
    wire: {
      place: (label) => `Miki: "Next, pick ${label}. It'll pull toward your ground anchor."`,
      run: 'Gen-san: "Keep an eye on which way that cable pulls! Set any other gear and hit Demolish!"',
    },
    pad: {
      place: (label) => `Miki: "Let's put it at ${label}. Anything landing there will take a much softer hit."`,
      run: 'Gen-san: "Gotta think ahead to where stuff lands, huh? Ready up the rest and hit Demolish!"',
    },
    jack: {
      place: (label) => `Miki: "Now pick ${label} directly above it. That'll push it up from below."`,
      run: 'Gen-san: "Watch how lifting one side tips the frame and shifts where the cargo lands! Ready up your setup and hit Demolish!"',
    },
    blast: {
      place: () => 'Miki: "The orange circle shows the blast radius. Pick a marker that keeps the heavy machinery outside it."',
      run: 'Gen-san: "Let\'s see how the frame reacts around the blast! Set the rest and hit Demolish!"',
    },
    precise: {
      place: () => 'Miki: "The cyan circle is the blast radius. Even though it\'s tight, keep it clear of protected assets."',
      run: 'Gen-san: "Watch that target cluster closely! Finish your setup and hit Demolish!"',
    },
  },
};

// ---------------------------------------------------------------------------
// 15 Campaign Stages — Individualized 14 Client Personas in BOTH ja & en
// (Stage 14 & 15 share the same Prime Contractor persona)
// ---------------------------------------------------------------------------

const STAGES = {
  ja: {
    1: {
      name: "初仕事！ボロ家解体",
      location: "難波・現場 01",
      brief: "古い木造の家を片づけてほしいんや。まずは切断機を使ってみてな。",
      hints: [
        "切断機を選ぶと切れる接合部が光ります。1階の柱の根元と上階の梁のつながりを見て、どこを外せば全体が倒れるか予想してみましょう。",
        "1階の根元を切っても、上部のつながりが残った骨組みは点線（解体基準）より上に立ち続けることがあります。",
        "少ない手数で崩すと高評価（★3は道具4点まで・解体率98%以上）です。残った建材は結果の「解体率に入らなかった建材」から現場上で確認できます。",
      ],
      client: {
        name: "ご近所の依頼主",
        quote: "古い木造のおうち、きれいに片づけてもらえるかしら？ まずは切断機を使ってみてちょうだいね。",
        pass: "まあ助かったわぁ。これで庭先もすっきりするわね、ありがとう。",
        fail: "あらら、まだ少し残っちゃったわね。もう一回ゆっくり試してみてちょうだい。",
        failTimeout: "あら、時間までに瓦礫が落ち着かなかったみたいね。崩し方を少し変えて、もう一回試してみてちょうだい。",
        excellent: "まあお見事！ 手際もよくてお財布にも優しいなんて、ご近所にも勧めておくわね。",
      },
      assets: {},
    },
    2: {
      name: "ケチケチ大家の空き家",
      location: "難波・現場 02",
      brief: "出費はなるべく抑えてな。空き家の右と左、どっちの床に重さを載せる？",
      hints: [
        "重りを載せた床は下の支えに大きな力を伝えます。1階と2階、右と左のどちらに載せると大きく傾くか見比べてみましょう。",
        "重りの負荷で柱の接合部が自重で外れると、切断機の数を減らせます。重りと切断機の組み合わせが節約のカギです。",
        "★3（費用900 WC以内・解体率98%以上）を狙うなら、すべての柱を切るより重りで残りの支えを折る作戦も試してみましょう。",
      ],
      client: {
        name: "ケチな大家",
        quote: "いいか、1 WCでも出費は抑えろよ。空き家の右と左、どっちの床に重りを載せるかよーく計算しな。",
        pass: "ふむ……まあ予算内に収まったか。このくらいなら払ってやらんでもない。",
        fail: "おいおい、無駄金を使わせる気か？ もっと安上がりなやり方を考え直せ。",
        failRate: "おいおい、まだ空き家が中途半端に残ってるじゃないか。重りの載せ場所と切る位置を見直せ。",
        failTimeout: "時間までに崩れ切らんとは困るな。もっと手際よく静まる崩し方を考え直せ。",
        excellent: "ほう！ こんなに安く、しかも綺麗に片づけるとはな。見直したぞ！",
      },
      assets: {},
    },
    3: {
      name: "しぶとい古民家",
      location: "難波・現場 03",
      brief: "増築した古民家や。中央にもう一本、斜めの支えが入ってるで。",
      hints: [
        "色の違う斜材にも接合部があります。",
        "倒れたように見えても、地面とつながった部分は解体済みになりません。",
      ],
      client: {
        name: "古民家の主",
        quote: "何度も増築した頑丈な古民家だ。中央に斜めの支えが一本通っているぞ、甘く見るなよ。",
        pass: "ほう、よく崩したな。昔の大工仕事も、お前さんの手にかかれば見事なもんだ。",
        fail: "ほれ見ろ、そう簡単には落ちんだろう。柱と斜材の組み方をよく見直すんだな。",
        failTimeout: "時間までに瓦礫が落ち着かんかったな。崩れ方を整えて、もう一度挑んでみろ。",
        excellent: "見事だ……！ 骨組みを読み切った腕前、本物の職人の仕事だな。",
      },
      assets: {},
    },
    4: {
      name: "お隣さんが怖い！",
      location: "難波・現場 04",
      brief: "左の家は絶対に傷つけんといて。ワイヤーで引く場所を考えてな。",
      hints: [
        "固定点と建材をつなぐと、線が張った方向に引かれます。",
        "当たる側を結果の記録で確かめてみましょう。",
      ],
      client: {
        name: "商店街の依頼主",
        quote: "左のお隣だけは絶対に、絶対に傷つけないでくださいっ！ ワイヤーで引く場所、くれぐれも慎重にお願いします……！",
        pass: "はぁ……よかったぁ！ 左の家、無傷ですね！ これで苦情が来ずに済みます……！",
        fail: "ひぃっ、これじゃお隣さんに顔向けできません！ もう一度、反対側へ倒す段取りをお願いします！",
        failRate: "お隣は無事みたいでホッとしました……！ でも、うちの建物がまだ残っているようです。もう少し解体率を上げてもらえますか？",
        failTimeout: "お隣は無事でしたが、時間内に瓦礫が静まり切りませんでした……！ 崩れ方を少し調整してもらえますか？",
        excellent: "すごいです、かすり傷ひとつない……！ 本当にありがとうございました、これでぐっすり眠れます！",
      },
      assets: { "left-house": "左隣の住宅" },
    },
    5: {
      name: "商店街の大騒動",
      location: "難波・現場 05",
      brief: "路地に名物看板があるんや。看板に当てずに古い店だけ片づけて。",
      hints: [
        "看板の細い支柱も衝突の対象です。",
        "建物の外へ走る長い梁の向きに注目。",
      ],
      client: {
        name: "商店街の店主",
        quote: "路地にうちの名物看板が立ってんねん！ 看板には絶対当てんと、古い店だけスカッと片づけてや！",
        pass: "よっしゃー！ 看板バッチリ無傷やんか！ あんたら、ええ仕事するなあ！",
        fail: "ちょ、ちょっと！ 名物看板にぶつかったら商店街の大騒ぎやで！ もういっぺんやり直しや！",
        failRate: "看板は無傷で助かったわ！ せやけど店の方がまだ残っとるで、もうひと踏ん張り片づけてや！",
        failTimeout: "看板は無事やったけど、時間までに現場が落ち着かんかったな！ 崩し方ちょっと変えてもっかい頼むで！",
        excellent: "最高やんかー！ 看板ピカピカのまま更地やで！ 今度うちでたこ焼きおごったるわ！",
      },
      assets: { sign: "商店街の看板" },
    },
    6: {
      name: "挟まれた三階建て",
      location: "難波・現場 06",
      brief: "両隣が営業中や。背の高い側をどこに落とすか、先に考えといてな。",
      hints: [
        "左側だけ上に一階分あります。",
        "違う高さや固定点にワイヤーを張ると、倒れる向きが変わります。",
      ],
      client: {
        name: "商店街の依頼主",
        quote: "両隣とも営業中です。背の高い側をどこへ落とすか、先に段取りを組んでから取りかかってください。",
        pass: "両隣とも営業に支障なし、確認しました。的確な仕事ぶりです。",
        fail: "これでは近隣の営業に差し支えます。倒壊方向を再計算してください。",
        failRate: "両隣への被害はありませんが、解体率が基準に届いていません。残った建材を確認し、やり直してください。",
        failTimeout: "両隣は無事ですが、作業時間内に現場が静止しませんでした。配置を見直してください。",
        excellent: "お見事です。あの狭い敷地で完璧な制御……評判どおりの腕前ですね。",
      },
      assets: { "left-house": "左隣の住宅", "right-house": "右隣の住宅" },
    },
    7: {
      name: "金庫だけは守って！",
      location: "難波・現場 07",
      brief: "家は壊してええ。でも金庫は傷を軽く済ませてな。",
      hints: [
        "クッション材が落下物を直接受けると衝撃をやわらげます。",
        "金庫の真下だけでなく、建材が先に落ちる場所も考えてみましょう。",
      ],
      client: {
        name: "金庫の荷主",
        quote: "建物は好きに解体して構いません。ですが、中の金庫だけはどうか損傷を軽く抑えていただきたいのです……。",
        pass: "おお、金庫は無事に回収できましたな。胸をなで下ろしましたよ、感謝いたします。",
        fail: "ああっ、いけない……その衝撃では金庫が保ちません。受け止め方をもう一度ご検討ください。",
        failRate: "金庫は無事なようですが、まだ建物の方が片づき切っていないようですな。残った建材をご確認いただけますか。",
        failTimeout: "金庫の傷は抑えられたようですが、時間までに現場の動きが止まりませんでしたな。配置を少し整えてもう一度お願いいたします。",
        excellent: "なんと、傷ひとつなく……！ 素晴らしい配慮です、あなた方に託して本当によかった。",
      },
      assets: { safe: "金庫" },
    },
    8: {
      name: "社長の秘密倉庫",
      location: "難波・現場 08",
      brief: "奥の保管箱は持って帰るで。ジャッキで下から押すと、どない動くやろ？",
      hints: [
        "ジャッキは地面の印から真上の1階梁を押し上げます。地面の印にカーソルを合わせると、どの梁を持ち上げるか確認できます。",
        "保管箱の真下だけでなく、反対側の梁を持ち上げて建物を傾けることで、箱の落ち方をゆるやかに変えられます。",
        "★3（保管箱無傷・1,150 WC以内・95%以上）を狙うなら、ジャッキの傾きと最小限の切断を組み合わせてクッションなしで優しく降ろす手もあります。",
      ],
      client: {
        name: "倉庫の社長",
        quote: "奥の保管箱はワシが持ち帰るんでね。ジャッキで下からぐいっと押したら、どない傾くか試してみなはれ。フフッ。",
        pass: "おっ、なかなかやるやないか。箱もちゃんと回収できたし、上出来や。",
        fail: "おいおい、大事な箱を雑に扱わんといてや。もうちょっと器用にやってくれへんか？",
        failRate: "箱の方は無事やけど、倉庫がまだ残っとるがな。もうちょいスッキリ片づけてくれへんか？",
        failTimeout: "箱は守れたみたいやけど、時間内に瓦礫が落ち着かんかったな。段取りを少し変えてもっかい頼むで。",
        excellent: "ほぉ〜、お見事！ 傷ひとつ付けんとは大した腕や。中身のことは……まあ、聞かんときなはれ。",
      },
      assets: { box: "保管箱" },
    },
    9: {
      name: "工場長の無茶振り",
      location: "難波・現場 09",
      brief: "右の作業台にある大型機械は、まだ使うねん。そいつを守って工場を解体や。",
      hints: [
        "機械は重く、周りの建材にも影響します。",
        "通常型の範囲を機械から離して試せます。プレビューで重なりを確認しましょう。",
      ],
      client: {
        name: "工場長",
        quote: "右の作業台にある大型機械は、まだまだ現役で使うねん。そいつを傷つけんと工場だけキレイに解体せえ！",
        pass: "おう、機械は無事か！ 上等や、これで次の工場でもすぐ動かせるわ。",
        fail: "アホか、そいつ壊したら仕事にならんねん！ 範囲と段取り、もう一回練り直せ！",
        failRate: "おう、機械は守れとるやないか！ ただ工場がまだ残っとるぞ、最後までキレイに片づけろ！",
        failTimeout: "機械は無事やけど、時間内に現場が静まり切らんかったな！ 崩れ方を調整してもっかいや！",
        excellent: "ガハハ、やるやんけ！ 機械はピンピン、工場は更地や。あんたら本物の現場屋やな！",
      },
      assets: { machine: "大型機械" },
    },
    10: {
      name: "マンション解体大作戦",
      location: "難波・現場 10",
      brief: "上の階ほど床が小さいマンションや。階を切り替えて支えのつながりを見てな。",
      hints: [
        "上層の床がどの柱までつながっているかを観察。",
        "全体表示と階移動で、残った場所を探せます。",
      ],
      client: {
        name: "マンションの管理人",
        quote: "上の階ほど床面積が小さくなる構造です。階を切り替えながら、柱と支えのつながりをよく確認してください。",
        pass: "全フロアの解体を確認しました。丁寧な作業、ありがとうございます。",
        fail: "まだ上層や柱に残りがあるようです。各階をもう一度点検してください。",
        failTimeout: "作業時間内に瓦礫が完全に静止しませんでした。崩れ方が落ち着くよう、配置を見直してください。",
        excellent: "隅々まで完璧な解体です。この規模のマンションをこれほど綺麗に……立派なお仕事でした。",
      },
      assets: {},
    },
    11: {
      name: "駐車場が崩れへん！",
      location: "難波・現場 11",
      brief: "横に長い立体駐車場や。柱が多いから、片側だけ崩しても終わらへんで。",
      hints: [
        "広い床のどこが続いているか、左右にパンして確認。",
        "取り残された側にも、まだ支柱があるかもしれません。",
      ],
      client: {
        name: "駐車場の管理人",
        quote: "見ての通り、横にデカい立体駐車場だ！ 柱がぎっしりあるからな、片側だけ崩しても終わらんぞ！",
        pass: "ハハッ、スッキリ全部いったな！ さすがプロだ、助かったぜ！",
        fail: "おっと、まだ端っこの柱が踏ん張ってるぞ！ 左右ぜんぶ見回してもう一回いこうぜ！",
        failTimeout: "おっと、時間内に瓦礫が落ち着き切らなかったな！ もう少し早く静まる配置でリベンジだ！",
        excellent: "うおおっ、完璧に更地じゃねえか！ あの頑丈な駐車場を一発で片づけるとは最高だぜ！",
      },
      assets: {},
    },
    12: {
      name: "傾いた豪邸",
      location: "難波・現場 12",
      brief: "右に張り出した豪邸や。塀の向こうに迷惑かけんようにな。",
      hints: [
        "上の増築と重量物が右に寄っています。",
        "精密型の狭い範囲で、右隣の家を巻き込まずに接合部へ作用を集中できます。",
      ],
      client: {
        name: "豪邸の依頼主",
        quote: "ご覧のとおり右に張り出したお屋敷ですの。塀の向こうのお隣様に、くれぐれもご迷惑をかけないようになさいませ。",
        pass: "まあ、お隣様も無事のようですわね。合格点を差し上げましょう。",
        fail: "あら、これではご近所への体面が立ちませんわ。もっと繊細におやりなさいな。",
        failRate: "お隣様へのご迷惑はなかったようですわね。ただ、お屋敷がまだ残っておりますわ。最後まで綺麗に片づけてくださいませ。",
        failTimeout: "お隣様は無事でしたけれど、お時間までに現場が落ち着きませんでしたわね。もう一度段取りを整えてくださいませ。",
        excellent: "見事な手際ですこと！ 噂どおりの確かな腕前ですわね、お見それしましたわ。",
      },
      assets: { "right-house": "庭の隣家" },
    },
    13: {
      name: "幽霊屋敷の怪事件",
      location: "難波・現場 13",
      brief: "夜中に床が鳴る屋敷や。斜めに通った梁も見てから作業してな。",
      hints: [
        "金色の斜め材が、意外な場所へ荷重を伝えています。",
        "上の斜材と地面につながる斜材を見分けましょう。",
      ],
      client: {
        name: "屋敷の管理人",
        quote: "夜中になると床がギシギシ鳴る屋敷でしてね……。斜めに通った梁のつながりも、よく見てから手を着けなされ……。",
        pass: "ふふ……ようやく屋敷も静かになりましたな。これで夜も安らかでしょう……。",
        fail: "おや、まだ何かが残っておるようですな……。斜めの支えを見落としてはいませんかな？",
        failTimeout: "おや……時間になっても、まだどこかが揺れておるようですな。落ち着いて崩れる段取りをもう一度……。",
        excellent: "お見事……。頑固な屋敷も綺麗さっぱり成仏しましたな。ふふふ……。",
      },
      assets: {},
    },
    14: {
      name: "会社存亡の大仕事",
      location: "難波・現場 14",
      brief: "隣の事務所とサーバーの両方を守ってくれ。これは会社の看板がかかった仕事や。",
      hints: [
        "サーバーの落下先と隣の事務所は別々に守ります。",
        "結果でどちらに当たったかを確かめられます。",
      ],
      client: {
        name: "元請けの担当者",
        quote: "隣の事務所と内部のサーバー、両方を確実に守ってくれ。お前たちの会社の看板がかかった仕事だ。",
        pass: "よし、内外とも基準をクリアしたな。見込んだとおりの腕前だ。",
        fail: "この結果では引き渡せん。保護対象のどちらに負荷がかかったか確認し、やり直してくれ。",
        failRate: "事務所とサーバーは守り切ったが、解体率が基準に達していない。残った建材を確認してやり直してくれ。",
        failTimeout: "保護対象に問題はないが、制限時間内に現場が静止しなかった。崩れ方を調整して再挑戦してくれ。",
        excellent: "非の打ち所がない仕上がりだ。これなら最後の大型案件も安心して任せられる。",
      },
      assets: { office: "隣の事務所", server: "サーバー" },
    },
    15: {
      name: "難波最後の大解体",
      location: "難波・現場 15",
      brief: "難波の高層ビルや。通りを傷つけず、1階脇の端末も回収して、最後まで仕事を決めよう。",
      hints: [
        "上が細く、下に張り出した床があります。",
        "下の機器に先に落ちる建材と、外に飛び出る長い梁を見分けましょう。",
      ],
      client: {
        name: "元請けの担当者",
        quote: "難波の八階建て高層ビルだ。通り沿いの建物を傷つけず、1階脇の管理端末も守り抜いて、最後まで仕事を決めよう。",
        pass: "見事やり遂げたな。難波の一等地でこの仕事ぶり……お前たちに任せて正解だった。",
        fail: "惜しいな。八階建ては甘くないが、ここまで来たお前たちなら必ず解ける。もう一度挑んでくれ。",
        failRate: "通りも端末も無事だが、まだ解体率が基準に届いていない。残った構造を確認して、最後を決め切ってくれ。",
        failTimeout: "保護対象は守り抜いたが、制限時間内に現場が静止し切らなかった。崩れ方を整えて、もう一度挑んでくれ。",
        excellent: "完璧だ……！ 通りも端末も無傷でこの解体精度、文句なしに難波一の解体業者だ。",
      },
      assets: { street: "通り沿いの建物", terminal: "管理端末" },
    },
  },

  en: {
    1: {
      name: "First Job! Shack Attack",
      location: "Namba · Site 01",
      brief: "I need this old wooden house cleared out, dear. Try starting with the cutter first.",
      hints: [
        "Select the Cutter to highlight severable joints. Trace the 1F column bases and upper beam joints to predict how the whole frame will fold.",
        "Even after freeing the ground-floor bases, a rigid frame linked at the top can stay propped above the dashed clearance line.",
        "Fewer cuts earn more stars (★3: ≤ 4 tools & ≥ 98%). If pieces remain standing, click them under 'Uncounted Members' to spot what held them up.",
      ],
      client: {
        name: "Neighborhood Client",
        quote: "Could you clear out this old wooden house for me, dear? Try starting with the cutter first.",
        pass: "Oh, bless you! The yard looks so open and tidy now. Thank you kindly!",
        fail: "Oh my, a bit of it is still standing. Take your time and give it another try, dear.",
        failTimeout: "Oh dear, the rubble hadn't quite finished settling before time ran out. Try tweaking your cuts a little.",
        excellent: "My goodness, how tidy—and gentle on my purse too! I'll be sure to tell the whole block about you!",
      },
      assets: {},
    },
    2: {
      name: "Penny-Pincher's House",
      location: "Namba · Site 02",
      brief: "Keep expenses to the bare minimum. Left floor or right floor—calculate carefully where to drop the weight.",
      hints: [
        "A Weight drives heavy load into the supports below—compare 1F vs. 2F and left vs. right to predict which side tips best.",
        "When overloaded supports snap on their own, you need fewer Cutters—combining Weight and Cutter is the key to saving budget.",
        "Aiming for ★3 (Cost ≤ 900 WC & ≥ 98%)? Test whether dropping a Weight to break a remaining support costs less than cutting every joint.",
      ],
      client: {
        name: "Frugal Landlord",
        quote: "Keep every last Wreck Credit in check, got it? Left floor or right floor—calculate carefully where you drop that weight.",
        pass: "Hmph... Came in under budget, I suppose. Fine, I'll pay what we agreed.",
        fail: "Hey! Trying to bleed my wallet dry? Go back and figure out a cheaper plan!",
        failRate: "Hey, you left part of the house still standing! Rethink where you put that weight and those cuts.",
        failTimeout: "Running out of time before the rubble settles? Find a cleaner way to drop it!",
        excellent: "Well, well! Spotless work AND money left over? Maybe you're worth your salt after all!",
      },
      assets: {},
    },
    3: {
      name: "Stubborn Old Farmhouse",
      location: "Namba · Site 03",
      brief: "This traditional house has been expanded over the years. There's an extra diagonal brace right in the middle—don't underestimate it.",
      hints: [
        "The differently colored diagonal brace has joints of its own.",
        "Even if debris looks toppled, anything still connected to the ground won't count as demolished.",
      ],
      client: {
        name: "Old Home Owner",
        quote: "This old house was built to last and added onto twice. There's a diagonal brace running right through the middle—don't take it lightly.",
        pass: "Hmph, brought it down clean. Fine craftsmanship—even against old-school joinery.",
        fail: "See? Told you it wouldn't budge easily. Study how the posts and braces tie together.",
        failTimeout: "The wreckage didn't settle before the clock ran out. Adjust the collapse and try again.",
        excellent: "Magnificent... You read every joint in the frame. That's the work of a true craftsman.",
      },
      assets: {},
    },
    4: {
      name: "Scary Next-Door Neighbor!",
      location: "Namba · Site 04",
      brief: "Whatever you do, don't scratch the house on the left! Please think carefully about where to anchor the wire.",
      hints: [
        "Connecting a ground anchor to a beam pulls it along the taut line.",
        "Check the site log in the results to see which side made contact.",
      ],
      client: {
        name: "Anxious Shopkeeper",
        quote: "Please, whatever you do, do NOT scratch the house on the left! Be super careful where you hook that wire...!",
        pass: "Phew... Thank goodness! Not a mark on the left house! I won't be getting chewed out tonight!",
        fail: "Eek! I can't face the neighbors like this! Please rethink the pull direction and try again!",
        failRate: "Phew, the neighbor's house is safe... but too much of my building is still up! Could you clear a bit more of it?",
        failTimeout: "The neighbor's house is untouched, thank goodness—but the rubble didn't settle in time! Could you adjust the setup slightly?",
        excellent: "Incredible—not a single scratch! Thank you so much, I can finally sleep tonight!",
      },
      assets: { "left-house": "Left Neighbor" },
    },
    5: {
      name: "Shopping-Street Ruckus",
      location: "Namba · Site 05",
      brief: "Our famous alley sign stands right next door! Clear out the old shop without touching a hair on that sign!",
      hints: [
        "The thin support pole of the sign counts as part of the protected target.",
        "Watch which direction the long outer beams swing as the building drops.",
      ],
      client: {
        name: "Arcade Shopkeeper",
        quote: "Our famous alley sign is right there! Clear out the old shop and don't lay a scratch on that sign, alright?!",
        pass: "Yes!! Our sign came through without a dent! You folks sure know your stuff!",
        fail: "Hey, hey! Hit our landmark sign and the whole arcade will riot! Give it another go!",
        failRate: "Hey, the sign's spotless—nice! Just gotta knock down the rest of the old shop now!",
        failTimeout: "The sign's fine, but the rubble didn't settle before time ran out! Tweak the setup and run it again!",
        excellent: "Unbelievable! Not a speck of dust on the sign—next round of takoyaki's on me!",
      },
      assets: { sign: "Arcade Sign" },
    },
    6: {
      name: "Squeezed Three-Story",
      location: "Namba · Site 06",
      brief: "Both neighboring shops are open for business. Plan where the taller side will fall before you begin.",
      hints: [
        "Only the left side rises to a third floor.",
        "Changing anchor points or attachment heights alters which way the building tips.",
      ],
      client: {
        name: "District Owner",
        quote: "Both neighbors are open for business. Plan where the taller side will drop before you touch a thing.",
        pass: "Zero disruption to either neighbor. Verified. Clean, dependable work.",
        fail: "This won't do—both shops have customers inside. Recalculate your collapse path.",
        failRate: "Both neighbors are intact, but the Demolition Rate is still short of spec. Check what remained standing and try again.",
        failTimeout: "Both neighbors are safe, yet the debris failed to settle within the time limit. Adjust your setup.",
        excellent: "Textbook control in a razor-thin lot. Looks like your new reputation is well earned.",
      },
      assets: { "left-house": "Left Neighbor", "right-house": "Right Neighbor" },
    },
    7: {
      name: "Save the Safe!",
      location: "Namba · Site 07",
      brief: "Tear the house down as you please, but please keep damage to the safe inside to a minimum.",
      hints: [
        "A Cushion softens impact only when falling objects directly hit it.",
        "Think not just about what's beneath the safe, but which beams fall first.",
      ],
      client: {
        name: "Safe Owner",
        quote: "Demolish the house however you wish—just please, keep damage to the safe inside to a bare minimum...",
        pass: "Ah, the safe was recovered intact! What a tremendous relief. My sincerest thanks.",
        fail: "Oh dear... The safe cannot withstand a jolt like that. Please reconsider how to cushion the fall.",
        failRate: "The safe appears unharmed, yet too much of the house remains standing. Please check the uncounted pieces.",
        failTimeout: "The safe seems alright, though the site did not settle before time ran out. Please refine the setup and try once more.",
        excellent: "Not a single blemish...! Remarkable care. I am truly glad I entrusted this to your crew.",
      },
      assets: { safe: "Safe" },
    },
    8: {
      name: "The Boss's Secret Vault",
      location: "Namba · Site 08",
      brief: "That storage crate in the back is coming home with me. Let's see how she tips if you push up with a jack.",
      hints: [
        "Jacks push upward on the 1F beam directly above a ground anchor—hover the ground markers to preview which beam each spot lifts.",
        "You don't have to lift directly beneath the storage crate; lifting the opposite beam tips the frame and softens how the crate comes down.",
        "Aiming for ★3 (Crate intact, ≤ 1,150 WC, ≥ 95%)? Combining a Jack's tilt with selective cuts can land the crate unscratched without even needing a Cushion.",
      ],
      client: {
        name: "Flashy President",
        quote: "That crate in the back is coming home with me. Push up from underneath with a jack and see how she tips, heh.",
        pass: "Not bad at all! Crate's safe and sound—nicely played.",
        fail: "Whoa there, easy with my precious cargo! Show a little finesse next try, yeah?",
        failRate: "Crate looks fine, sure—but the warehouse is still half up! Finish flattening the place, yeah?",
        failTimeout: "Crate's safe, though the rubble never settled in time. Adjust your setup and give it another shot.",
        excellent: "Ho-ho, spotless! Not a scratch on it. As for what's inside... let's keep that between us, shall we?",
      },
      assets: { box: "Storage Crate" },
    },
    9: {
      name: "Factory Chief's Tall Order",
      location: "Namba · Site 09",
      brief: "That heavy machine on the right platform still runs! Keep it safe and level the rest of the factory!",
      hints: [
        "The machinery is heavy and affects the surrounding beams as it shifts.",
        "Keep the Dynamite's orange radius away from the machine—check the preview ring before placing.",
      ],
      client: {
        name: "Factory Chief",
        quote: "That heavy rig on the right platform? Still got years left in her! Keep it in one piece and flatten the factory!",
        pass: "Ha! Rig's still solid! Good work—we'll have her humming in the new shop tomorrow.",
        fail: "Are you nuts?! Wreck that rig and I'm out of business! Check your blast radius and try again!",
        failRate: "Good job keeping the rig safe—now finish leveling the rest of the factory!",
        failTimeout: "Rig came through fine, but the site didn't settle before the buzzer! Tweak the collapse and run it again!",
        excellent: "Bahaha, now that's what I call skill! Rig's mint, factory's flat—you're real pros!",
      },
      assets: { machine: "Heavy Machine" },
    },
    10: {
      name: "Operation: High-Rise",
      location: "Namba · Site 10",
      brief: "Each upper floor is narrower than the one below. Switch floor views and trace how the supports connect.",
      hints: [
        "Observe which columns carry the narrower upper floors.",
        "Use Fit View and the floor switcher to spot any remaining sections.",
      ],
      client: {
        name: "Building Manager",
        quote: "Each upper floor tapers in narrower than the last. Switch floor views and carefully trace how the supports connect.",
        pass: "All five floors cleared as scheduled. Thank you for the methodical work.",
        fail: "Some upper framing and columns remain standing. Please inspect each floor once more.",
        failTimeout: "Debris was still shifting when the time limit expired. Please adjust the collapse so it settles sooner.",
        excellent: "Immaculate from top to bottom. Bringing down an apartment block this cleanly is truly impressive.",
      },
      assets: {},
    },
    11: {
      name: "The Stubborn Parking Deck",
      location: "Namba · Site 11",
      brief: "This parking garage stretches wide with tons of pillars! Dropping just one side won't get the job done!",
      hints: [
        "Pan left and right to see how the wide floor spans connect.",
        "Check the far end for leftover columns still holding up the deck.",
      ],
      client: {
        name: "Parking Manager",
        quote: "Big wide parking deck, loaded with pillars! Dropping just one side won't finish this beast!",
        pass: "Haha! Down she goes, end to end! Real pros—appreciate it!",
        fail: "Whoa, looks like the far pillars are still hanging tough! Pan across and give it another swing!",
        failTimeout: "Whoa, the rubble didn't finish settling before time ran out! Adjust the drop and take another swing!",
        excellent: "Woooah, flat as a pancake! Taking out this monster so cleanly—you guys rock!",
      },
      assets: {},
    },
    12: {
      name: "The Leaning Mansion",
      location: "Namba · Site 12",
      brief: "This estate leans sharply to the right. Kindly ensure you cause no disturbance beyond the garden wall.",
      hints: [
        "Both the upper extension and heavy furniture pull weight toward the right.",
        "Use Precision TNT's tight radius to focus on key joints without hitting the neighboring house.",
      ],
      client: {
        name: "Estate Madam",
        quote: "As you can see, the estate overhangs sharply to the right. Kindly ensure nothing crosses my neighbor's garden wall.",
        pass: "Well, the neighbors remain undisturbed. Passing marks, I suppose.",
        fail: "Good heavens—think of the scandal! Do try a more delicate touch next time.",
        failRate: "At least the neighbors were spared, though too much of the estate remains upright. Kindly finish the job properly.",
        failTimeout: "The neighbors are undisturbed, yet the grounds failed to settle in time. Please refine your approach.",
        excellent: "Exquisite precision! The rumors of your skill were no exaggeration. Consider me impressed.",
      },
      assets: { "right-house": "Garden Neighbor" },
    },
    13: {
      name: "The Haunted Manor Mystery",
      location: "Namba · Site 13",
      brief: "The floorboards creak at midnight in this manor... Best inspect the diagonal beams before you get to work.",
      hints: [
        "The gold diagonal braces carry load into unexpected spots.",
        "Distinguish between upper braces and braces anchored to the ground.",
      ],
      client: {
        name: "Manor Caretaker",
        quote: "The floorboards creak all by themselves at midnight here... Best study those diagonal beams before you start...",
        pass: "Heh heh... The old manor is finally quiet. Peaceful nights ahead at last...",
        fail: "Oh my... Something still clings to this place. Did you overlook a diagonal brace?",
        failTimeout: "Oh my... Even as time ran out, something was still stirring in the rubble. Try a steadier collapse...",
        excellent: "Splendid... Even this stubborn old house has finally been laid to rest. Heh heh heh...",
      },
      assets: {},
    },
    14: {
      name: "Make-or-Break Contract",
      location: "Namba · Site 14",
      brief: "Protect both the office next door and the server inside. Your company's reputation is riding on this job.",
      hints: [
        "Protect the server's landing zone and the neighboring office separately.",
        "Check the result log to see which target took impact.",
      ],
      client: {
        name: "Prime Contractor",
        quote: "Protect both the neighboring office and the server inside. Your company's reputation is riding on this job.",
        pass: "Solid. Both interior and exterior cleared spec. Just the craftsmanship I expected.",
        fail: "I can't sign off on this. Review which target took the load and rework your plan.",
        failRate: "Both the office and server came through intact, but the Demolition Rate is still short of spec. Check what's left standing and run it back.",
        failTimeout: "Both protected targets held up, yet the site didn't settle before the deadline. Refine the collapse and try again.",
        excellent: "Flawless execution. After seeing that, I have zero doubts handing you the main Namba tower.",
      },
      assets: { office: "Next-Door Office", server: "Server" },
    },
    15: {
      name: "Namba's Grand Finale",
      location: "Namba · Site 15",
      brief: "An eight-story Namba high-rise. Keep the streetfront untouched, recover the ground-floor terminal, and bring this one home.",
      hints: [
        "The tower narrows at the top while lower floors overhang outward.",
        "Separate beams that drop onto the ground equipment from long beams that swing outward.",
      ],
      client: {
        name: "Prime Contractor",
        quote: "An eight-story Namba high-rise. Keep the streetfront untouched, protect the ground-floor terminal, and bring this one home.",
        pass: "You pulled it off. Right in the heart of Namba, too—picking your crew was the right call.",
        fail: "Close. Eight stories don't forgive mistakes, but if anyone can crack it, it's your team. Run it back.",
        failRate: "Streetfront and terminal are both safe, but the Demolition Rate is still short. Check the remaining structure and finish strong.",
        failTimeout: "Protected targets held up fine, though the debris didn't settle before time expired. Tighten the collapse and run it back.",
        excellent: "Perfection. Streetfront spotless, terminal intact—hands down, the #1 demolition crew in Namba.",
      },
      assets: { street: "Streetfront Bldg.", terminal: "Control Terminal" },
    },
  },
};

// ---------------------------------------------------------------------------
// Audio Track Titles
// ---------------------------------------------------------------------------

const TRACK_LABELS = {
  ja: {
    title: "難波のインチキ解体屋",
    plan1: "図面とにらめっこ（下町編）",
    plan2: "図面とにらめっこ（繁華街編）",
    plan3: "図面とにらめっこ（難関物件編）",
    action: "ドカンといこか！",
    story: "ゲンさんとミキ",
    ending: "ほんまもんの解体屋",
  },
  en: {
    title: "Namba's Shadiest Wreckers",
    plan1: "Blueprint Blues (Downtown)",
    plan2: "Blueprint Blues (Arcade District)",
    plan3: "Blueprint Blues (Shady Estates)",
    action: "Let 'Er Rip!",
    story: "Gen-san & Miki",
    ending: "The Real Deal",
  },
};

// ---------------------------------------------------------------------------
// General UI Dictionary
// ---------------------------------------------------------------------------

const UI = {
  ja: {
    pageTitle: "インチキ解体業者",
    pageDesc: "道具を置いて、崩し方を考える。全6章・15の現場に挑む2D物理解体パズル。",
    brandTitle: "インチキ解体業者",
    brandSubtitle: "",

    // Title screen
    titleContinue: "つづきから",
    titleNew: "はじめから",
    titleStory: "ストーリー",
    titleOptions: "設定",
    titleStoryHeading: "ストーリー",
    titleOptionsHeading: "設定",
    returnToTitle: "タイトルへ戻る",
    close: "閉じる",

    // HUD & Toolbox
    rateLabel: "解体率",
    rateTentative: "暫定解体率",
    rateFinal: "確定解体率",
    budgetRemaining: "残り予算",
    reset: "リセット",
    runStart: "解体開始",
    runRunning: "解体中",
    runToEdit: "配置編集へ",
    runVerify: "表示検証",
    toolsHeading: "道具",
    helpBtn: "操作ガイド",
    settingsBtn: "設定",
    newGameBtn: "最初から遊ぶ",
    menuTitle: "現場を選ぶ",
    storyMenuSummary: "ストーリーを見返す",
    gameMenuTitle: "現場選択・ストーリー",
    devSummary: "開発者向け",
    devDebug: "デバッグ表示",
    devTestSite: "カメラ検証棟・20階",

    // Sidebar / Mission
    missionTitle: "依頼書",
    missionClose: "閉じる",
    missionOpen: "開く",
    statsHeading: "現場データ",
    hintHeading: "ヒント",
    hintShow: "ヒントを表示",
    hintNext: "次のヒント",
    hintAllShown: "すべて表示済み",

    // Bottom UI & Dock
    modeEdit: "配置モード",
    modeRunning: "解体中",
    modeResult: "結果確認",
    cancelLink: "接続を中止",
    outlineLabel: "元の形",
    resultToggleShow: "結果を表示",
    resultToggleReturn: "結果に戻る",
    placementPriority: "設置点を優先",
    placementPriorityOnTitle: "優先を解除すると、設置済みの道具を先に選べます。",
    placementPriorityOffTitle: "道具と重なった設置点をクリックしたいときに使います。",
    pause: "一時停止",
    resume: "再開",
    pausedStatus: "一時停止中",
    wheelHint: "ホイールでズーム",
    zoomOutAria: "縮小",
    zoomInAria: "拡大",
    zoomLevelAria: "表示倍率",
    panBtn: "移動",
    panTitle: "押してから現場をドラッグ。中ボタンでも移動できます。",
    fitBtn: "全体表示",
    floorLabel: "階移動",
    floorAll: "全体",
    floorRoof: "屋上",
    floorCustom: "手動表示",
    removeEquipment: "取り外す",
    skipGuide: "スキップ",
    storySkip: "スキップ",
    storyNext: "次へ",
    storyClose: "閉じる",

    // Manual Dialog
    manualHeading: "操作ガイド",
    manualSteps: [
      "道具箱から道具を選び、現場の印をクリック。",
      "必要な道具を置いたら「解体開始」。予算と依頼条件に注意。",
      "結果から「配置を修正」で編集、「同じ配置で再挑戦」で再実行できます。",
      "置いた道具をクリックすると、取り外せます。印と道具が重なる場合は「設置点を優先」を使えます。",
      "ホイールでカーソル位置を中心に拡大・縮小。「移動」をオンにしてドラッグするか、中ボタンでドラッグ。「全体表示」で元の視点に戻せます。階を選ぶとその高さへ移動します。",
    ],
    manualKeysHtml: "<kbd>1</kbd>〜<kbd>5</kbd> 道具選択　<kbd>Esc</kbd> 選択解除　<kbd>Space</kbd> 一時停止",
    replayGuide: "この現場の操作ガイドを再生",

    // New Game Dialog
    newGameTitle: "最初から遊びますか？",
    newGameWarning: "このブラウザに保存した星評価と解放状況を消去し、ステージ1から始めます。消去した記録は元に戻せません。",
    newGameCancel: "キャンセル",
    newGameConfirm: "はい",
    newGameError: "保存した記録を消去できませんでした。",

    // Status & Validation messages
    defaultStatus: "道具を選んで現場に配置",
    panHint: "現場をドラッグして移動。もう一度「移動」を押すと道具操作に戻ります。",
    priorityOnHint: "重なった印を優先します。もう一度押すと道具を優先します。",
    linkCanceled: "接続を中止しました。",
    linkCanceledRetry: "接続を中止しました。固定点から選び直せます。",
    linkInvalidTarget: "接続先を選べません。光っている対象の印をクリックしてください。",
    clickOffTarget: "設置点から外れています。光っている印を選んでください。",
    pickGroundFirst: "先に地面の固定点を選んでください。",
    anchorPickedJack: "地面を選びました。真上の梁をクリックしてください。",
    anchorPickedWire: "地面を選びました。引っ張る建材をクリックしてください。",
    needLinkFinish: "接続先が未選択です。接続を完了するか、接続を中止してください。",
    needOneTool: "先に道具を1つ以上置いてください。",
    overBudget: "予算を超えています。",
    watchUntilQuiet: "現場が静まるまで見守りましょう。",
    restoredSetup: "前回の配置を引き継ぎました。道具を置き直せます。",
    errNotAllowed: "この現場では使えません。",
    errNoBudget: "予算が足りません。",
    errAlreadyPlaced: "すでに設置済みです。",
    errPickJoint: "接合部を選んでください。",
    errPickBurstPoint: "作用を与える印を選んでください。",
    errPickBeam: "梁の上を選んでください。",
    errPickGround: "地面の印を選んでください。",
    errPickBoth: "地面と建材の両方を選んでください。",
    errPickJackBeam: "地面の真上にある1階の梁を選んでください。",
    errPickWireDist: "引く向きが分かるよう、離れた地面の印を選んでください。",

    // Dynamic formatters
    jobNumber: (n, total) => `依頼 ${String(n).padStart(2, "0")} / ${String(total).padStart(2, "0")}`,
    devJobLabel: "開発用",
    chapterHeading: (num, name) => `第${num}章 ${name}`,
    unlockAfterPrev: "前の現場をクリアすると解放",
    unlockAtJob: (job) => `依頼${job}で解放`,
    storyLocked: (title) => `${title}（未解放）`,
    placedCount: (n) => `配置済み ${n}点`,
    clockText: (sec, limit) => `作業時間 ${sec.toFixed(1)} / ${limit}秒`,
    spentText: (used, max) => `使用 ${used} ／ 上限 ${max}`,
    goalText: (goal, hasAssets) => `目標 ${goal}%以上${hasAssets ? "・保護条件あり" : ""}`,
    goalDevText: "表示検証・20階",
    condRate: "解体率",
    condRateVal: (goal) => `${goal}%以上`,
    condCost: "工事費",
    condCostVal: (max) => `${max}以内`,
    condTol: (tol) => (tol ? `許容損傷 ${tol}点まで` : "無傷"),
    starRulePlus: " ＋ ★2の条件",
    starRuleCost: (v) => `費用 ${v}以内`,
    starRuleRate: (v) => `解体率 ${v}%以上`,
    starRuleTools: (v) => `道具 ${v}点まで`,
    starRuleUndamaged: "保護対象すべて無傷",
    starRuleJoin: "・",
    lastRatingFail: "直近 未達成",
    lastRatingStars: (n) => `直近 ★${n}`,
    bestStarsAria: (n) => `最高 星${n}つ`,
    starsAria: (n) => `星${n}つ`,
    placingTool: (name) => `${name}を配置中`,
    placedToast: (desc, count) => `${desc}を配置しました（${count}点）。`,
    removedToast: (name, refund) => `${name}を取り外しました。 ${refund} を予算に戻しました。`,
    sameToolHere: (place) => `${place}には同じ道具が設置済みです。`,
    unlockedToast: (name, desc) => `${name}を解放。 ${desc}`,
    unlockedJoin: "。",
    inRadius: (label, names) => `${label}｜範囲内：${names.join("・")}`,
    hoverFootTag: (label) => `${label}｜地面との支えを解除`,
    hoverBurstCount: (label, n) => `${label}｜対象 ${n}接合部`,
    hoverBurstWarn: (label, n, names) => `${label}｜対象 ${n}接合部・⚠ 範囲内：${names.join("・")}`,
    hoverJackPreview: (label, beam) => `${label}｜真上の${beam}を押し上げ`,
    linkState: (anchor) => `1/2 固定点：${anchor}　2/2 接続先を選択`,
    equipAria: (desc, part) => `設置済み ${desc}${part ? `・${part}` : ""}`,
    wirePartLine: "本体",
    wirePartAnchor: "地面側の固定点",
    wirePartTarget: "建材側の接続点",
    damageIntact: "無傷",
    damageLight: "少し傷ついた",
    damageHeavy: "大破",
    damageOverAria: "許容範囲を超えています",
    damageWithinAria: "許容範囲内です",
    hudProtSingle: (name, state) => `｜ ${name} ${state}`,
    hudProtMulti: (ok, total) => `｜ 保護条件 ${ok}/${total}`,

    // Guide dynamic strings
    guideStep1: (total, toolName) => `1 / ${total}　${toolName}を選ぶ`,
    guideStepFinal: (total, isCut) => `${total} / ${total}　${isCut ? "残りの支えを確認して解体開始" : "解体開始"}`,
    guideStepAnchor: "2 / 4　地面の固定点を選ぶ",
    guideStepPlace: (step, total, isLink, isCut) =>
      `${step} / ${total}　${isLink ? "つなぐ建材を選ぶ" : isCut ? "接合部に配置する" : "現場に配置する"}`,
    guideSelectCut: "ミキ「まずは道具箱の切断機を選んで、ゲンさん。」",
    guideSelectTool: (name) => `ミキ「${name}が使えるよ。道具箱から選んでみよう。」`,
    guideTurnOffPan: "ミキ「移動をオフにすると、現場の印を選べるよ。」",
    guideShortBudget: "ミキ「予算が足りないね。置いた道具を取り外せば、その分の予算が戻るよ。」",
    guidePickAnchor: (label, isWire) =>
      `ミキ「まずは${label}を選ぼう。${isWire ? "引っ張る方向を決めるよ。" : "持ち上げる位置を決めるよ。"}」`,
    guideFitView: "ミキ「印が見えないときは全体表示に戻してね。」",
    guideOpenGroup: "ミキ「道具のグループを開いてみよう。」",

    // Result panel
    resLastClear: "最後の依頼、完了！",
    resClear: "依頼完了！",
    resTimeout: "時間切れ",
    resFail: "依頼未達成",
    sceneLegendRem: "黄：残った建材",
    sceneLegendHit: "赤：損傷した衝突",
    sceneAfter: "解体後の現場",
    adviceSafeHit: "落ちた先を確認し、受け止める位置を見直せます。",
    adviceNeighborHit: "当たった側を確認し、引く方向を変えられます。",
    assetDamageTol: (d, tol) => ` · 損傷 ${fmtDamageVal(d, tol)} / 許容 ${tol}点`,
    assetDamageOver: " · 許容外",
    assetDamageOk: " · 条件内",
    bonusPass: "達成",
    bonusFail: "未達成",
    reasonStillStanding: (diff) => `解体率があと${diff}ポイント足りません。`,
    reasonTimeout: "作業時間の上限までに、現場の静止を確認できませんでした。",
    reasonAssetOver: (name) => `${name}の損傷が許容範囲を超えました。`,
    reasonSafeOver: "金庫の損傷が許容範囲を超えました。",
    reasonNeighborHit: "隣家に被害が出ました。",
    reasonOverBudget: "予算を超えました。",
    resSummary: (stars, best, isVerify) =>
      `今回 ${stars ? `★${stars}` : "未達成"} ／ 最高 ${best ? `★${best}` : "記録なし"}${isVerify ? "（検証プレイ・保存なし）" : ""}`,
    uncountedSummary: (n) => `解体率に入らなかった建材（${n}点）`,
    uncountedHigh: (top, limit) => {
      const [tStr, lStr] = fmtHighPair(top, limit);
      return `（上端 ${tStr}m ／ 基準 ${lStr}m）`;
    },
    uncountedFocus: (name, reason, highDetail) => `残った建材：${name}（${reason}）${highDetail}`,
    uncountedMore: (n) => `ほか ${n}点`,
    stage1FailTip: "ミキ「1階だけ切っても、上階の床や梁がつながったままだと基準線より上に残ります。現場を確認して、どこが支えになっているか見てみましょう。」",
    clearanceLine: (h) => `解体基準 ${h}m`,
    quietCheck: (q) => `静止確認 ${q.toFixed(2)} / 1.25秒`,
    lastMovingHeading: "最後に動いていた部材・道具",
    lastMovingItem: (name, sp, spin) => `${name}（移動 ${sp.toFixed(2)}m/s・回転 ${spin.toFixed(2)}rad/s）`,
    timelineSummary: "現場記録",
    timeSec: (t) => `${t.toFixed(1)}秒`,
    dtRate: "解体率",
    dtTime: "作業時間",
    ddTime: (sec, ticks) => `${sec.toFixed(1)}秒 ／ ${ticks}更新`,
    dtCost: "使用予算",
    dtSaved: "使わずに済んだ予算",
    btnRetry: "配置を修正",
    btnInspect: "現場を確認",
    btnRepeat: "同じ配置で再挑戦",
    btnNext: "次の依頼",
    btnEnding: "エンディングへ",
    quoteWrap: (text) => `「${text}」`,
    canvasAssetIntact: (name) => `✓ ${name} 無傷`,
    canvasAssetOk: (name, d, tol) => `△ ${name} (${fmtDamageVal(d, tol)}/${tol})`,
    canvasAssetOver: (name) => `✕ ${name} 損傷超過`,
    canvasBurstJoints: (n) => `${n}接合部`,
    outcomeHeadingClear: "作戦の決め手",
    outcomeHeadingFail: "成否を分けた要因",
    outcomePerfect: (saved) => `狙い通りの完全解体！ 予算を ${saved} 節約しました。`,
    outcomeActions: (items) => `効いた操作：${items.join(" ／ ")}`,
    outcomeActCut: (n) => `切断 ×${n}`,
    outcomeActBreak: (n) => `連鎖破断 ×${n}`,
    outcomeActWeight: "重りで荷重",
    outcomeActWire: "ワイヤー牽引",
    outcomeActJack: "ジャッキ押し上げ",
    outcomeActPad: "クッション緩衝",
    outcomeActBlast: "通常型爆破",
    outcomeActPrecise: "精密型爆破",
    outcomeAssetsSafe: (names) => `保護達成：${names.join("・")} 無傷`,
    outcomeNextStar: (star, gaps) => `★${star}まであと：${gaps.join("・")}`,
    gapCost: (diff) => `費用を ${diff} 抑える`,
    gapRate: (diff) => `解体率 +${diff}%`,
    gapTools: (diff) => `道具を ${diff}点 減らす`,
    gapUndamaged: "保護対象をすべて無傷（0.0）にする",
    outcomeFocusBtn: "現場で該当箇所を見る",
    outcomeCauseHit: (time, text) => `${time} — ${text}`,
    outcomeCauseRem: (name, reason) => `残った主要部材：${name}（${reason}）`,

    // Settings dialog (audio + gameplay + language)
    settingsSubtitle: "言語・サウンド・操作・表示の設定を変更できます（自動保存）",
    secLanguage: "言語 / LANGUAGE",
    langLabel: "表示言語",
    langDesc: "ゲーム内のテキストと会話の表示言語を切り替えます",
    secSound: "サウンド",
    volMaster: "全体音量",
    volBgm: "BGM音量",
    volSe: "効果音音量",
    nowPlaying: "再生中BGM",
    testSeBtn: "効果音テスト",
    secGameplay: "ゲームプレイ・表示",
    prefSpeedTitle: "解体時の標準再生速度",
    prefSpeedDesc: "解体開始時のスピードをあらかじめ指定します",
    prefOutlineTitle: "解体中に元の形を表示",
    prefOutlineDesc: "建物が崩れる前の輪郭をうっすら残して見比べやすくします",
    prefGuideTitle: "操作ガイドを表示",
    prefGuideDesc: "新しい道具が登場したときの説明パネルを表示します",
    prefMotionTitle: "演出をひかえめにする",
    prefMotionDesc: "爆発の波紋・砂煙・点滅アニメーションを抑えます",
    prefVfxTitle: "演出の強度",
    prefVfxDesc: "破片・土煙・衝撃波・揺れ・画面演出の強さを調整します",
    vfxFull: "標準",
    vfxReduced: "ひかえめ",
    vfxOff: "オフ",
    prefZoomTitle: "ホイールズームを反転",
    prefZoomDesc: "マウスホイール／トラックパッドの拡大縮小方向を逆にします",
    resetSettingsBtn: "設定を初期値に戻す",
    resetSaveBtn: "進行データを初期化…",
    muteAria: (ch, muted) => `${ch.toUpperCase()}を${muted ? "ミュート解除" : "ミュート"}`,

    // Canvas & structural terms
    protectedDefault: "保護対象",
    sideLeft: "左側",
    sideRight: "右側",
    sideCenter: "中央",
    shortLeft: "左",
    shortRight: "右",
    shortCenter: "中央",
    betweenPoints: (a, b) => `${a}と${b}の間`,
    pointGround: (idx) => `地面 ${idx}（左から）`,
    pointMember: (floor, side, isBeam) => `${floor}階・${side}の${isBeam ? "梁" : "柱"}`,
    jointBrace: (floor, side, isBase) => `${floor}階・${side}の斜め支え${isBase ? "下端" : "上端"}`,
    jointFoot: (side) => `1階・${side}柱の根元`,
    jointSeam: (floor, side) => `${floor}階・${side}の梁継ぎ目`,
    jointDeck: (floor, side) => `${floor}階・${side}の床接合部`,
    jointPost: (floor, side, isUpper) => `${floor}階・${side}柱の${isUpper ? "上端" : "下端"}`,
    duplicateSuffix: (label, idx) => `${label}（左から${idx}）`,
    remReasons: {
      supported: "地面とつながっている",
      outside: "敷地の外にある",
      high: "解体基準より高い",
      moving: "動いている",
      settling: "静止の確認中",
    },
    partKinds: {
      post: "柱",
      beam: "梁",
      floor: "床",
      furniture: "荷物",
      safe: "金庫",
      partition: "壁",
      ground: "地面",
      weight: "重り",
      pad: "クッション材",
      neighbor: "隣家",
      generic: "建材",
      blastEffect: "通常型の作用",
      preciseEffect: "精密型の作用",
    },
    partWithSide: (side, kind) => `${side}の${kind}`,
    evBlast: "通常型が広い範囲に作用",
    evPrecise: "精密型が狭い範囲に作用",
    evCut: (side) => `${side}のつながりを切断`,
    evBreak: (side) => `${side}のつながりが衝撃や負荷で外れた`,
    evWire: (target) => `ワイヤーが張り、${target}を引いた`,
    evWeight: (source) => `重りが${source}に荷重をかけた`,
    evJack: (target) => `ジャッキが${target}を下から押した`,
    evPad: (source) => `クッション材が${source}を受け止めた`,
    evAssetBlast: (target, source) => `${target}が${source}で損傷`,
    evNeighborHit: (source, target) => `${source}が${target}に当たった`,
    evNeighborFallback: (side) => `${side}の隣家`,
    evSafeHit: (target, source) => `${target}が${source}とぶつかった`,
    advSupported: (sideOpt) =>
      `${sideOpt ? `${sideOpt}の` : ""}支えが地面につながったままです。下の「解体率に入らなかった建材」から残った柱の位置を確認できます。`,
    advOutside: (side) => `${side}に敷地を出た建材があります。倒れる方向を変えてみましょう。`,
    advHigh: "解体基準（点線）より上に残った建材があります。下の項目をクリックすると、支え残しや積み上がりの場所を現場で確認できます。",
    advMoving: "まだ動いている建材があります。崩れ方を変えて、敷地内で早く静まる位置を探してみましょう。",

    // Accessibility labels
    ariaTitleScreen: "インチキ解体業者 タイトル画面",
    altTitleArt: "インチキ解体業者",
    ariaViewport: "解体現場",
    ariaCanvas: "建物の立面断面図。道具を選ぶと設置位置が表示されます。",
    ariaEquipLayer: "設置済みの道具",
    ariaEquipMenu: "設置済み道具の操作",
    ariaToolbox: "道具箱",
    ariaMission: "依頼書",
    ariaQuickGuide: "道具の操作ガイド",
    ariaCameraControls: "カメラ操作",
    ariaFloorControls: "階移動",
    ariaFloorSelect: "移動する階",
    ariaStoryPlayer: "ストーリー",
    ariaSetLang: "言語設定",
    ariaSetAudio: "サウンド設定",
    ariaSetGameplay: "ゲームプレイ・表示設定",
    ariaSetSpeed: "解体時の標準再生速度",
    ariaSetVfx: "演出の強さ",
    orientationHint: "横画面でのプレイをおすすめします",
    fullscreenEnter: "全画面表示",
    fullscreenExit: "全画面解除",
    prefFullscreenTitle: "全画面表示",
    prefFullscreenDesc: "ブラウザのバーを隠してゲーム画面を最大限に広げます",
    prefFullscreenOn: "全画面にする",
    prefFullscreenOff: "全画面を解除",
    iosFullscreenDesc: "共有メニューから「ホーム画面に追加」して起動すると、ブラウザバーなしの全画面で遊べます",
    pwaInstallBtn: "アプリとしてインストール",
    pwaInstallTitle: "アプリとしてインストール",
    pwaInstallDirectDesc: "ホーム画面やデスクトップから直接起動でき、オフラインでもプレイできます。",
    pwaInstallIosSteps: [
      "画面下（または右上）の「共有」ボタン（四角から上矢印）をタップします。",
      "メニューを下へスクロールし、「ホーム画面に追加」を選びます。",
      "右上の「追加」をタップすると、ホーム画面からアプリとして起動できます。",
    ],
    pwaInstallGenericSteps: [
      "ブラウザのメニュー（⋮ または ⋯）を開きます。",
      "「アプリをインストール」または「ホーム画面に追加」を選択します。",
      "※ iPhone / iPadはSafari、AndroidやPCはChrome / Edgeでのインストールに対応しています。",
    ],
    pwaInstallNoteIosSave: "※ iPhone / iPadでは、Safariとホーム画面から起動したアプリ版でセーブデータが別々に保存されます。設定の「セーブデータ引き継ぎ」で移行できます。",
    pwaInstallClose: "閉じる",
    pwaUpdateReady: "新しいバージョンがあります",
    pwaUpdateApply: "今すぐ更新",
    pwaUpdateLater: "あとで",
    pwaUpdating: "最新版を適用しています…",
    pwaOfflineMode: "オフラインでプレイ中",
    pwaOfflineReady: "オフラインプレイの準備ができました",
    pwaCachingProgress: (loaded, total) => `オフライン用データ取得中… (${loaded}/${total})`,
    pwaRotateTitle: "端末を横向きにしてください",
    pwaRotateDesc: "スマホのアプリ版は横画面・全画面でのプレイを標準としています。",
    pwaRotateDismiss: "このまま続ける",
    secAppData: "アプリ・データ管理",
    ariaSetAppData: "アプリとデータ管理",
    prefPwaInstallTitle: "アプリとしてインストール",
    prefPwaInstallDesc: "ホーム画面に追加して、ブラウザバーなしのアプリとして起動できます",
    prefPwaInstalledDesc: "アプリ版（PWA）として起動中です",
    prefPwaInstallGuideBtn: "手順を見る",
    prefPwaUpdateTitle: "バージョン・アップデート",
    prefPwaCheckBtn: "更新を確認",
    prefPwaUpToDate: "最新バージョンです",
    prefPwaChecking: "確認中…",
    prefPwaOfflineStatus: "オフライン（キャッシュ版で動作中）",
    prefSaveBackupTitle: "セーブデータ引き継ぎ",
    prefSaveBackupDesc: "進行状況・星・設定をファイルに書き出し／読み込みできます",
    prefSaveExportBtn: "書き出し",
    prefSaveImportBtn: "読み込み",
    prefSaveExportDone: "セーブデータを書き出しました",
    prefSaveImportDone: "セーブデータを読み込みました。再読み込みします…",
    prefSaveImportErr: "セーブデータの形式が正しくありません",
  },

  en: {
    pageTitle: "WRECK WORKS — Totally Legit Demolition Co.",
    pageDesc: "Place your gear and plan the collapse. A 2D physics demolition puzzle across 6 chapters and 15 Namba sites.",
    brandTitle: "WRECK WORKS",
    brandSubtitle: "Totally Legit Demolition Co.",

    // Title screen
    titleContinue: "Continue",
    titleNew: "New Game",
    titleStory: "Story",
    titleOptions: "Settings",
    titleStoryHeading: "Story",
    titleOptionsHeading: "Settings",
    returnToTitle: "Back to Title",
    close: "Close",

    // HUD & Toolbox
    rateLabel: "Demolition",
    rateTentative: "Live Rate",
    rateFinal: "Final Rate",
    budgetRemaining: "Budget",
    reset: "Reset",
    runStart: "Demolish",
    runRunning: "Running",
    runToEdit: "Edit Setup",
    runVerify: "Preview",
    toolsHeading: "Tools",
    helpBtn: "Guide",
    settingsBtn: "Settings",
    newGameBtn: "New Game",
    menuTitle: "Select Site",
    storyMenuSummary: "Replay Story",
    gameMenuTitle: "Site Select & Story",
    devSummary: "Developer",
    devDebug: "Debug Overlay",
    devTestSite: "Camera Test Tower (20F)",

    // Sidebar / Mission
    missionTitle: "Work Order",
    missionClose: "Hide",
    missionOpen: "Open",
    statsHeading: "Site Data",
    hintHeading: "Hint",
    hintShow: "Show Hint",
    hintNext: "Next Hint",
    hintAllShown: "All Hints Shown",

    // Bottom UI & Dock
    modeEdit: "Plan Mode",
    modeRunning: "Demolishing",
    modeResult: "Results",
    cancelLink: "Cancel Link",
    outlineLabel: "Outline",
    resultToggleShow: "Show Results",
    resultToggleReturn: "Back to Results",
    placementPriority: "Prioritize Pins",
    placementPriorityOnTitle: "Turn off to click placed tools first.",
    placementPriorityOffTitle: "Use when a placement marker sits behind an existing tool.",
    pause: "Pause",
    resume: "Resume",
    pausedStatus: "Paused",
    wheelHint: "Scroll to zoom",
    zoomOutAria: "Zoom out",
    zoomInAria: "Zoom in",
    zoomLevelAria: "Zoom level",
    panBtn: "Pan",
    panTitle: "Toggle on and drag to pan, or drag with the middle mouse button.",
    fitBtn: "Fit",
    floorLabel: "Floor",
    floorAll: "All",
    floorRoof: "Roof",
    floorCustom: "Custom",
    removeEquipment: "Remove",
    skipGuide: "Skip",
    storySkip: "Skip",
    storyNext: "Next",
    storyClose: "Close",

    // Manual Dialog
    manualHeading: "How to Play",
    manualSteps: [
      "Pick a tool from the left toolbox, then click a glowing marker on the site.",
      "Once your gear is set, press 'Demolish'. Keep an eye on your budget and protection rules.",
      "On the results screen, choose 'Edit Setup' to tweak placements or 'Retry Same Setup' to run it again.",
      "Click any placed tool to remove it and refund its cost. Use 'Prioritize Pins' if markers overlap placed gear.",
      "Scroll to zoom toward the cursor. Toggle 'Pan' (or middle-drag) to move around, 'Fit' to reset the view, or pick a floor to jump straight there.",
    ],
    manualKeysHtml: "<kbd>1</kbd>–<kbd>5</kbd> Select Tool &nbsp; <kbd>Esc</kbd> Deselect &nbsp; <kbd>Space</kbd> Pause",
    replayGuide: "Replay This Site's Tutorial",

    // New Game Dialog
    newGameTitle: "Start a New Game?",
    newGameWarning: "This will erase your saved star ratings and unlocked stages in this browser and restart from Site 01. This action cannot be undone.",
    newGameCancel: "Cancel",
    newGameConfirm: "Reset & Start",
    newGameError: "Could not clear saved progress.",

    // Status & Validation messages
    defaultStatus: "Pick a tool and place it on the site",
    panHint: "Drag the site to pan. Press 'Pan' again to return to tool placement.",
    priorityOnHint: "Overlapping markers take priority. Press again to prioritize placed gear.",
    linkCanceled: "Connection canceled.",
    linkCanceledRetry: "Connection canceled. Pick a ground anchor to try again.",
    linkInvalidTarget: "Invalid target. Click one of the glowing target markers.",
    clickOffTarget: "Missed the marker. Click directly on a glowing point.",
    pickGroundFirst: "Pick a ground anchor point first.",
    anchorPickedJack: "Ground anchor set. Now click the beam directly above it.",
    anchorPickedWire: "Ground anchor set. Now click the structural member to pull.",
    needLinkFinish: "Target not selected yet. Complete the link or cancel it first.",
    needOneTool: "Place at least one tool before starting demolition.",
    overBudget: "Total cost exceeds the budget.",
    watchUntilQuiet: "Watch until the dust settles.",
    restoredSetup: "Previous setup restored. Tweak your placements as needed.",
    errNotAllowed: "Not available on this site.",
    errNoBudget: "Not enough budget.",
    errAlreadyPlaced: "Already placed here.",
    errPickJoint: "Select a structural joint.",
    errPickBurstPoint: "Select a valid blast marker.",
    errPickBeam: "Select a point on a beam.",
    errPickGround: "Select a ground marker.",
    errPickBoth: "Select both a ground anchor and a beam or post.",
    errPickJackBeam: "Select a 1F beam directly above the ground point.",
    errPickWireDist: "Pick a ground anchor further away so the pull direction is clear.",

    // Dynamic formatters
    jobNumber: (n, total) => `Site ${String(n).padStart(2, "0")} / ${String(total).padStart(2, "0")}`,
    devJobLabel: "DEV",
    chapterHeading: (num, name) => `Ch. ${num} · ${name}`,
    unlockAfterPrev: "Clear the previous site to unlock",
    unlockAtJob: (job) => `Unlocks at Site ${job}`,
    storyLocked: (title) => `${title} (Locked)`,
    placedCount: (n) => `Placed: ${n}`,
    clockText: (sec, limit) => `Time ${sec.toFixed(1)} / ${limit}s`,
    spentText: (used, max) => `Spent ${used} / Limit ${max}`,
    goalText: (goal, hasAssets) => `Goal ${goal}%+${hasAssets ? " · Protection Active" : ""}`,
    goalDevText: "Preview · 20F",
    condRate: "Demolition Rate",
    condRateVal: (goal) => `${goal}% or more`,
    condCost: "Cost",
    condCostVal: (max) => `Up to ${max}`,
    condTol: (tol) => (tol ? `Max dmg ${tol} pts` : "No damage"),
    starRulePlus: " + ★2 goal",
    starRuleCost: (v) => `Cost ≤ ${v}`,
    starRuleRate: (v) => `Demolition ≥ ${v}%`,
    starRuleTools: (v) => `≤ ${v} tools`,
    starRuleUndamaged: "All protected intact",
    starRuleJoin: " · ",
    lastRatingFail: "Last: Failed",
    lastRatingStars: (n) => `Last: ★${n}`,
    bestStarsAria: (n) => `Best ${n} ${n === 1 ? "star" : "stars"}`,
    starsAria: (n) => `${n} ${n === 1 ? "star" : "stars"}`,
    placingTool: (name) => `Placing ${name}`,
    placedToast: (desc, count) => `Placed ${desc} (${count} total).`,
    removedToast: (name, refund) => `Removed ${name}. Refunded ${refund} to budget.`,
    sameToolHere: (place) => `The same tool is already placed at ${place}.`,
    unlockedToast: (name, desc) => `Unlocked ${name} — ${desc}`,
    unlockedJoin: " / ",
    inRadius: (label, names) => `${label} | In range: ${names.join(", ")}`,
    hoverFootTag: (label) => `${label} | Releases ground anchor`,
    hoverBurstCount: (label, n) => `${label} | ${n} ${n === 1 ? "joint" : "joints"} in range`,
    hoverBurstWarn: (label, n, names) => `${label} | ${n} ${n === 1 ? "joint" : "joints"} · ⚠ Hits: ${names.join(", ")}`,
    hoverJackPreview: (label, beam) => `${label} | Lifts ${beam} above`,
    linkState: (anchor) => `1/2 Anchor: ${anchor} · 2/2 Select target`,
    equipAria: (desc, part) => `Placed ${desc}${part ? ` (${part})` : ""}`,
    wirePartLine: "cable",
    wirePartAnchor: "ground anchor",
    wirePartTarget: "beam end",
    damageIntact: "Intact",
    damageLight: "Scuffed",
    damageHeavy: "Damaged",
    damageOverAria: "Damage exceeded limit",
    damageWithinAria: "Within damage limit",
    hudProtSingle: (name, state) => `| ${name}: ${state}`,
    hudProtMulti: (ok, total) => `| Protected ${ok}/${total}`,

    // Guide dynamic strings (Miki's warm coaching tone!)
    guideStep1: (total, toolName) => `1 / ${total} · Pick ${toolName}`,
    guideStepFinal: (total, isCut) =>
      `${total} / ${total} · ${isCut ? "Check Remaining Supports, Then Demolish" : "Start Demolition"}`,
    guideStepAnchor: "2 / 4 · Pick a Ground Anchor",
    guideStepPlace: (step, total, isLink, isCut) =>
      `${step} / ${total} · ${isLink ? "Pick Target Beam" : isCut ? "Place on a Joint" : "Place on Site"}`,
    guideSelectCut: 'Miki: "Start by picking the Cutter from the toolbox, Gen-san."',
    guideSelectTool: (name) => `Miki: "We've got ${name} ready now! Grab it from the toolbox."`,
    guideTurnOffPan: 'Miki: "Turn Pan off so you can click the site markers."',
    guideShortBudget: 'Miki: "Short on budget! Click a placed tool to remove it and get your WC back."',
    guidePickAnchor: (label, isWire) =>
      `Miki: "Pick ${label} first—that sets ${isWire ? "which way we're pulling" : "where we're lifting from"}."`,
    guideFitView: 'Miki: "Can\'t see the markers? Hit Fit to reset the camera."',
    guideOpenGroup: 'Miki: "Open the tool group first."',

    // Result panel
    resLastClear: "Final Job Complete!",
    resClear: "Job Complete!",
    resTimeout: "Time's Up",
    resFail: "Job Incomplete",
    sceneLegendRem: "Yellow: Standing debris",
    sceneLegendHit: "Red: Damaging impact",
    sceneAfter: "Aftermath",
    adviceSafeHit: "Check where it landed and adjust your cushion placement.",
    adviceNeighborHit: "Check which side took the hit and adjust the collapse direction.",
    assetDamageTol: (d, tol) => ` · Dmg ${fmtDamageVal(d, tol)} / ${tol} max`,
    assetDamageOver: " · Over limit",
    assetDamageOk: " · Within limit",
    bonusPass: "Met",
    bonusFail: "Missed",
    reasonStillStanding: (diff) => `Demolition Rate is ${diff} percentage points short of the goal.`,
    reasonTimeout: "The site didn't settle before the time limit.",
    reasonAssetOver: (name) => `${name} took more damage than allowed.`,
    reasonSafeOver: "The safe took more damage than allowed.",
    reasonNeighborHit: "A neighboring building was damaged.",
    reasonOverBudget: "Total cost exceeded the budget.",
    resSummary: (stars, best, isVerify) =>
      `This run: ${stars ? `★${stars}` : "Failed"} / Best: ${best ? `★${best}` : "None"}${isVerify ? " (Test run · unsaved)" : ""}`,
    uncountedSummary: (n) => `Uncounted Members (${n})`,
    uncountedHigh: (top, limit) => {
      const [tStr, lStr] = fmtHighPair(top, limit);
      return ` (top ${tStr}m / limit ${lStr}m)`;
    },
    uncountedFocus: (name, reason, highDetail) => `Standing: ${name} (${reason})${highDetail}`,
    uncountedMore: (n) => `and ${n} more`,
    stage1FailTip: 'Miki: "Even if you cut the ground floor, upper beams that stay linked together can remain above the clearance line. Inspect the site to see what\'s still holding them up."',
    clearanceLine: (h) => `CLEARANCE ${h}m`,
    quietCheck: (q) => `Settling check: ${q.toFixed(2)} / 1.25s`,
    lastMovingHeading: "Still moving at timeout",
    lastMovingItem: (name, sp, spin) => `${name} (${sp.toFixed(2)} m/s · ${spin.toFixed(2)} rad/s)`,
    timelineSummary: "Site Log",
    timeSec: (t) => `${t.toFixed(1)}s`,
    dtRate: "Demolition Rate",
    dtTime: "Elapsed Time",
    ddTime: (sec, ticks) => `${sec.toFixed(1)}s (${ticks} steps)`,
    dtCost: "Total Spent",
    dtSaved: "Budget Saved",
    btnRetry: "Edit Setup",
    btnInspect: "Inspect Site",
    btnRepeat: "Retry Same Setup",
    btnNext: "Next Site",
    btnEnding: "Watch Ending",
    quoteWrap: (text) => `"${text}"`,
    canvasAssetIntact: (name) => `✓ ${name} Intact`,
    canvasAssetOk: (name, d, tol) => `△ ${name} (${fmtDamageVal(d, tol)}/${tol})`,
    canvasAssetOver: (name) => `✕ ${name} Over Limit`,
    canvasBurstJoints: (n) => `${n} ${n === 1 ? "joint" : "joints"}`,
    outcomeHeadingClear: "Plan Breakdown",
    outcomeHeadingFail: "Decisive Factor",
    outcomePerfect: (saved) => `Executed as planned! Saved ${saved} under budget.`,
    outcomeActions: (items) => `Key actions: ${items.join(" · ")}`,
    outcomeActCut: (n) => `Cuts ×${n}`,
    outcomeActBreak: (n) => `Chain snaps ×${n}`,
    outcomeActWeight: "Weight load",
    outcomeActWire: "Wire pull",
    outcomeActJack: "Jack lift",
    outcomeActPad: "Cushion catch",
    outcomeActBlast: "Dynamite",
    outcomeActPrecise: "Precision TNT",
    outcomeAssetsSafe: (names) => `Protected intact: ${names.join(", ")}`,
    outcomeNextStar: (star, gaps) => `For ★${star}: ${gaps.join(" · ")}`,
    gapCost: (diff) => `cut cost by ${diff}`,
    gapRate: (diff) => `+${diff}% demolition rate`,
    gapTools: (diff) => `use ${diff} fewer ${diff === 1 ? "tool" : "tools"}`,
    gapUndamaged: "keep all protected assets intact (0.0 dmg)",
    outcomeFocusBtn: "Spot on Site",
    outcomeCauseHit: (time, text) => `${time} — ${text}`,
    outcomeCauseRem: (name, reason) => `Key standing piece: ${name} (${reason})`,

    // Settings dialog (audio + gameplay + language)
    settingsSubtitle: "Adjust language, audio, controls, and visuals (auto-saved)",
    secLanguage: "LANGUAGE / 言語",
    langLabel: "Display Language",
    langDesc: "Switch all UI text, work orders, and character dialogue",
    secSound: "AUDIO",
    volMaster: "Master Volume",
    volBgm: "Music (BGM)",
    volSe: "Sound Effects (SE)",
    nowPlaying: "Now Playing",
    testSeBtn: "Test Sound",
    secGameplay: "GAMEPLAY & DISPLAY",
    prefSpeedTitle: "Default Playback Speed",
    prefSpeedDesc: "Set the starting speed when demolition begins",
    prefOutlineTitle: "Show Original Outline",
    prefOutlineDesc: "Keep a faint silhouette of the building while it collapses",
    prefGuideTitle: "Show Quick Guide",
    prefGuideDesc: "Display Miki & Gen-san's tutorial tips for newly unlocked tools",
    prefMotionTitle: "Reduce Visual Effects",
    prefMotionDesc: "Tone down blast rings, dust clouds, and pulsing highlights",
    prefVfxTitle: "Visual Effects",
    prefVfxDesc: "Adjust debris, dust, shockwaves, camera shake, and UI motion",
    vfxFull: "Full",
    vfxReduced: "Reduced",
    vfxOff: "Off",
    prefZoomTitle: "Invert Scroll Zoom",
    prefZoomDesc: "Reverse mouse wheel and trackpad zoom direction",
    resetSettingsBtn: "Reset Settings",
    resetSaveBtn: "Erase Save Data…",
    muteAria: (ch, muted) => `${muted ? "Unmute" : "Mute"} ${ch.toUpperCase()}`,

    // Canvas & structural terms
    protectedDefault: "Protected",
    sideLeft: "left",
    sideRight: "right",
    sideCenter: "center",
    shortLeft: "Left",
    shortRight: "Right",
    shortCenter: "Center",
    betweenPoints: (a, b) => `Between ${a} & ${b}`,
    pointGround: (idx) => `Ground ${idx} (from left)`,
    pointMember: (floor, side, isBeam) => `${floor}F ${side} ${isBeam ? "Beam" : "Column"}`,
    jointBrace: (floor, side, isBase) => `${floor}F ${side} Brace (${isBase ? "Base" : "Top"})`,
    jointFoot: (side) => `1F ${side} Column Base`,
    jointSeam: (floor, side) => `${floor}F ${side} Beam Joint`,
    jointDeck: (floor, side) => `${floor}F ${side} Floor Joint`,
    jointPost: (floor, side, isUpper) => `${floor}F ${side} Column (${isUpper ? "Top" : "Base"})`,
    duplicateSuffix: (label, idx) => `${label} (#${idx})`,
    remReasons: {
      supported: "still connected to ground",
      outside: "outside lot boundary",
      high: "above clearance height",
      moving: "still moving",
      settling: "still settling",
    },
    partKinds: {
      post: "column",
      beam: "beam",
      floor: "floor slab",
      furniture: "cargo",
      safe: "safe",
      partition: "wall",
      ground: "ground",
      weight: "weight",
      pad: "cushion",
      neighbor: "neighbor",
      generic: "debris",
      blastEffect: "Dynamite blast",
      preciseEffect: "Precision blast",
    },
    partWithSide: (side, kind) => `${side} ${kind}`,
    evBlast: "Dynamite loosened a wide area",
    evPrecise: "Precision TNT focused on a tight area",
    evCut: (side) => `Severed joint (${side})`,
    evBreak: (side) => `Joint snapped under load (${side})`,
    evWire: (target) => `Wire pulled ${target}`,
    evWeight: (source) => `Weight loaded ${source}`,
    evJack: (target) => `Jack pushed ${target} upward`,
    evPad: (source) => `Cushion softened ${source}`,
    evAssetBlast: (target, source) => `${target} damaged by ${source}`,
    evNeighborHit: (source, target) => `${source} struck ${target}`,
    evNeighborFallback: (side) => `${side} neighbor`,
    evSafeHit: (target, source) => `${target} struck by ${source}`,
    advSupported: (sideOpt) =>
      `${sideOpt ? `A ${sideOpt} support is` : "Supports are"} still anchored to the ground. Click an item under 'Uncounted Members' below to spot the standing columns.`,
    advOutside: (side) => `Debris fell outside the lot on the ${side}. Try steering the collapse the other way.`,
    advHigh: "Some debris stayed above the dashed clearance line. Click an item under 'Uncounted Members' below to check what kept it propped up.",
    advMoving: "Debris was still moving at timeout. Adjust the collapse so pieces settle inside the lot sooner.",

    // Accessibility labels
    ariaTitleScreen: "WRECK WORKS Title Screen",
    altTitleArt: "WRECK WORKS — Totally Legit Demolition Co.",
    ariaViewport: "Demolition Site",
    ariaCanvas: "Building cross-section view. Select a tool to show placement markers.",
    ariaEquipLayer: "Placed Tools",
    ariaEquipMenu: "Placed Tool Actions",
    ariaToolbox: "Toolbox",
    ariaMission: "Work Order",
    ariaQuickGuide: "Tool Quick Guide",
    ariaCameraControls: "Camera Controls",
    ariaFloorControls: "Floor Navigation",
    ariaFloorSelect: "Jump to Floor",
    ariaStoryPlayer: "Story",
    ariaSetLang: "Language Settings",
    ariaSetAudio: "Audio Settings",
    ariaSetGameplay: "Gameplay and Display Settings",
    ariaSetSpeed: "Default Playback Speed",
    ariaSetVfx: "Visual Effects",
    orientationHint: "Landscape orientation is recommended",
    fullscreenEnter: "Fullscreen",
    fullscreenExit: "Exit Fullscreen",
    prefFullscreenTitle: "Fullscreen Display",
    prefFullscreenDesc: "Hide browser bars and expand the game stage to maximum size",
    prefFullscreenOn: "Enter Fullscreen",
    prefFullscreenOff: "Exit Fullscreen",
    iosFullscreenDesc: "Use Safari's Share menu → 'Add to Home Screen' and launch from there for fullscreen without browser bars",
    pwaInstallBtn: "Install App",
    pwaInstallTitle: "Install as App",
    pwaInstallDirectDesc: "Launch directly from your home screen or desktop and play offline anytime.",
    pwaInstallIosSteps: [
      "Tap the Share button (square with an upward arrow) in Safari.",
      "Scroll down and tap 'Add to Home Screen'.",
      "Tap 'Add' to launch directly from your home screen without browser bars.",
    ],
    pwaInstallGenericSteps: [
      "Open your browser menu (⋮ or ⋯).",
      "Choose 'Install App' or 'Add to Home Screen'.",
      "Note: Use Safari on iPhone/iPad, or Chrome/Edge on Android and desktop.",
    ],
    pwaInstallNoteIosSave: "Note: On iPhone/iPad, Safari and the Home Screen app store save data separately. Use 'Save Data Backup' in Settings to transfer your progress.",
    pwaInstallClose: "Close",
    pwaUpdateReady: "A new version is ready",
    pwaUpdateApply: "Update Now",
    pwaUpdateLater: "Later",
    pwaUpdating: "Applying update…",
    pwaOfflineMode: "Playing offline",
    pwaOfflineReady: "Ready for offline play",
    pwaCachingProgress: (loaded, total) => `Caching for offline play… (${loaded}/${total})`,
    pwaRotateTitle: "Please rotate your device to landscape",
    pwaRotateDesc: "The mobile app version is designed for landscape fullscreen play.",
    pwaRotateDismiss: "Continue anyway",
    secAppData: "App & Save Data",
    ariaSetAppData: "App and Save Data Management",
    prefPwaInstallTitle: "Install as App",
    prefPwaInstallDesc: "Add to your home screen to launch without browser bars and play offline",
    prefPwaInstalledDesc: "Running as an installed app (PWA)",
    prefPwaInstallGuideBtn: "How to Install",
    prefPwaUpdateTitle: "App Version & Updates",
    prefPwaCheckBtn: "Check Updates",
    prefPwaUpToDate: "Up to date",
    prefPwaChecking: "Checking…",
    prefPwaOfflineStatus: "Offline (running cached version)",
    prefSaveBackupTitle: "Save Data Backup",
    prefSaveBackupDesc: "Export or import progress, stars, and settings as a backup file",
    prefSaveExportBtn: "Export",
    prefSaveImportBtn: "Import",
    prefSaveExportDone: "Save data exported",
    prefSaveImportDone: "Save data imported. Reloading…",
    prefSaveImportErr: "Invalid save data file",
  },
};

// ---------------------------------------------------------------------------
// I18n Engine Class
// ---------------------------------------------------------------------------

class GameI18n {
  constructor() {
    this._lang = loadLang();
    this.listeners = new Set();
    this.applyDocumentMeta();
  }

  get lang() {
    return this._lang;
  }

  get ui() {
    return UI[this._lang] || UI.ja;
  }

  setLang(next) {
    const normalized = next === "en" ? "en" : "ja";
    if (normalized === this._lang) return;
    this._lang = normalized;
    saveLang(normalized);
    this.applyDocumentMeta();
    this.applyStaticDOM();
    for (const fn of this.listeners) {
      try {
        fn(this._lang);
      } catch {
        // ignore listener errors
      }
    }
  }

  onChange(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  t(key, ...args) {
    const val = this.ui[key];
    if (typeof val === "function") return val(...args);
    return val ?? key;
  }

  formatCurrency(amount) {
    return `${Number(amount).toLocaleString(this._lang === "en" ? "en-US" : "ja-JP")} WC`;
  }

  story(id) {
    return STORIES[this._lang]?.[id] || STORIES.ja[id];
  }

  chapterName(oneBasedChapter) {
    const arr = CHAPTERS[this._lang] || CHAPTERS.ja;
    return arr[oneBasedChapter - 1] ?? "";
  }

  tool(key) {
    return TOOLS[this._lang]?.[key] || TOOLS.ja[key];
  }

  toolGroup(id) {
    return TOOL_GROUPS[this._lang]?.[id] || TOOL_GROUPS.ja[id] || id;
  }

  guide(toolKey) {
    return QUICK_GUIDES[this._lang]?.[toolKey] || QUICK_GUIDES.ja[toolKey];
  }

  stage(jobNumber) {
    return STAGES[this._lang]?.[jobNumber] || STAGES.ja[jobNumber];
  }

  assetName(stageObj, assetId, fallback) {
    if (stageObj?.number) {
      const st = this.stage(stageObj.number);
      if (st?.assets && assetId in st.assets) return st.assets[assetId];
    }
    return fallback;
  }

  trackLabel(trackId) {
    return TRACK_LABELS[this._lang]?.[trackId] || TRACK_LABELS.ja[trackId] || "";
  }

  side(x) {
    return x < -1.15 ? this.ui.sideLeft : x > 1.15 ? this.ui.sideRight : this.ui.sideCenter;
  }

  shortSide(x) {
    return x < -0.8 ? this.ui.shortLeft : x > 0.8 ? this.ui.shortRight : this.ui.shortCenter;
  }

  partName(stageObj, id) {
    const pk = this.ui.partKinds;
    if (id === "blast") return pk.blastEffect;
    if (id === "precise") return pk.preciseEffect;
    const asset = stageObj?.assets?.find((o) => o.id === id || o.body === id);
    if (asset) return this.assetName(stageObj, asset.id, asset.name);
    const member = stageObj?.members?.find((o) => o.id === id);
    if (!member) {
      if (id === "ground") return pk.ground;
      if (id?.startsWith("weight:")) return pk.weight;
      if (id?.startsWith("g")) return pk.pad;
      if (id?.startsWith("neighbor")) return pk.neighbor;
      return pk.generic;
    }
    const kindLabel = pk[member.kind] ?? pk.generic;
    return ["post", "beam", "floor"].includes(member.kind)
      ? this.ui.partWithSide(this.side(member.x), kindLabel)
      : kindLabel;
  }

  eventText(stageObj, ev) {
    const target = this.partName(stageObj, ev.target);
    const source = this.partName(stageObj, ev.source);
    const u = this.ui;
    switch (ev.kind) {
      case "blast": return u.evBlast;
      case "precise": return u.evPrecise;
      case "cut": return u.evCut(this.side(ev.at.x));
      case "break": return u.evBreak(this.side(ev.at.x));
      case "wire": return u.evWire(target);
      case "weight": return u.evWeight(source);
      case "jack": return u.evJack(target);
      case "pad": return u.evPad(source);
      case "neighborHit":
        return ev.source === "blast" || ev.source === "precise"
          ? u.evAssetBlast(target, source)
          : u.evNeighborHit(source, stageObj.assets ? target : u.evNeighborFallback(this.side(ev.at.x)));
      case "safeHit":
        return ev.source === "blast" || ev.source === "precise"
          ? u.evAssetBlast(target, source)
          : u.evSafeHit(target, source);
      default:
        return "";
    }
  }

  adviceText(remaining) {
    const u = this.ui;
    const sup = remaining.filter((s) => s.reason === "supported");
    if (sup.length) {
      const posts = sup.filter((n) => n.id.startsWith("p"));
      const sides = new Set((posts.length ? posts : sup).map((n) => this.side(n.at.x)));
      return u.advSupported(sides.size === 1 ? Array.from(sides)[0] : "");
    }
    const out = remaining.find((s) => s.reason === "outside");
    if (out) return u.advOutside(this.side(out.at.x));
    if (remaining.some((s) => s.reason === "high")) return u.advHigh;
    return u.advMoving;
  }

  remainingReason(key) {
    return this.ui.remReasons[key] ?? key;
  }

  damageLabel(val, tol) {
    return val ? (val <= Math.max(7, tol) ? this.ui.damageLight : this.ui.damageHeavy) : this.ui.damageIntact;
  }

  starRuleText(cond) {
    const u = this.ui;
    return [
      cond.cost !== undefined ? u.starRuleCost(this.formatCurrency(cond.cost)) : "",
      cond.rate !== undefined ? u.starRuleRate(cond.rate) : "",
      cond.tools !== undefined ? u.starRuleTools(cond.tools) : "",
      cond.undamaged ? u.starRuleUndamaged : "",
    ]
      .filter(Boolean)
      .join(u.starRuleJoin);
  }

  buildPointLabels(stageObj, floors) {
    const findFloor = (pt) => (floors.find((f) => pt.y <= f.top + 0.1) ?? floors.at(-1))?.number ?? 1;
    const memberMap = new Map(stageObj.members.map((m) => [m.id, m]));
    const grounds = stageObj.points.filter((p) => p.kind === "ground").sort((a, b) => a.x - b.x);
    const u = this.ui;

    const list = [
      ...stageObj.joints.map((j) => {
        const mem = memberMap.get(j.a);
        const fl = findFloor(mem ?? j);
        const sd = this.shortSide(j.x);
        const label = j.id.startsWith("brace")
          ? u.jointBrace(fl, sd, j.id.includes("base"))
          : j.kind === "foot"
            ? u.jointFoot(sd)
            : j.id.startsWith("join") || j.id.startsWith("seam")
              ? u.jointSeam(fl, sd)
              : j.kind === "deck"
                ? u.jointDeck(fl, sd)
                : u.jointPost(fl, sd, j.id.startsWith("upper"));
        return { id: j.id, x: j.x, y: j.y, label };
      }),
      ...stageObj.points.map((p) => ({
        ...p,
        label:
          p.kind === "ground"
            ? u.pointGround(grounds.indexOf(p) + 1)
            : u.pointMember(findFloor(p), this.shortSide(p.x), p.kind === "beam"),
      })),
    ];

    const grouped = new Map();
    for (const item of list) {
      const arr = grouped.get(item.label) ?? [];
      arr.push(item);
      grouped.set(item.label, arr);
    }

    const result = new Map();
    for (const [label, items] of grouped) {
      items.sort((a, b) => a.x - b.x || a.y - b.y || a.id.localeCompare(b.id));
      items.forEach((item, idx) => {
        result.set(item.id, items.length === 1 ? label : u.duplicateSuffix(label, idx + 1));
      });
    }
    return result;
  }

  applyDocumentMeta() {
    if (typeof document === "undefined") return;
    document.documentElement.lang = this._lang;
    document.documentElement.dataset.lang = this._lang;
    document.title = this.ui.pageTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", this.ui.pageDesc);
  }

  applyStaticDOM() {
    if (typeof document === "undefined") return;
    const u = this.ui;
    const setText = (sel, text) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = text;
    };

    // Title screen buttons & subtle English subtitle badge (leaves title artwork untouched)
    setText("#title-continue span", u.titleContinue);
    setText("#title-new span", u.titleNew);
    setText("#title-story span", u.titleStory);
    setText("#title-options span", u.titleOptions);

    const titleArt = document.querySelector("#title-screen .title-art");
    if (titleArt) {
      let badge = document.getElementById("title-en-brand");
      if (!badge) {
        badge = document.createElement("div");
        badge.id = "title-en-brand";
        badge.className = "title-en-brand";
        badge.setAttribute("aria-hidden", "true");
        titleArt.append(badge);
      }
      badge.hidden = this._lang !== "en";
      if (!badge.hidden) {
        badge.innerHTML = `<strong>${u.brandTitle}</strong><span>${u.brandSubtitle}</span>`;
      }
    }

    // HUD & Toolbox
    const gameMenu = document.getElementById("game-menu");
    if (gameMenu) gameMenu.title = u.gameMenuTitle;

    const budgetChip = document.querySelector("#budget")?.parentElement;
    if (budgetChip?.firstChild?.nodeType === Node.TEXT_NODE) {
      budgetChip.firstChild.textContent = `${u.budgetRemaining} `;
    }

    const resetBtn = document.getElementById("reset");
    if (resetBtn) {
      const icon = resetBtn.querySelector("[data-icon]");
      if (icon && icon.nextSibling) icon.nextSibling.textContent = u.reset;
    }

    const toolboxH2 = document.querySelector(".toolbox h2");
    if (toolboxH2) {
      const icon = toolboxH2.querySelector("[data-icon]");
      if (icon && icon.nextSibling) icon.nextSibling.textContent = u.toolsHeading;
    }

    setText("#help", u.helpBtn);
    setText("#new-game", u.newGameBtn);
    setText("#toolbox-audio-options", u.settingsBtn);
    setText("#menu-audio-options", u.settingsBtn);

    // Menu panel
    setText("#menu-title", u.menuTitle);
    setText("#story-menu summary", u.storyMenuSummary);
    setText("#return-title", u.returnToTitle);
    setText("#developer-menu summary", u.devSummary);
    setText("#debug", u.devDebug);
    setText("#test-site", u.devTestSite);

    // Sidebar
    setText("#mission-toggle strong", u.missionTitle);
    const missionExpanded = document.getElementById("mission-toggle")?.getAttribute("aria-expanded") === "true";
    setText("#mission-toggle-label", missionExpanded ? u.missionClose : u.missionOpen);
    setText(".panel.stats .panel-header h2", u.statsHeading);
    const panelBudgetLabel = document.querySelector("#panel-budget")?.previousElementSibling;
    if (panelBudgetLabel) panelBudgetLabel.textContent = u.budgetRemaining;
    setText(".tip h2", u.hintHeading);

    // Dock & controls
    setText("#cancel-link", u.cancelLink);
    const outlineLabel = document.getElementById("outline-control");
    if (outlineLabel) {
      const inp = outlineLabel.querySelector("input");
      if (inp && inp.nextSibling) inp.nextSibling.textContent = ` ${u.outlineLabel}`;
    }
    setText("#placement-priority", u.placementPriority);
    setText(".wheel-hint", u.wheelHint);
    const zoomOut = document.getElementById("zoom-out");
    const zoomIn = document.getElementById("zoom-in");
    const zoomLevel = document.getElementById("zoom-level");
    if (zoomOut) zoomOut.setAttribute("aria-label", u.zoomOutAria);
    if (zoomIn) zoomIn.setAttribute("aria-label", u.zoomInAria);
    if (zoomLevel) zoomLevel.setAttribute("aria-label", u.zoomLevelAria);
    const panBtn = document.getElementById("pan");
    if (panBtn) {
      panBtn.textContent = u.panBtn;
      panBtn.title = u.panTitle;
    }
    setText("#fit", u.fitBtn);
    setText("#floor-controls > span", u.floorLabel);
    setText("#remove-equipment", u.removeEquipment);
    setText("#close-equipment", u.close);
    setText("#skip-guide", u.skipGuide);
    setText("#story-skip", u.storySkip);

    // Dialogs
    setText("#title-story-heading", u.titleStoryHeading);
    setText("#title-story-dialog form button", u.returnToTitle);
    setText("#title-options-heading", u.titleOptionsHeading);

    // Manual dialog
    setText("#manual h2", u.manualHeading);
    const manualList = document.querySelector("#manual ol");
    if (manualList) {
      manualList.innerHTML = u.manualSteps.map((s) => `<li>${s}</li>`).join("");
    }
    const manualKeys = document.querySelector("#manual .dialog-body > p");
    if (manualKeys) manualKeys.innerHTML = u.manualKeysHtml;
    setText("#replay-guide", u.replayGuide);
    const closeHelp = document.getElementById("close-help");
    if (closeHelp) closeHelp.setAttribute("aria-label", u.close);

    // New game dialog
    setText("#new-game-title", u.newGameTitle);
    setText("#new-game-warning", u.newGameWarning);
    setText("#cancel-new-game", u.newGameCancel);
    setText("#confirm-new-game", u.newGameConfirm);

    // Menu logo alt
    const menuLogo = document.getElementById("menu-logo");
    if (menuLogo) menuLogo.alt = u.pageTitle;

    // Accessibility attributes across static landmarks & controls
    const setAttr = (sel, attr, val) => {
      const el = document.querySelector(sel);
      if (el && val) el.setAttribute(attr, val);
    };
    setAttr("#title-screen", "aria-label", u.ariaTitleScreen);
    setAttr("#title-screen .title-art img", "alt", u.altTitleArt);
    setAttr("section.viewport", "aria-label", u.ariaViewport);
    setAttr("canvas#scene", "aria-label", u.ariaCanvas);
    setAttr("#equipment-layer", "aria-label", u.ariaEquipLayer);
    setAttr("#equipment-menu", "aria-label", u.ariaEquipMenu);
    setAttr("aside.toolbox", "aria-label", u.ariaToolbox);
    setAttr("aside#mission", "aria-label", u.ariaMission);
    setAttr("aside#quick-guide", "aria-label", u.ariaQuickGuide);
    setAttr(".camera-controls", "aria-label", u.ariaCameraControls);
    setAttr("#floor-controls", "aria-label", u.ariaFloorControls);
    setAttr("#floor-select", "aria-label", u.ariaFloorSelect);
    setAttr("#story-player", "aria-label", u.ariaStoryPlayer);
    setText("#orientation-hint", u.orientationHint);
    const titleLangBtn = document.getElementById("title-lang-toggle");
    if (titleLangBtn) {
      for (const opt of titleLangBtn.querySelectorAll("[data-lang-opt]")) {
        opt.dataset.active = String(opt.dataset.langOpt === this._lang);
      }
      titleLangBtn.setAttribute(
        "aria-label",
        this._lang === "ja" ? "言語切替（現在：日本語）" : "Switch Language (Current: English)"
      );
    }
    window.__stageFullscreen?.sync?.();
  }
}

const i18n = new GameI18n();
window.__gameI18n = i18n;

function initTitleLangToggle() {
  i18n.applyStaticDOM();
  const btn = document.getElementById("title-lang-toggle");
  if (btn && !btn.dataset.bound) {
    btn.dataset.bound = "true";
    btn.addEventListener("click", () => {
      window.__gameAudio?.unlock?.();
      i18n.setLang(i18n.lang === "ja" ? "en" : "ja");
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initTitleLangToggle);
} else {
  initTitleLangToggle();
}
