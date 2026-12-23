/* ==========================================================================
   TOPIC 2: MORPHOLOGY — 8 individual exam questions (Lecture 2 + Lecture 3)
   ========================================================================== */
window.EXAM_QUESTIONS = window.EXAM_QUESTIONS || [];

window.EXAM_QUESTIONS.push({
  id: "t2-q1",
  topicId: "topic-2",
  topicBadge: "Topic 2",
  topicTitle: "Topic 2: Morphology",
  topicHuTitle: "2. Témakör: Morfológia (Alaktan)",
  qNum: "2.1",
  title: "1. The Study of Words",
  huTitle: "A szavak tanulmányozása (lexéma, szintaktikai szó, paradigma, ortográfiai szó)",
  source: "Lecture 2.pdf • Section 1",
  summary: "Ebben a kérdésben a „szó” három különböző nyelvészeti jelentését kell elmagyaráznod: lexéma, szintaktikai szó (paradigma) és ortográfiai szó. Utána beszélj a szófajokról (content vs. function words) és arról, miért nem elég a jelentés alapú meghatározás.",
  keyPoints: [
    "Morphology = the study of the internal structure of words",
    "Three senses of 'word': lexeme, syntactic word, orthographic word",
    "Paradigm = all inflected forms of one lexeme (TAKE)",
    "Word classes: content words vs. function words",
    "Meaning-based definitions fail; structuralists use form and frames"
  ],
  notesHtml: `
    <h4>1. Morphology and the problem of the word</h4>
    <p><mark>Morphology</mark> <span class="hu">(alaktan)</span> is the branch of linguistics that studies the <strong>internal structure of words</strong> and the <strong>rules of word formation</strong> <span class="hu">(szóalkotás szabályai)</span>. The everyday word <em>word</em> is <mark>ambiguous</mark> <span class="hu">(többértelmű)</span>, so linguists need three separate terms.</p>
    <div class="def-box"><div class="def-box-label">📘 Key Definitions: The three senses of 'word'</div>
      <p><strong>1. Lexeme <span class="hu">(lexéma / szótári alapegység)</span>:</strong> an abstract <span class="hu">(elvont)</span> vocabulary unit which underlies all of its inflected <span class="hu">(ragozott)</span> variants. By convention <span class="hu">(megállapodás)</span> it is written in CAPITAL LETTERS: <code>TAKE</code>.<br/>
      <strong>2. Syntactic word <span class="hu">(szintaktikai szó / szóalak)</span>:</strong> a concrete <span class="hu">(konkrét)</span> variant of a lexeme, shaped by inflection to fit its grammatical <span class="hu">(nyelvtani)</span> context: <span class="ling-ex">take, takes, taking, took, taken</span>.<br/>
      <strong>3. Orthographic word <span class="hu">(írott szó)</span>:</strong> a stretch of letters bounded by spaces, with no space inside it.</p></div>
    <div class="def-box"><div class="def-box-label">📘 Key Definition: Paradigm</div>
      <p>A <strong>paradigm <span class="hu">(ragozási sor)</span></strong> is the complete set of inflected variants belonging to a single lexeme. <span class="ling-ex">take, takes, taking, took, taken</span> together form the paradigm of <code>TAKE</code>; each of them is a syntactic <span class="hu">(mondattani)</span> word.</p></div>
    <div class="ex-box"><div class="ex-box-label">💡 Professor's Examples</div><ul>
      <li><span class="ling-ex">He takes them.</span> Here <span class="ling-ex">takes</span> is inflected for third-person singular present, in <mark>agreement</mark> <span class="hu">(egyeztetés)</span> with the subject <span class="ling-ex">he</span>. The pronoun <span class="ling-ex">he</span> carries <span class="hu">(hordoz)</span> a <mark>zero inflection</mark> <span class="hu">(zéró toldalék)</span> for the nominative case. This is obvious if we compare Hungarian, where the nominative is marked overtly <span class="hu">(nyíltan jelölt)</span> and the zero inflection stands out by contrast.</li>
      <li><span class="ling-ex">life insurance</span> = <strong>1 lexeme</strong> written as <strong>2 orthographic words</strong>.</li>
      <li><span class="ling-ex">I'm</span> = <strong>2 lexemes</strong> (I + am) packed into <strong>1 orthographic word</strong>.</li>
      <li>The relation of lexeme and syntactic word is like the relation of an abstract <strong>type</strong> and its concrete <strong>tokens</strong>.</li></ul></div>
    <h4>2. Word classes (parts of speech)</h4>
    <ul>
      <li><strong>Content words</strong> <span class="hu">(tartalmas szavak)</span>: nouns, verbs, adjectives, adverbs, prepositions: they carry substantial, describable meaning.</li>
      <li><strong>Function words</strong> <span class="hu">(funkciószavak)</span>: conjunctions, pronouns, auxiliaries: their job is primarily grammatical.</li>
    </ul>
    <div class="tip-box"><div class="tip-box-label">⚠️ Exam Tip: Why meaning-based definitions fail</div>
      <p>Traditional grammar defined a noun as 'the name of a person, place or thing'. But <span class="ling-ex">arrival, difficulty, silence</span> are clearly nouns and do not name any person, place or thing. <strong>Structuralist</strong> linguists therefore define word classes by <strong>form and behaviour</strong>: a noun is any word that can take a noun-forming ending such as <code>-ness</code>, or any word that fits into the frame <code>The ___ is there</code>.</p></div>
    <div class="table-wrap"><table class="study-table"><thead><tr><th>Term</th><th>Level</th><th>Example</th></tr></thead><tbody>
      <tr><td>Lexeme</td><td>abstract</td><td><code>TAKE</code></td></tr>
      <tr><td>Syntactic word</td><td>concrete grammatical form</td><td><span class="ling-ex">took, taken</span></td></tr>
      <tr><td>Orthographic word</td><td>writing only</td><td><span class="ling-ex">life insurance</span> (2) / <span class="ling-ex">I'm</span> (1)</td></tr></tbody></table></div>
  `,
  oralScript: [
    { time: "0:00 – 1:15", title: "1. Introduction: Morphology and the Slippery Word 'Word'", speech: `<p>Good morning. My topic is the study of words, which is the starting point of <mark>morphology</mark> <span class="hu">(alaktan)</span>. Morphology is the branch of linguistics that studies the <strong>internal structure</strong> <span class="hu">(belső szerkezet)</span> of words and the rules by which words are formed. The name comes from Greek and literally means the study of forms. Every fluent speaker of English can feel that <span class="ling-ex">talked</span>, <span class="ling-ex">talking</span> and <span class="ling-ex">talker</span> are all related to the word <span class="ling-ex">talk</span>. So morphology asks two basic questions: how are words built, and what exactly is a word?</p><p>This sounds simple, but the word <em>word</em> is surprisingly <mark>slippery</mark> <span class="hu">(csúszós, nehezen megfogható)</span>. In everyday speech it covers at least three different things, and linguistics needs a separate technical term for each of them. In my answer I will explain these three meanings: the lexeme, the syntactic <span class="hu">(mondattani)</span> word, and the orthographic word. After that I will say a few words about word classes, and I will show why defining them only by meaning does not work.</p>` },
    { time: "1:15 – 2:45", title: "2. Lexeme, Syntactic Word and Paradigm", speech: `<p>Let me start with the <mark>lexeme</mark> <span class="hu">(lexéma)</span>. Think of the dictionary entry <span class="ling-ex">take</span>. This entry stands for an <strong>abstract unit</strong> <span class="hu">(elvont egység)</span> which lies behind all of its inflected <span class="hu">(ragozott)</span> variants: <span class="ling-ex">take, takes, taking, took, taken</span>. Because a lexeme is an abstraction, and not any one concrete <span class="hu">(konkrét)</span> form, we conventionally <span class="hu">(megegyezés szerint)</span> write it in <strong>capital letters</strong>, like <code>TAKE</code>. In this way we can separate it from any single inflected form.</p><p>Each of those inflected forms is a <mark>syntactic word</mark> <span class="hu">(szintaktikai szó)</span>. It is an actual variant of the lexeme, shaped by <mark>inflection</mark> <span class="hu">(ragozás)</span> to fit its grammatical <span class="hu">(nyelvtani)</span> context. In the sentence <span class="ling-ex">He takes them</span>, the verb <span class="ling-ex">takes</span> is inflected for third person singular present tense, in agreement with the subject <span class="ling-ex">he</span>. The pronoun <span class="ling-ex">he</span> itself carries <span class="hu">(hordoz)</span> a <strong>zero inflection</strong> <span class="hu">(zéró toldalék)</span> for the nominative case. This becomes obvious when we compare English with Hungarian, where the nominative is marked overtly <span class="hu">(nyíltan)</span>, so the zero inflection stands out by contrast. The complete set of inflected variants of one lexeme is called its <mark>paradigm</mark> <span class="hu">(paradigma, ragozási sor)</span>. So the five forms of <code>TAKE</code> together are one paradigm, and each form is one syntactic <span class="hu">(mondattani)</span> word.</p>` },
    { time: "2:45 – 4:00", title: "3. The Orthographic Word and Word Classes", speech: `<p>The third meaning is purely a matter of writing. An <mark>orthographic word</mark> <span class="hu">(írott szó)</span> is a stretch of letters bounded by spaces, with no space inside it. It does not always match the other two meanings. For example, <span class="ling-ex">life insurance</span> is one lexeme, but it is written as two orthographic words. On the other hand, <span class="ling-ex">I'm</span> packs two lexemes into a single orthographic word. For grammatical <span class="hu">(nyelvtani)</span> analysis <span class="hu">(elemzés)</span> the orthographic word is largely beside the point. What matters is the difference between the lexeme and the syntactic <span class="hu">(mondattani)</span> word, which is similar to the difference between an abstract <span class="hu">(elvont)</span> <strong>type</strong> and its concrete <span class="hu">(konkrét)</span> <strong>tokens</strong> <span class="hu">(elvont típus és konkrét előfordulás)</span>.</p><p>Lexemes also belong to different <strong>word classes</strong>, traditionally called parts of speech. Nouns, verbs, adjectives, adverbs and prepositions are usually called <mark>content words</mark> <span class="hu">(tartalmas szavak)</span>, because they carry substantial, describable meaning. Conjunctions, pronouns and auxiliaries are called <mark>function words</mark> <span class="hu">(funkciószavak)</span>, because their job is mainly grammatical.</p>` },
    { time: "4:00 – 5:00", title: "4. Why Meaning Is Not Enough, and Conclusion", speech: `<p>Traditional grammar tried to define word classes by meaning alone. For instance, a noun was defined as the name of a person, place or thing. But this quickly runs into trouble. Words such as <span class="ling-ex">arrival</span>, <span class="ling-ex">difficulty</span> and <span class="ling-ex">silence</span> are plainly nouns, yet they do not name any person, place or thing in an obvious sense. That is why <strong>structuralist linguists</strong> <span class="hu">(strukturalista nyelvészek)</span> proposed a more reliable alternative: they define word classes by their <strong>form and behaviour</strong>. A noun, in this approach, is any word that can take a noun-forming ending like <span class="ling-ex">-ness</span>, or any word that fits naturally into a frame such as <span class="ling-ex">The ___ is there</span>.</p><p>To sum up, the everyday word <em>word</em> hides three different notions: the abstract <span class="hu">(elvont)</span> lexeme, the concrete <span class="hu">(konkrét)</span> syntactic <span class="hu">(mondattani)</span> word, and the written orthographic word. Untangling them is the necessary first step before any serious morphological analysis <span class="hu">(elemzés)</span>, and it prepares the ground for the next step, the morpheme, which is the smallest building block of words. Thank you for your attention.</p>` }
  ],
  followUpQuestions: [
    { q: "What is the difference between a lexeme and a syntactic word?", a: "A lexeme is an abstract dictionary unit written in capitals, for example TAKE. A syntactic word is one concrete inflected form of it, such as takes or took. It is like the difference between a type and its tokens." },
    { q: "Why is 'life insurance' a problem for the orthographic word?", a: "Because life insurance is one lexeme, one unit of meaning, but it is written with a space, so it counts as two orthographic words. The reverse happens with I'm: one orthographic word but two lexemes." },
    { q: "Why can we not define a noun as the name of a person, place or thing?", a: "Because words like arrival, difficulty and silence do not name any person, place or thing, but speakers still treat them as nouns. Structuralists use form and syntactic frames instead, for example the ending -ness or the frame The ___ is there." }
  ],
  vocab: [
    { en: "morphology", hu: "morfológia, alaktan", note: "A szavak belső szerkezetét és a szóalkotás szabályait vizsgálja." },
    { en: "lexeme", hu: "lexéma, szótári alapegység", note: "Absztrakt szótári egység, nagybetűvel írjuk: TAKE." },
    { en: "syntactic word", hu: "szintaktikai szó, szóalak", note: "A lexéma konkrét ragozott alakja: takes, took." },
    { en: "paradigm", hu: "paradigma, ragozási sor", note: "Egy lexéma összes ragozott alakja." },
    { en: "orthographic word", hu: "ortográfiai (írott) szó", note: "Szóközök között álló betűsor." },
    { en: "inflection", hu: "ragozás, flexió", note: "Nyelvtani információt jelöl (szám, idő, fok)." },
    { en: "zero inflection", hu: "zéró toldalék", note: "Nincs hallható toldalék, mégis nyelvtani jelentése van (he = alanyeset)." },
    { en: "content word", hu: "tartalmas szó", note: "Főnév, ige, melléknév, határozószó: önálló jelentése van." },
    { en: "function word", hu: "funkciószó", note: "Kötőszó, névmás, segédige: főleg nyelvtani feladata van." },
    { en: "type and token", hu: "típus és előfordulás", note: "Elvont egység és konkrét megjelenése." }
  ]
});

window.EXAM_QUESTIONS.push({
  id: "t2-q2",
  topicId: "topic-2",
  topicBadge: "Topic 2",
  topicTitle: "Topic 2: Morphology",
  topicHuTitle: "2. Témakör: Morfológia (Alaktan)",
  qNum: "2.2",
  title: "2. Morphemes: The Minimal Units of Meaning",
  huTitle: "A morfémák mint a legkisebb jelentéses egységek (áttekintés és elemzés)",
  source: "Lecture 2.pdf • Section 2",
  summary: "Itt a morféma definícióját, a szuahéli nitakupenda és az angol renewed, tourists, talks/talker/talked/talking példákat kell elmondanod, majd röviden bemutatni a morfémák főbb csoportosításait (amit a következő kérdések részletesen tárgyalnak).",
  keyPoints: [
    "Morpheme = minimal unit of meaning or grammatical function",
    "Swahili nitakupenda = 4 morphemes",
    "English: talk + -s / -er / -ed / -ing; renewed = re- + new + -ed",
    "Morphology = morph + -ology",
    "Overview of the three pairs of morpheme types"
  ],
  notesHtml: `
    <div class="def-box"><div class="def-box-label">📘 Key Definition: Morpheme</div>
      <p>A <strong>morpheme <span class="hu">(morféma)</span></strong> is the <strong>minimal unit of meaning or grammatical <span class="hu">(nyelvtani)</span> function</strong> in a language. It cannot be divided into smaller meaningful parts. The word <em>morphology</em> itself literally means 'the study of forms'. The term was borrowed from biology in the mid-nineteenth century.</p></div>
    <div class="ex-box"><div class="ex-box-label">💡 Professor's Examples</div><ul>
      <li><strong>Swahili:</strong> <span class="ling-ex">nitakupenda</span> = 'I will love you' = <code>ni-</code> ('I') + <code>-ta-</code> ('will') + <code>-ku-</code> ('you') + <code>-penda</code> ('love'). <strong>4 morphemes</strong> in one form, which corresponds to a whole English sentence.</li>
      <li><strong>English:</strong> <span class="ling-ex">talks, talker, talked, talking</span> all share the element <span class="ling-ex">talk</span>, combined with <code>-s, -er, -ed, -ing</code>.</li>
      <li><span class="ling-ex">renewed</span> = <code>new</code> (unit of meaning) + <code>re-</code> ('again', also a unit of meaning) + <code>-ed</code> (grammatical function: past tense) = <strong>3 morphemes</strong>.</li>
      <li><span class="ling-ex">tourists</span> = <code>tour</code> + <code>-ist</code> + <code>-s</code>.</li>
      <li><span class="ling-ex">morphology</span> = <code>morph</code> + <code>-ology</code> ('the science of').</li></ul></div>
    <h4>Two kinds of content</h4>
    <ul><li>Some morphemes carry a <strong>chunk of meaning</strong>: <span class="ling-ex">new, tour, re-</span>.</li>
        <li>Others carry <strong>purely grammatical information</strong>: past tense <code>-ed</code>, plural <code>-s</code>.</li></ul>
    <h4>Overview: three pairs of morpheme types</h4>
    <div class="table-wrap"><table class="study-table"><thead><tr><th>Distinction</th><th>Type A</th><th>Type B</th></tr></thead><tbody>
      <tr><td>Can it stand alone?</td><td><strong>Free</strong>: new, tour</td><td><strong>Bound</strong>: re-, -ist, -ed, -s</td></tr>
      <tr><td>Kind of free morpheme</td><td><strong>Lexical</strong>: girl, sad</td><td><strong>Functional</strong>: and, on, the</td></tr>
      <tr><td>Kind of bound morpheme</td><td><strong>Derivational</strong>: -ness, re-</td><td><strong>Inflectional</strong>: -s, -ed, -er</td></tr></tbody></table></div>
    <div class="tip-box"><div class="tip-box-label">⚠️ Exam Tip</div><p>A morpheme is not the same as a syllable and not the same as a word. <span class="ling-ex">Renewed</span> has 2 syllables but <strong>3 morphemes</strong>.</p></div>
  `,
  oralScript: [
    { time: "0:00 – 1:15", title: "1. Introduction and Core Definition", speech: `<p>My topic is the morpheme, the minimal unit of meaning. We have seen that the word <em>word</em> is a complicated notion, so linguists look for a smaller and more precise building block. That building block is the <mark>morpheme</mark> <span class="hu">(morféma)</span>. A morpheme is standardly defined as the <strong>minimal unit of meaning or grammatical <span class="hu">(nyelvtani)</span> function</strong> in a language. <em>Minimal</em> means that it cannot be broken down into smaller parts which are still meaningful.</p><p>The study of these elements is exactly what morphology is about. The term <em>morphology</em> literally means <strong>the study of forms</strong>. It was borrowed from biology in the middle of the nineteenth century and then used for language. Interestingly, the word <em>morphology</em> is itself built from two morphemes: <span class="ling-ex">morph</span>, which means form, and <span class="ling-ex">-ology</span>, which means the science of, or the branch of knowledge concerning something. So the word literally means the science of word forms.</p>` },
    { time: "1:15 – 2:45", title: "2. Swahili Example and Internal Structure", speech: `<p>Some languages make the internal structure of words especially visible. A good example comes from <strong>Swahili</strong>. The single form <span class="ling-ex">nitakupenda</span> corresponds to a whole English sentence: <span class="ling-ex">I will love you</span>. We can break it into <strong>four recognizable pieces</strong>: <span class="ling-ex">ni-</span> means I, <span class="ling-ex">-ta-</span> means will, <span class="ling-ex">-ku-</span> means you, and <span class="ling-ex">-penda</span> means love. Whether we call <span class="ling-ex">nitakupenda</span> a single word or not, it clearly consists of several smaller elements, and each of them carries <span class="hu">(hordoz)</span> its own piece of meaning.</p><p>English shows the same kind of structure, just less obviously. The forms <span class="ling-ex">talks, talker, talked</span> and <span class="ling-ex">talking</span> all clearly share the element <span class="ling-ex">talk</span>, combined with <span class="ling-ex">-s, -er, -ed</span> and <span class="ling-ex">-ing</span>. So a morpheme is not always a word, and a word can contain several morphemes. This is the main idea of morphological analysis <span class="hu">(elemzés)</span>. When we analyze a word, we always ask two questions: which smaller parts can I find in it, and does each part carry some meaning or grammatical function?</p>` },
    { time: "2:45 – 4:00", title: "3. Meaning versus Grammatical Function", speech: `<p>It is important to see that morphemes carry two different kinds of content. Some morphemes carry a recognizable <strong>chunk of meaning</strong> on their own. For example, <span class="ling-ex">new</span> in <span class="ling-ex">renewed</span>, or <span class="ling-ex">tour</span> in <span class="ling-ex">tourists</span>. Other morphemes carry <strong>purely grammatical <span class="hu">(nyelvtani)</span> information</strong>, such as the <span class="ling-ex">-ed</span> that marks <span class="hu">(jelöl)</span> the past tense, or the <span class="ling-ex">-s</span> that marks the plural.</p><p>Let us analyze <span class="hu">(elemezni)</span> the word <span class="ling-ex">renewed</span>. It contains <strong>three morphemes</strong>. The first is <span class="ling-ex">new</span>, a unit of meaning. The second is <span class="ling-ex">re-</span>, which means again, and it is also a unit of meaning. The third is <span class="ling-ex">-ed</span>, a unit of grammatical function, which marks the past tense. Notice that the word has only two syllables, but three morphemes. So the morpheme is a unit of meaning and function, not a unit of sound.</p>` },
    { time: "4:00 – 5:00", title: "4. Classification Overview and Conclusion", speech: `<p>Linguists classify morphemes in three ways. First, a morpheme can be <mark>free</mark> <span class="hu">(szabad)</span> or <mark>bound</mark> <span class="hu">(kötött)</span>, depending on whether it can stand alone as a word. Second, free morphemes are either <strong>lexical</strong>, like <span class="ling-ex">girl</span> or <span class="ling-ex">sad</span>, or <strong>functional</strong>, like <span class="ling-ex">and</span> or <span class="ling-ex">the</span>. Third, bound morphemes, that is affixes, are either <mark>derivational</mark> <span class="hu">(képző)</span> or <mark>inflectional</mark> <span class="hu">(rag, jel)</span>. I will not go into detail now, because each of these pairs is a separate topic.</p><p>To conclude, the morpheme is the central notion of morphology. It is the smallest unit of meaning or grammatical <span class="hu">(nyelvtani)</span> function, and with its help we can describe something every speaker does effortlessly <span class="hu">(erőfeszítés nélkül)</span>: building an unlimited <span class="hu">(korlátlan)</span> stock of words out of a limited stock of meaningful parts. Thank you.</p>` }
  ],
  followUpQuestions: [
    { q: "How many morphemes does 'renewed' contain? Name them.", a: "Three: re- (again, a unit of meaning), new (a unit of meaning) and -ed (a unit of grammatical function, past tense)." },
    { q: "Is a morpheme the same as a syllable?", a: "No. A morpheme is a unit of meaning or grammatical function, a syllable is a unit of sound. Renewed has two syllables but three morphemes." },
    { q: "What does the Swahili example nitakupenda show?", a: "It shows that one form can contain several morphemes: ni- (I), -ta- (will), -ku- (you) and -penda (love). It corresponds to the English sentence I will love you." }
  ],
  vocab: [
    { en: "morpheme", hu: "morféma", note: "A legkisebb jelentéshordozó vagy nyelvtani funkciójú egység." },
    { en: "minimal unit", hu: "legkisebb egység", note: "Nem bontható kisebb jelentéses részekre." },
    { en: "grammatical function", hu: "nyelvtani funkció", note: "Pl. múlt idő (-ed), többes szám (-s)." },
    { en: "affix", hu: "toldalék", note: "Kötött morféma: előtag (prefix) vagy utótag (suffix)." },
    { en: "-ology", hu: "-tan, -logia", note: "'a tudománya': morph + -ology." },
    { en: "internal structure", hu: "belső szerkezet", note: "Hogyan épül fel a szó kisebb részekből." },
    { en: "Swahili", hu: "szuahéli", note: "Kelet-afrikai nyelv, a morfémák nagyon jól láthatók benne." },
    { en: "syllable", hu: "szótag", note: "Hangegység, nem azonos a morfémával." }
  ]
});

window.EXAM_QUESTIONS.push({
  id: "t2-q2-1",
  topicId: "topic-2",
  topicBadge: "Topic 2",
  topicTitle: "Topic 2: Morphology",
  topicHuTitle: "2. Témakör: Morfológia (Alaktan)",
  qNum: "2.2.1",
  title: "2.1. Free and Bound Morphemes",
  huTitle: "Szabad és kötött morfémák (toldalékok, szótövek és kötött tövek)",
  source: "Lecture 2.pdf • Section 3",
  summary: "Definiáld a szabad és kötött morfémát, az affixumot és a szótövet (stem), majd mutasd be a kivételt: a receive, reduce, repeat szavakban a re- mellett a -ceive, -duce, -peat kötött tő (bound stem).",
  keyPoints: [
    "Free morphemes stand alone: new, tour",
    "Bound morphemes need a host: re-, -ist, -ed, -s",
    "Affixes: prefixes and suffixes",
    "Stem: undressed, carelessness",
    "Bound stems: receive, reduce, repeat"
  ],
  notesHtml: `
    <div class="def-box"><div class="def-box-label">📘 Key Definitions</div>
      <p><strong>Free morpheme <span class="hu">(szabad morféma)</span>:</strong> can stand by itself as a complete word: <span class="ling-ex">new, tour</span>.<br/>
      <strong>Bound morpheme <span class="hu">(kötött morféma)</span>:</strong> cannot normally stand alone; it must be attached to another form: <span class="ling-ex">re-, -ist, -ed, -s</span>.<br/>
      <strong>Affix <span class="hu">(toldalék)</span>:</strong> the collective name of bound morphemes which attach <span class="hu">(hozzákapcsolódik)</span> to a base (prefixes <span class="hu">(előtagok)</span> before, suffixes <span class="hu">(utótagok)</span> after).<br/>
      <strong>Stem <span class="hu">(szótő)</span>:</strong> the free morpheme to which a bound morpheme attaches <span class="hu">(kapcsolódik)</span>.<br/>
      <strong>Bound stem <span class="hu">(kötött tő)</span>:</strong> a stem which cannot occur on its own as an independent <span class="hu">(önálló)</span> word.</p></div>
    <div class="ex-box"><div class="ex-box-label">💡 Professor's Examples</div><ul>
      <li><span class="ling-ex">undressed</span> = <code>un-</code> (bound prefix <span class="hu">(előtag)</span>) + <code>dress</code> (free stem) + <code>-ed</code> (bound suffix <span class="hu">(utótag)</span>).</li>
      <li><span class="ling-ex">carelessness</span> = <code>care</code> (free stem) + <code>-less</code> (bound) + <code>-ness</code> (bound).</li>
      <li><span class="ling-ex">receive, reduce, repeat</span>: we can identify the bound prefix <code>re-</code>, but what remains (<code>-ceive, -duce, -peat</code>) is <strong>not an independent English word</strong>, so it is a <mark>bound stem</mark>.</li></ul></div>
    <div class="table-wrap"><table class="study-table"><thead><tr><th></th><th>Free</th><th>Bound</th></tr></thead><tbody>
      <tr><td>Stands alone?</td><td>Yes</td><td>No</td></tr>
      <tr><td>Examples</td><td>new, tour, dress, care</td><td>re-, un-, -ist, -ed, -s, -less, -ness</td></tr>
      <tr><td>Role</td><td>can be a stem</td><td>affix (or bound stem)</td></tr></tbody></table></div>
    <div class="tip-box"><div class="tip-box-label">⚠️ Exam Tip</div><p>The simple picture 'free = stem, bound = affix' is a simplification. The professor wants you to mention <strong>bound stems</strong> (<span class="ling-ex">-ceive, -duce, -peat</span>): they behave like stems, because they combine <span class="hu">(kombinálódik)</span> with affixes, but they cannot occur on their own.</p></div>
  `,
  oralScript: [
    { time: "0:00 – 1:15", title: "1. Introduction: Two Types of Morphemes", speech: `<p>My topic is the distinction <span class="hu">(megkülönböztetés)</span> between free and bound morphemes. After we have defined the morpheme as the smallest unit of meaning or grammatical <span class="hu">(nyelvtani)</span> function, the first and most basic classification <span class="hu">(osztályozás)</span> asks one simple question: <strong>can this morpheme stand alone?</strong> If the answer is yes, we speak about a <mark>free morpheme</mark> <span class="hu">(szabad morféma)</span>. If the answer is no, it is a <mark>bound morpheme</mark> <span class="hu">(kötött morféma)</span>.</p><p>Free morphemes can stand by themselves as complete words. For example, <span class="ling-ex">new</span> and <span class="ling-ex">tour</span> are both free morphemes, because each of them can be said on its own as a meaningful word. Bound morphemes, by contrast, cannot normally stand alone. They must be attached to some other form. Typical examples are <span class="ling-ex">re-</span>, <span class="ling-ex">-ist</span>, <span class="ling-ex">-ed</span> and <span class="ling-ex">-s</span>. You never hear a speaker say just <span class="ling-ex">-ed</span> as a complete word.</p>` },
    { time: "1:15 – 2:45", title: "2. Affixes and Stems", speech: `<p>Bound morphemes which attach <span class="hu">(hozzákapcsolódik)</span> to a base in this way are known collectively as <mark>affixes</mark> <span class="hu">(toldalékok)</span>. Affixes which come before the base are <strong>prefixes</strong> <span class="hu">(előtagok)</span>, and those which come after the base are <strong>suffixes</strong> <span class="hu">(utótagok)</span>. English has both, and some of them are derivational and some are inflectional, which is the topic of another question.</p><p>When a bound morpheme attaches <span class="hu">(kapcsolódik)</span> to a free morpheme, the free morpheme functions as what we technically call a <mark>stem</mark> <span class="hu">(szótő)</span>. Let me give two examples. In the word <span class="ling-ex">undressed</span>, the prefix <span class="hu">(előtag)</span> <span class="ling-ex">un-</span> is bound, and it attaches to the stem <span class="ling-ex">dress</span>, which is free. The stem then takes the bound suffix <span class="hu">(utótag)</span> <span class="ling-ex">-ed</span>. In the word <span class="ling-ex">carelessness</span>, the free stem <span class="ling-ex">care</span> takes two bound suffixes <span class="hu">(utótagok)</span>, <span class="ling-ex">-less</span> and <span class="ling-ex">-ness</span>. So one word can contain one free morpheme and several bound ones.</p>` },
    { time: "2:45 – 4:00", title: "3. The Problem of Bound Stems", speech: `<p>This picture is useful, but it simplifies things somewhat. Consider the words <span class="ling-ex">receive</span>, <span class="ling-ex">reduce</span> and <span class="ling-ex">repeat</span>. We can still identify the bound morpheme <span class="ling-ex">re-</span> at the front. But what remains, that is <span class="ling-ex">-ceive</span>, <span class="ling-ex">-duce</span> and <span class="ling-ex">-peat</span>, is <strong>not an independent <span class="hu">(önálló)</span> English word</strong>. Therefore it cannot count as a free morpheme in the ordinary sense.</p><p>Linguists describe elements like these as <mark>bound stems</mark> <span class="hu">(kötött tövek)</span>. They behave like stems, because they combine <span class="hu">(kombinálódik)</span> with affixes, for example <span class="ling-ex">re-</span>, but unlike ordinary stems they cannot occur on their own. This shows that the simple rule, free morphemes are stems and bound morphemes are affixes, is not completely true. In an exam analysis it is worth mentioning this exception, because it shows that you understand the limits of the basic definition. There is a third category <span class="hu">(kategória)</span>, the bound stem, which is a stem but is not free. Many words of Latin origin in English contain such bound stems.</p>` },
    { time: "4:00 – 5:00", title: "4. Summary and Conclusion", speech: `<p>Let me summarize my answer. Morphemes fall into two broad types. <strong>Free morphemes</strong> can stand alone as words, like <span class="ling-ex">new</span>, <span class="ling-ex">tour</span>, <span class="ling-ex">dress</span> and <span class="ling-ex">care</span>. <strong>Bound morphemes</strong> cannot stand alone, and they must attach <span class="hu">(hozzákapcsolódik)</span> to another form. The bound morphemes which attach to a base are called affixes, and they are either prefixes <span class="hu">(előtagok)</span> or suffixes <span class="hu">(utótagok)</span>. The base itself is called the stem. If the stem is free, as in <span class="ling-ex">undressed</span> or <span class="ling-ex">carelessness</span>, the analysis <span class="hu">(elemzés)</span> is easy. If the stem is bound, as in <span class="ling-ex">receive</span>, <span class="ling-ex">reduce</span> and <span class="ling-ex">repeat</span>, we speak about bound stems.</p><p>This classification <span class="hu">(osztályozás)</span> is the foundation <span class="hu">(alap)</span> for the next ones. We can now divide free morphemes into lexical and functional ones, and bound morphemes into derivational and inflectional ones. Thank you for your attention.</p>` }
  ],
  followUpQuestions: [
    { q: "Give an example of a word with one free and two bound morphemes.", a: "Carelessness: care is the free stem, -less and -ness are bound suffixes. Another example is undressed: un- (bound prefix), dress (free stem), -ed (bound suffix)." },
    { q: "What is a bound stem?", a: "A bound stem is an element which behaves like a stem because it combines with affixes, but it cannot occur on its own as a word. Examples are -ceive in receive, -duce in reduce and -peat in repeat." },
    { q: "Are all affixes bound morphemes?", a: "Yes. All English affixes, both prefixes and suffixes, are bound morphemes, because they cannot stand alone as words." }
  ],
  vocab: [
    { en: "free morpheme", hu: "szabad morféma", note: "Önállóan is szóként állhat: new, tour." },
    { en: "bound morpheme", hu: "kötött morféma", note: "Csak más alakhoz kapcsolva fordul elő: re-, -ed, -s." },
    { en: "affix", hu: "toldalék", note: "Előtag vagy utótag." },
    { en: "prefix / suffix", hu: "előtag / utótag", note: "re-, un- / -ist, -ness." },
    { en: "stem", hu: "szótő", note: "A szabad morféma, amelyhez kötött morféma kapcsolódik." },
    { en: "bound stem", hu: "kötött szótő", note: "Tő, de önállóan nem szó: -ceive, -duce, -peat." },
    { en: "attach", hu: "hozzákapcsolódik", note: "A toldalék a tőhöz tapad." },
    { en: "independent word", hu: "önálló szó", note: "Egyedül is használható szó." }
  ]
});

window.EXAM_QUESTIONS.push({
  id: "t2-q2-2",
  topicId: "topic-2",
  topicBadge: "Topic 2",
  topicTitle: "Topic 2: Morphology",
  topicHuTitle: "2. Témakör: Morfológia (Alaktan)",
  qNum: "2.2.2",
  title: "2.2. Lexical and Functional Morphemes",
  huTitle: "Lexikális és funkcionális morfémák (nyílt és zárt szóosztályok)",
  source: "Lecture 2.pdf • Section 4 + Lecture 3.pdf • Section 2",
  summary: "A szabad morfémák két csoportja: lexikális (nyílt osztály: girl, house, blog, selfie) és funkcionális (zárt osztály: and, but, the). Bővítsd ki a Lecture 3 három szócsaládjával (lexical, function, inserts), a headline-teszttel és a semantic bleaching jelenséggel.",
  keyPoints: [
    "Lexical morphemes = open class (blog, download, selfie)",
    "Functional morphemes = closed class (and, but, when, on, the, that, it)",
    "Lecture 3: three families: lexical words, function words, inserts",
    "Headline test: Elderly Care Crisis Warning",
    "Classes are tendencies: quotative like, semantic bleaching"
  ],
  notesHtml: `
    <div class="def-box"><div class="def-box-label">📘 Key Definitions</div>
      <p><strong>Lexical morphemes <span class="hu">(lexikális morfémák)</span>:</strong> ordinary nouns, verbs, adjectives and adverbs which carry the substantive <span class="hu">(érdemi)</span> content of a message: <span class="ling-ex">girl, house, tiger, sad, yellow, open, break</span>. They form an <mark>open class</mark> <span class="hu">(nyílt osztály)</span>: new members can be added at any time (<span class="ling-ex">blog, download, selfie</span>).<br/>
      <strong>Functional morphemes <span class="hu">(funkcionális morfémák)</span>:</strong> free morphemes which do largely grammatical <span class="hu">(nyelvtani)</span> work: <span class="ling-ex">and, but, when, on, the, that, it</span>. They are conjunctions, prepositions, articles and pronouns and form a <mark>closed class</mark> <span class="hu">(zárt osztály)</span>: new members are almost never added.</p></div>
    <h4>Lecture 3: three families of words</h4>
    <div class="table-wrap"><table class="study-table"><thead><tr><th>Family</th><th>Class</th><th>Features and examples</th></tr></thead><tbody>
      <tr><td><strong>Lexical (content) words</strong></td><td>open</td><td>nouns, verbs, adjectives, adverbs; main carriers of information; most numerous; rich internal structure (<span class="ling-ex">un-friend-li-ness</span>); can be the head of a phrase (<span class="ling-ex">completion of the task</span>); carry stress; survive in headlines.</td></tr>
      <tr><td><strong>Function words</strong></td><td>closed</td><td>determiners, prepositions, conjunctions, pronouns; little independent <span class="hu">(önálló)</span> meaning; cannot perform a syntactic <span class="hu">(mondattani)</span> function alone; very frequent. <span class="ling-ex">the boy / a boy</span>; <span class="ling-ex">of</span> can mark possession.</td></tr>
      <tr><td><strong>Inserts</strong></td><td>mainly spoken</td><td>no syntactic function; set off by intonation or punctuation: <span class="ling-ex">Well, we made it</span>. Interjections (<span class="ling-ex">oh, wow</span>), modal words (<span class="ling-ex">perhaps, fortunately</span>), response signals (<span class="ling-ex">yeah, no, OK</span>).</td></tr></tbody></table></div>
    <div class="ex-box"><div class="ex-box-label">💡 Professor's Examples</div><ul>
      <li><strong>Headline test:</strong> <span class="ling-ex">Elderly Care Crisis Warning</span> contains only lexical words, and the message is still recoverable <span class="hu">(visszafejthető)</span>.</li>
      <li>New lexical words: <span class="ling-ex">blog, download, selfie</span>. It is hard to think of a new conjunction, preposition or article.</li>
      <li><strong>Not perfectly rigid:</strong> new discourse marker <span class="ling-ex">I was like, wow!</span> (quotative <em>like</em>); <mark>semantic bleaching</mark> <span class="hu">(jelentéselhalványulás)</span> of <span class="ling-ex">do</span> in <span class="ling-ex">I did the homework</span> and <span class="ling-ex">make</span> in <span class="ling-ex">make a call</span>.</li></ul></div>
    <div class="tip-box"><div class="tip-box-label">⚠️ Exam Tip</div><p>Do not confuse <em>lexical/functional</em> (types of <strong>free</strong> morphemes) with <em>derivational/inflectional</em> (types of <strong>bound</strong> morphemes).</p></div>
  `,
  oralScript: [
    { time: "0:00 – 1:15", title: "1. Introduction: Free Morphemes Divide into Two Classes", speech: `<p>In this question I will talk about lexical and functional morphemes. We have already seen that free morphemes are those which can stand alone as words. Now we divide these free morphemes into <strong>two further categories</strong>, according to the kind of job they do in the sentence. The first category <span class="hu">(kategória)</span> is the <mark>lexical morphemes</mark> <span class="hu">(lexikális morfémák)</span>, and the second is the <mark>functional morphemes</mark> <span class="hu">(funkcionális morfémák)</span>.</p><p>Lexical morphemes are the ordinary nouns, verbs, adjectives and adverbs. They carry the <strong>substantive content</strong> <span class="hu">(érdemi tartalom)</span> of a message. Typical examples from the lecture are <span class="ling-ex">girl, house, tiger, sad, yellow, open</span> and <span class="ling-ex">break</span>. If I say these words, you can immediately imagine something concrete <span class="hu">(konkrét)</span>: a person, a place, an animal, a colour, an action.</p>` },
    { time: "1:15 – 2:45", title: "2. Open Class and Closed Class", speech: `<p>Lexical morphemes form what we call an <mark>open class</mark> <span class="hu">(nyílt osztály)</span>. This means that new members can be added at any time, because speakers regularly coin or borrow new words to name new things. Think of <span class="ling-ex">blog</span>, <span class="ling-ex">download</span> or <span class="ling-ex">selfie</span>. These words did not exist a few decades ago, and today everybody uses them.</p><p>Functional morphemes, on the other hand, are free morphemes which do largely <strong>grammatical work</strong>. Examples are <span class="ling-ex">and, but, when, on, the, that</span> and <span class="ling-ex">it</span>. They make up the closed class of conjunctions, prepositions, articles and pronouns. It is a <mark>closed class</mark> <span class="hu">(zárt osztály)</span> because new members are almost never added. It is really difficult to think of a conjunction, a preposition or an article which has recently entered English. That is exactly why we call this class closed.</p>` },
    { time: "2:45 – 4:00", title: "3. Lecture 3: Three Families of Words", speech: `<p>The same idea appears in a broader form when we classify words into three families. The first family is <strong>lexical or content words</strong>, which are the main carriers of information. They are by far the most numerous, they often have a rich internal structure, for example <span class="ling-ex">unfriendliness</span> is <span class="ling-ex">un + friend + li + ness</span>, they can be the head of a phrase, and they carry stress in speech. A nice test is the newspaper headline. In <span class="ling-ex">Elderly Care Crisis Warning</span> only lexical words survive, and we still understand the message.</p><p>The second family is <strong>function words</strong>: determiners, prepositions, conjunctions and pronouns. They have little or no independent <span class="hu">(önálló)</span> lexical meaning, and they signal how other units relate to one another. For instance, the articles show whether a noun is definite or indefinite, <span class="ling-ex">the boy</span> versus <span class="ling-ex">a boy</span>. The third family is <strong>inserts</strong>, which occur mainly in spoken language and have no syntactic <span class="hu">(mondattani)</span> function, as in <span class="ling-ex">Well, we made it</span>. They include <span class="ling-ex">oh</span> and <span class="ling-ex">wow</span> for emotion, <span class="ling-ex">perhaps</span> and <span class="ling-ex">fortunately</span> for attitude, and <span class="ling-ex">yeah</span> or <span class="ling-ex">OK</span> as responses.</p>` },
    { time: "4:00 – 5:00", title: "4. Tendencies, Not Laws, and Conclusion", speech: `<p>It is important to add that these classes describe tendencies, not rigid laws. Function-word classes are not perfectly closed. English speakers have developed new discourse markers, such as the quotative <span class="ling-ex">like</span> in <span class="ling-ex">I was like, wow!</span> Also, some lexical verbs undergo <mark>semantic bleaching</mark> <span class="hu">(jelentéselhalványulás)</span>. They lose much of their original content and move towards a grammatical <span class="hu">(nyelvtani)</span> role, as happens with <span class="ling-ex">do</span> in <span class="ling-ex">I did the homework</span> or <span class="ling-ex">make</span> in <span class="ling-ex">make a call</span>.</p><p>To conclude, lexical morphemes are an open class and carry the content of the message, while functional morphemes are a closed class and carry grammar. Together they make up the vocabulary of every sentence we say. Please remember that this pair, lexical and functional, describes free morphemes, and it is different from the pair derivational and inflectional, which describes bound morphemes. Thank you.</p>` }
  ],
  followUpQuestions: [
    { q: "Why is the class of functional morphemes called closed?", a: "Because new members are almost never added. We can easily coin new nouns like selfie, but it is very hard to think of a new conjunction, preposition or article." },
    { q: "What does the headline test show?", a: "In a headline like Elderly Care Crisis Warning only lexical words remain, and the message is still recoverable. This shows that lexical words carry the main content." },
    { q: "What are inserts?", a: "Inserts are words used mainly in speech with no syntactic function, set off by intonation or punctuation, for example oh, wow, perhaps, fortunately, yeah, OK." }
  ],
  vocab: [
    { en: "lexical morpheme", hu: "lexikális morféma", note: "Tartalmas szabad morféma: girl, house, sad." },
    { en: "functional morpheme", hu: "funkcionális morféma", note: "Nyelvtani feladatú szabad morféma: and, the, on." },
    { en: "open class", hu: "nyílt osztály", note: "Újabb tagokkal bővülhet: blog, selfie." },
    { en: "closed class", hu: "zárt osztály", note: "Szinte soha nem kap új tagot." },
    { en: "content word", hu: "tartalmas szó", note: "Főnév, ige, melléknév, határozószó." },
    { en: "inserts", hu: "beszúrások", note: "Főleg beszédben: oh, wow, OK, well." },
    { en: "semantic bleaching", hu: "jelentéselhalványulás", note: "Az ige elveszti tartalmi jelentését (make a call)." },
    { en: "head of a phrase", hu: "szószerkezet alaptagja", note: "Pl. completion of the task: a completion." },
    { en: "quotative like", hu: "idéző like", note: "I was like, wow!" }
  ]
});

window.EXAM_QUESTIONS.push({
  id: "t2-q2-3",
  topicId: "topic-2",
  topicBadge: "Topic 2",
  topicTitle: "Topic 2: Morphology",
  topicHuTitle: "2. Témakör: Morfológia (Alaktan)",
  qNum: "2.2.3",
  title: "2.3. Derivational and Inflectional Morphemes",
  huTitle: "Képzők (derivációs) és ragok/jelek (inflexiós morfémák — az angol 8 ragja)",
  source: "Lecture 2.pdf • Section 5",
  summary: "Ez az egyik legfontosabb kérdés: a képző (új szót hoz létre, gyakran szófajt vált) és a rag (nyelvtani információt jelöl, szófajt sosem vált). Fel kell sorolnod az angol 8 inflexiós toldalékot, a teacher/older példát, a sorrendi szabályt (teachers) és a 13 morfémás mondatot.",
  keyPoints: [
    "Derivational: new words, often change category (good → goodness)",
    "Inflectional: grammatical information, never change category",
    "All 8 English inflectional suffixes",
    "-er in teacher (derivational) vs. older (inflectional)",
    "Order: stem + derivational + inflectional (teachers)",
    "13 morphemes in the teacher's wildness sentence"
  ],
  notesHtml: `
    <div class="def-box"><div class="def-box-label">📘 Key Definitions</div>
      <p><strong>Derivational morphemes <span class="hu">(képzők)</span>:</strong> used to build <strong>new words</strong>, often shifting the word into a different grammatical <span class="hu">(nyelvtani)</span> category <span class="hu">(kategória)</span>.<br/>
      <strong>Inflectional morphemes <span class="hu">(ragok, jelek)</span>:</strong> do not produce new words; they mark <strong>grammatical information</strong> about an existing word: singular/plural, present/past, comparative/superlative.</p></div>
    <div class="ex-box"><div class="ex-box-label">💡 Derivational examples (Lecture 2)</div><ul>
      <li><span class="ling-ex">good</span> (Adj) + <code>-ness</code> = <span class="ling-ex">goodness</span> (N)</li>
      <li><span class="ling-ex">care</span> (N) + <code>-ful / -less</code> = <span class="ling-ex">careful / careless</span> (Adj)</li>
      <li>Suffixes: <span class="ling-ex">foolish, quickly, payment</span>. Prefixes: <code>re-, pre-, ex-, mis-, co-, un-</code>.</li></ul></div>
    <h4>The 8 English inflectional morphemes (all suffixes <span class="hu">(utótagok)</span>!)</h4>
    <div class="table-wrap"><table class="study-table"><thead><tr><th>Attaches to</th><th>Suffix</th><th>Function</th><th>Example</th></tr></thead><tbody>
      <tr><td rowspan="2">Nouns</td><td><code>-'s</code></td><td>possessive</td><td><span class="ling-ex">Sarah's book</span></td></tr>
      <tr><td><code>-s</code></td><td>plural</td><td><span class="ling-ex">girls</span></td></tr>
      <tr><td rowspan="4">Verbs</td><td><code>-s</code></td><td>3rd person singular present</td><td><span class="ling-ex">likes</span></td></tr>
      <tr><td><code>-ing</code></td><td>present participle</td><td><span class="ling-ex">singing</span></td></tr>
      <tr><td><code>-ed</code></td><td>past tense</td><td><span class="ling-ex">walked</span></td></tr>
      <tr><td><code>-en</code></td><td>past participle</td><td><span class="ling-ex">taken</span></td></tr>
      <tr><td rowspan="2">Adjectives</td><td><code>-er</code></td><td>comparative</td><td><span class="ling-ex">older</span></td></tr>
      <tr><td><code>-est</code></td><td>superlative</td><td><span class="ling-ex">oldest</span></td></tr></tbody></table></div>
    <p>Note: the possessive <code>-'s</code> is a different morpheme from the contracted <code>-'s</code> in <span class="ling-ex">she's singing</span>, although they look identical in writing.</p>
    <div class="tip-box"><div class="tip-box-label">⚠️ Three Golden Rules</div>
      <p><strong>1. Category:</strong> an inflectional morpheme never changes the category: <span class="ling-ex">old</span> and <span class="ling-ex">older</span> are both adjectives. A derivational one can: <span class="ling-ex">teach</span> (V) + <code>-er</code> = <span class="ling-ex">teacher</span> (N).<br/>
      <strong>2. Look-alikes:</strong> comparative <code>-er</code> and agentive <code>-er</code> look identical, but historically and functionally they are two different morphemes.<br/>
      <strong>3. Order:</strong> derivational first, closer to the stem; inflectional second: <code>teach + -er + -s</code> = <span class="ling-ex">teachers</span>, never the reverse.</p></div>
    <div class="ex-box"><div class="ex-box-label">💡 The 13-morpheme sentence</div>
      <p><span class="ling-ex">The teacher's wildness shocked the girls' parents</span> can be broken down into <strong>thirteen morphemes</strong>: the (1) | teach (2) | -er (3) | -'s (4) | wild (5) | -ness (6) | shock (7) | -ed (8) | the (9) | girl (10) | -s' (11, plural and possessive written together) | parent (12) | -s (13).</p></div>
    <div class="tip-box"><div class="tip-box-label">⚠️ Irregularities</div><p>The regular <span class="hu">(szabályos)</span> plural <code>-s</code> explains <span class="ling-ex">cats</span>, but not why the plural of <span class="ling-ex">sheep</span> is <span class="ling-ex">sheep</span>, or why the plural of <span class="ling-ex">man</span> is <span class="ling-ex">men</span> and not <span class="ling-ex">*mans</span>. These are genuine irregularities <span class="hu">(szabálytalanságok)</span> the theory must accommodate <span class="hu">(kezelni, beilleszteni)</span>.</p></div>
  `,
  oralScript: [
    { time: "0:00 – 1:15", title: "1. Introduction and Core Definitions", speech: `<p>My topic is the difference between derivational and inflectional morphemes. We have already said that morphemes are free or bound, and that bound morphemes are called affixes. Now we look at the <strong>function</strong> of these affixes, and here we find two quite different types. <mark>Derivational morphemes</mark> <span class="hu">(képzők)</span> are used to build <strong>new words</strong>, and they often shift the word into a different grammatical <span class="hu">(nyelvtani)</span> category <span class="hu">(kategória)</span>. <mark>Inflectional morphemes</mark> <span class="hu">(ragok, jelek)</span> work differently. They do not produce new words. They only mark <strong>grammatical information</strong> about a word which already exists.</p><p>Let me give examples of derivation first. If we add <span class="ling-ex">-ness</span> to the adjective <span class="ling-ex">good</span>, we get the noun <span class="ling-ex">goodness</span>. If we add <span class="ling-ex">-ful</span> or <span class="ling-ex">-less</span> to the noun <span class="ling-ex">care</span>, we get the adjectives <span class="ling-ex">careful</span> and <span class="ling-ex">careless</span>. Other derivational suffixes <span class="hu">(utótagok)</span> are <span class="ling-ex">-ish</span> in <span class="ling-ex">foolish</span>, <span class="ling-ex">-ly</span> in <span class="ling-ex">quickly</span> and <span class="ling-ex">-ment</span> in <span class="ling-ex">payment</span>. Prefixes like <span class="ling-ex">re-, pre-, ex-, mis-, co-</span> and <span class="ling-ex">un-</span> are also derivational.</p>` },
    { time: "1:15 – 2:45", title: "2. The Eight English Inflectional Morphemes", speech: `<p>English has a strikingly small inventory <span class="hu">(készlet)</span> of inflectional morphemes. There are <strong>only eight</strong> in total, and all of them are suffixes <span class="hu">(utótagok)</span>. Two attach <span class="hu">(hozzákapcsolódik)</span> to nouns: the possessive <span class="ling-ex">-'s</span>, as in <span class="ling-ex">Sarah's book</span>, and the plural <span class="ling-ex">-s</span>, as in <span class="ling-ex">girls</span>. Four attach to verbs: <span class="ling-ex">-s</span> for the third person singular present, as in <span class="ling-ex">likes</span>; <span class="ling-ex">-ing</span> for the present participle, as in <span class="ling-ex">singing</span>; <span class="ling-ex">-ed</span> for the past tense, as in <span class="ling-ex">walked</span>; and <span class="ling-ex">-en</span> for the past participle, as in <span class="ling-ex">taken</span>. Two attach to adjectives: <span class="ling-ex">-er</span> for the comparative, as in <span class="ling-ex">older</span>, and <span class="ling-ex">-est</span> for the superlative, as in <span class="ling-ex">oldest</span>.</p><p>One more detail: the possessive <span class="ling-ex">-'s</span> is a different morpheme from the contracted <span class="ling-ex">-'s</span> in <span class="ling-ex">she's singing</span>, even though they look identical in writing.</p>` },
    { time: "2:45 – 4:00", title: "3. Why the Distinction Matters", speech: `<p>The distinction <span class="hu">(megkülönböztetés)</span> has real grammatical <span class="hu">(nyelvtani)</span> consequences <span class="hu">(következmények)</span>. First, an inflectional morpheme <strong>never changes the grammatical category <span class="hu">(kategória)</span></strong> of a word. Both <span class="ling-ex">old</span> and <span class="ling-ex">older</span> are adjectives, so the comparative <span class="ling-ex">-er</span> only produces another form of the same adjective. A derivational morpheme, by contrast, can change the category completely. If we add <span class="ling-ex">-er</span> to the verb <span class="ling-ex">teach</span>, we get the noun <span class="ling-ex">teacher</span>. The fact that the comparative <span class="ling-ex">-er</span> and the agentive <span class="ling-ex">-er</span> look the same is only a coincidence <span class="hu">(véletlen egybeesés)</span>. They are two separate morphemes doing two different jobs, and looking alike does not mean behaving alike.</p><p>Second, there is a strict <mark>order</mark>. When a word contains both types of suffixes <span class="hu">(utótagok)</span>, the derivational one always comes first, closer to the stem, and the inflectional one comes second. So <span class="ling-ex">teach</span> plus <span class="ling-ex">-er</span>, which is derivational, plus <span class="ling-ex">-s</span>, which is inflectional, gives <span class="ling-ex">teachers</span>, never the reverse. A sentence as short as <span class="ling-ex">The teacher's wildness shocked the girls' parents</span> can be analyzed into <strong>thirteen morphemes</strong>, which shows how much structure ordinary sentences contain.</p>` },
    { time: "4:00 – 5:00", title: "4. Rough Edges and Conclusion", speech: `<p>This tidy picture also has rough edges. The regular <span class="hu">(szabályos)</span> plural suffix <span class="hu">(utótag)</span> <span class="ling-ex">-s</span> explains <span class="ling-ex">cats</span> easily, but it says nothing about why the plural of <span class="ling-ex">sheep</span> is simply <span class="ling-ex">sheep</span>, or why the plural of <span class="ling-ex">man</span> is <span class="ling-ex">men</span> and not <span class="ling-ex">mans</span>. These are not failures of the theory. They are genuine irregularities <span class="hu">(szabálytalanságok)</span>, and any adequate description of English morphology has to treat them as special cases. In the next question I will explain them with the help of morphs, allomorphs and suppletion.</p><p>To sum up, derivational morphemes create new lexemes, often with a new word class, while inflectional morphemes only express grammatical <span class="hu">(nyelvtani)</span> categories such as number, case, tense and degree. English has eight inflectional suffixes <span class="hu">(utótagok)</span>, and they always follow the derivational ones. This is a very useful test when we analyze <span class="hu">(elemezni)</span> a word, because it tells us whether we are creating a new word or only a new form of the same word. Thank you.</p>` }
  ],
  followUpQuestions: [
    { q: "Why is -er in 'teacher' different from -er in 'older'?", a: "In teacher, -er is derivational: it turns the verb teach into the noun teacher, so the category changes. In older, -er is inflectional: it only marks the comparative, and old and older are both adjectives." },
    { q: "What is the order of derivational and inflectional suffixes in one word?", a: "The derivational suffix comes first, next to the stem, and the inflectional suffix comes after it: teach + -er + -s = teachers." },
    { q: "List the eight English inflectional morphemes.", a: "Nouns: possessive -'s and plural -s. Verbs: third person singular -s, present participle -ing, past tense -ed, past participle -en. Adjectives: comparative -er and superlative -est." }
  ],
  vocab: [
    { en: "derivational morpheme", hu: "képző", note: "Új szót hoz létre, gyakran szófajt vált." },
    { en: "inflectional morpheme", hu: "rag, jel (inflexiós morféma)", note: "Nyelvtani információt jelöl, szófajt nem vált." },
    { en: "grammatical category", hu: "szófaj / nyelvtani kategória", note: "Főnév, ige, melléknév stb." },
    { en: "possessive", hu: "birtokos eset", note: "-'s: Sarah's book." },
    { en: "comparative / superlative", hu: "középfok / felsőfok", note: "-er, -est." },
    { en: "past participle", hu: "múlt idejű melléknévi igenév", note: "-en: taken." },
    { en: "agentive -er", hu: "cselekvőt jelölő -er", note: "teach → teacher (aki tanít)." },
    { en: "contracted form", hu: "összevont alak", note: "she's = she is, nem birtokos." },
    { en: "irregularity", hu: "szabálytalanság", note: "sheep, men: a szabályos -s nem működik." }
  ]
});

window.EXAM_QUESTIONS.push({
  id: "t2-q2-5",
  topicId: "topic-2",
  topicBadge: "Topic 2",
  topicTitle: "Topic 2: Morphology",
  topicHuTitle: "2. Témakör: Morfológia (Alaktan)",
  qNum: "2.2.5",
  title: "2.5. Morphs and Allomorphs (and Suppletion)",
  huTitle: "Morfok, allomorfok, zéró allomorf és szuppletivizmus",
  source: "Lecture 2.pdf • Section 6",
  summary: "Különítsd el a morfémát (absztrakt) a morftól (konkrét hangalak), majd mutasd be a többes szám allomorfjait (/s/, /əz/, zéró, belső magánhangzóváltás), a szuppletív alakokat, a gyerekek túláltalánosítását (mans, goed) és az összetett szavak többes számát.",
  keyPoints: [
    "Morpheme (abstract) vs. morph (concrete realization)",
    "Allomorphs of PLURAL: /s/, /əz/, zero (sheep), vowel change (men)",
    "Allomorphs of PAST TENSE: walked, helped, went, was/were",
    "Suppletion: child/children, go/went, good/better",
    "Overregularization: mans, goed",
    "Compounds: mothers-in-law, attorneys general, footmen"
  ],
  notesHtml: `
    <div class="def-box"><div class="def-box-label">📘 Key Definitions</div>
      <p><strong>Morpheme:</strong> an abstract <span class="hu">(elvont)</span> unit.<br/>
      <strong>Morph <span class="hu">(morf)</span>:</strong> one of its concrete <span class="hu">(konkrét)</span> phonetic <span class="hu">(hangtani)</span> realizations. <span class="ling-ex">cats</span> = two morphs, <code>cat</code> + <code>-s</code>.<br/>
      <strong>Allomorphs <span class="hu">(allomorfok, alakváltozatok)</span>:</strong> several different morphs which are versions of one and the same underlying <span class="hu">(mögöttes)</span> morpheme. The prefix <span class="hu">(előtag)</span> <em>allo-</em> means 'one of a related set'.<br/>
      <strong>Suppletive forms <span class="hu">(szuppletív alakok)</span>:</strong> the grammatical <span class="hu">(nyelvtani)</span> relationship is signalled not by an affix but by switching to what is historically a different root altogether.</p></div>
    <div class="ex-box"><div class="ex-box-label">💡 Professor's Examples</div><ul>
      <li><span class="ling-ex">cats</span>: morphs <code>cat</code> + <code>-s</code> (/s/). <span class="ling-ex">buses</span>: morphs <code>bus</code> + <code>-es</code> (/əz/): the <strong>same plural morpheme</strong> with a different shape.</li>
      <li>Allomorphs of PLURAL: <code>/s/</code> (cats), <code>/əz/</code> (buses), <strong>zero allomorph</strong> (<span class="ling-ex">sheep</span> = sheep + nothing audible), <strong>internal vowel change</strong> /æ/ → /ɛ/ (<span class="ling-ex">man → men</span>).</li>
      <li>PAST TENSE: regular <span class="hu">(szabályos)</span> <span class="ling-ex">walked, helped</span>; irregular <span class="hu">(szabálytalan)</span> <span class="ling-ex">go → went</span>, <span class="ling-ex">be → was / were</span>.</li>
      <li>Suppletion: <span class="ling-ex">child / children, go / went, good / better</span>.</li>
      <li>Children say <span class="ling-ex">*mans, *goed</span>: <mark>overregularization</mark> <span class="hu">(túláltalánosítás)</span>.</li>
      <li>Compounds: <span class="ling-ex">mothers-in-law</span>; <span class="ling-ex">attorneys general</span> (careful legal usage; everyday <span class="ling-ex">attorney generals</span>); <span class="ling-ex">footman → footmen</span>, not <span class="ling-ex">*footmans</span>.</li></ul></div>
    <div class="tip-box"><div class="tip-box-label">⚠️ Why it matters for the mental lexicon <span class="hu">(mentális szótár)</span></div><p>For <strong>regular</strong> words the lexicon may store only the base form, because the rules generate the rest. <strong>Suppletive</strong> forms (<span class="ling-ex">children, mice, went</span>) cannot be generated by rule and must be learned and stored individually, together with the base forms <span class="ling-ex">child, mouse, go</span>. When the rightmost element of a compound <span class="hu">(összetett szó)</span> has an irregular plural, this irregularity carries <span class="hu">(hordoz)</span> through to the whole compound.</p></div>
  `,
  oralScript: [
    { time: "0:00 – 1:15", title: "1. Introduction: Morpheme versus Morph", speech: `<p>My topic is morphs, allomorphs and suppletion. In the previous question we met irregularities <span class="hu">(szabálytalanságok)</span> like <span class="ling-ex">sheep</span> and <span class="ling-ex">men</span>. These irregularities are easier to handle once we distinguish a <strong>morpheme</strong>, which is an abstract <span class="hu">(elvont)</span> unit, from a <mark>morph</mark> <span class="hu">(morf)</span>, which is one of its <strong>concrete phonetic <span class="hu">(hangtani)</span> realizations</strong> <span class="hu">(konkrét hangalakja)</span>.</p><p>Let me give an example. The word <span class="ling-ex">cats</span> consists of two morphs, <span class="ling-ex">cat</span> and <span class="ling-ex">-s</span>. They realize a lexical morpheme meaning cat and an inflectional morpheme meaning plural. The word <span class="ling-ex">buses</span> also consists of two morphs, <span class="ling-ex">bus</span> and <span class="ling-ex">-es</span>. They realize the same inflectional morpheme, plural, but with a different phonetic shape: it is pronounced /əz/ and not /s/. So we have one abstract morpheme and two different concrete <span class="hu">(konkrét)</span> morphs.</p>` },
    { time: "1:15 – 2:45", title: "2. Allomorphs of the Plural and Past Tense", speech: `<p>Whenever several different morphs turn out to be versions of one and the same underlying <span class="hu">(mögöttes)</span> morpheme, we call them <mark>allomorphs</mark> <span class="hu">(allomorfok)</span> of that morpheme. The prefix <span class="hu">(előtag)</span> <em>allo-</em> means roughly one of a related set. The English plural morpheme has a whole family of allomorphs. Besides the familiar <strong>/s/</strong> and <strong>/əz/</strong>, the word <span class="ling-ex">sheep</span> takes a <mark>zero allomorph</mark> <span class="hu">(zéró allomorf)</span>. That means sheep plus nothing audible at all. The word <span class="ling-ex">man</span> takes an <strong>internal vowel change</strong>, from /æ/ to /ɛ/, and this gives the irregular <span class="hu">(szabálytalan)</span> plural <span class="ling-ex">men</span>.</p><p>The past tense morpheme shows a similar range. The regular <span class="hu">(szabályos)</span> pattern, as in <span class="ling-ex">walked</span> and <span class="ling-ex">helped</span>, exists next to irregular patterns, for example <span class="ling-ex">go</span> becoming <span class="ling-ex">went</span>, or <span class="ling-ex">be</span> becoming <span class="ling-ex">was</span> or <span class="ling-ex">were</span>. So the same grammatical <span class="hu">(nyelvtani)</span> meaning can be expressed in many different phonetic <span class="hu">(hangtani)</span> ways.</p>` },
    { time: "2:45 – 4:00", title: "3. Suppletion and Child Language", speech: `<p>Some cases are even more extreme. In <span class="ling-ex">child</span> and <span class="ling-ex">children</span>, <span class="ling-ex">go</span> and <span class="ling-ex">went</span>, or <span class="ling-ex">good</span> and <span class="ling-ex">better</span>, the grammatical <span class="hu">(nyelvtani)</span> relationship is not signalled by an affix at all. Instead, the language switches to what is historically a <strong>different root altogether</strong>. These forms are called <mark>suppletive forms</mark> <span class="hu">(szuppletív alakok)</span>, and the phenomenon is called suppletion.</p><p>Children who learn English show very interesting behaviour here. They typically <mark>overregularize</mark> <span class="hu">(túláltalánosítanak)</span> before they master the irregularities <span class="hu">(szabálytalanságok)</span>. This is why young children often say <span class="ling-ex">mans</span> or <span class="ling-ex">goed</span>. These errors are excellent evidence <span class="hu">(bizonyíték)</span> that the regular <span class="hu">(szabályos)</span> rules really are part of their grammar, being applied a little too widely before the exceptions are learned. This has a consequence for the lexicon <span class="hu">(mentális szótár)</span>. For regular words it may be enough to store only the base form, because the rules can generate the rest. But suppletive exceptions like <span class="ling-ex">children</span>, <span class="ling-ex">mice</span> or <span class="ling-ex">went</span> cannot be generated, so they have to be learned and stored individually, together with <span class="ling-ex">child</span>, <span class="ling-ex">mouse</span> and <span class="ling-ex">go</span>.</p>` },
    { time: "4:00 – 5:00", title: "4. Compounds and Conclusion", speech: `<p>Compounds add a further complication. The plural of <span class="ling-ex">mother-in-law</span> is normally <span class="ling-ex">mothers-in-law</span>. The plural of <span class="ling-ex">attorney general</span> is, in careful legal usage, <span class="ling-ex">attorneys general</span>, although everyday usage increasingly prefers <span class="ling-ex">attorney generals</span>. When the rightmost element of a compound <span class="hu">(összetett szó)</span> has an irregular <span class="hu">(szabálytalan)</span> plural, this irregularity usually carries <span class="hu">(hordoz)</span> through to the whole compound. That is why the plural of <span class="ling-ex">footman</span> is <span class="ling-ex">footmen</span>, and not the regular-looking but unacceptable <span class="ling-ex">footmans</span>.</p><p>To conclude, the morpheme is abstract <span class="hu">(elvont)</span>, the morph is concrete <span class="hu">(konkrét)</span>, and allomorphs are the different morphs of one morpheme, including zero allomorphs and vowel changes. Suppletion is the extreme case where a completely different root is used. Together these notions let us describe both regular <span class="hu">(szabályos)</span> patterns, like the plural <span class="ling-ex">-s</span>, and irregular patterns, like <span class="ling-ex">man</span> and <span class="ling-ex">men</span> or <span class="ling-ex">go</span> and <span class="ling-ex">went</span>, inside one coherent system. Thank you for your attention.</p>` }
  ],
  followUpQuestions: [
    { q: "What are the allomorphs of the English plural morpheme?", a: "/s/ as in cats, /əz/ as in buses, a zero allomorph as in sheep, and an internal vowel change as in man and men." },
    { q: "What is suppletion? Give examples.", a: "Suppletion means that a grammatical form is expressed by a historically different root instead of an affix: child and children, go and went, good and better, be and was." },
    { q: "Why do children say 'goed' and 'mans'?", a: "They overregularize: they apply the regular rule too widely before they learn the exceptions. It shows that the rule is really part of their grammar." }
  ],
  vocab: [
    { en: "morph", hu: "morf", note: "A morféma konkrét hangalaki megvalósulása." },
    { en: "allomorph", hu: "allomorf, alakváltozat", note: "Ugyanannak a morfémának különböző morfjai." },
    { en: "zero allomorph", hu: "zéró allomorf", note: "Nincs hallható jel: sheep (többes szám)." },
    { en: "suppletion", hu: "szuppletivizmus, tőváltás", note: "Teljesen más tő: go → went." },
    { en: "overregularization", hu: "túláltalánosítás", note: "*goed, *mans: gyerekek hibái." },
    { en: "phonetic realization", hu: "hangtani megvalósulás", note: "Hogyan ejtjük ki a morfémát." },
    { en: "internal vowel change", hu: "belső magánhangzóváltás", note: "man → men." },
    { en: "lexicon", hu: "mentális szótár", note: "Itt tároljuk a szabálytalan alakokat." },
    { en: "compound", hu: "összetett szó", note: "mother-in-law, footman." }
  ]
});

window.EXAM_QUESTIONS.push({
  id: "t2-q3",
  topicId: "topic-2",
  topicBadge: "Topic 2",
  topicTitle: "Topic 2: Morphology",
  topicHuTitle: "2. Témakör: Morfológia (Alaktan)",
  qNum: "2.3",
  title: "3. Segmentability of Words into Morphemes",
  huTitle: "A szavak morfémákra bonthatósága (agglutináló, izoláló és flektáló nyelvek)",
  source: "Lecture 2.pdf • Section 7",
  summary: "A nyelvek morfológiai tipológiája: agglutináló (magyar: pénz-telen-ség-em-től), izoláló (klasszikus kínai, go/coffee/elephant) és flektáló/fúziós (latin; angol took, mice). A valódi nyelvek keverékek, az angol az izoláló véghez hajlik.",
  keyPoints: [
    "Agglutinating: beads on a string (Hungarian)",
    "Isolating: monomorphemic words (Classical Chinese)",
    "Fusional / inflecting: fused morphemes (Latin, took, mice)",
    "No language is purely one type",
    "English leans towards isolating"
  ],
  notesHtml: `
    <p>Not every language packages its morphemes in the same way. Comparing languages on how easily words can be <mark>segmented</mark> <span class="hu">(szegmentálható, részekre vágható)</span> into morphemes gives a useful <strong>typology</strong> <span class="hu">(tipológia, nyelvtípusok)</span>.</p>
    <div class="table-wrap"><table class="study-table"><thead><tr><th>Type</th><th>How words are built</th><th>Examples from the lecture</th></tr></thead><tbody>
      <tr><td><strong>Agglutinating</strong> <span class="hu">(agglutináló, ragozó)</span></td><td>Words are strings of clearly separable <span class="hu">(elválasztható)</span> morphemes, joined like <strong>beads on a string</strong> <span class="hu">(gyöngyök a zsinóron)</span>. Each piece has its own identifiable <span class="hu">(azonosítható)</span> meaning.</td><td>Hungarian <span class="ling-ex">pénz-telen-ség-em-től</span> = 'money-less-ness-my-from'. English <span class="ling-ex">un-friend-li-ness</span>, <span class="ling-ex">girl-s</span>.</td></tr>
      <tr><td><strong>Isolating</strong> <span class="hu">(izoláló)</span></td><td>Most words are <mark>monomorphemic</mark> <span class="hu">(egymorfémás)</span>: morpheme and word coincide <span class="hu">(egybeesik)</span> exactly.</td><td>Classical Chinese. English <span class="ling-ex">go, coffee, elephant</span>.</td></tr>
      <tr><td><strong>Fusional / inflecting</strong> <span class="hu">(flektáló, fúziós)</span></td><td>Morphemes are fused <span class="hu">(összeolvadt)</span> so tightly that they cannot be cleanly separated.</td><td>Latin. English <span class="ling-ex">took</span> (take + past), <span class="ling-ex">mice</span> (mouse + plural).</td></tr></tbody></table></div>
    <div class="ex-box"><div class="ex-box-label">💡 Why took and mice are fusional</div>
      <p><span class="ling-ex">took</span> packages <code>take</code> and <code>PAST</code> together, and <span class="ling-ex">mice</span> packages <code>mouse</code> and <code>PLURAL</code> together. There is no segment which means <strong>only</strong> 'past tense' or <strong>only</strong> 'plural'.</p></div>
    <div class="tip-box"><div class="tip-box-label">⚠️ Exam Tip</div><p>No real language belongs purely to one type: the labels describe <strong>overall tendencies</strong>. English mixes all three patterns but <strong>leans statistically towards the isolating end</strong>, because a large proportion of its words are monomorphemic. Hungarian leans strongly towards the <strong>agglutinating</strong> end.</p></div>
  `,
  oralScript: [
    { time: "0:00 – 1:15", title: "1. Introduction: Morphological Typology", speech: `<p>My topic is the segmentability of words into morphemes. Until now we have talked about morphemes mostly in English. But <strong>not every language packages its morphemes in the same way</strong>. If we compare languages on this point, we get a useful classification <span class="hu">(osztályozás)</span> which is called <mark>morphological typology</mark> <span class="hu">(morfológiai tipológia, nyelvtípusok)</span>.</p><p>The question behind the typology <span class="hu">(nyelvtipológia)</span> is simple: how easily can we cut a word into separate morphemes? In some languages most words can be cut into clean pieces. In others, most words consist of just one morpheme. And in some languages the morphemes are fused <span class="hu">(összeolvadt)</span> together so tightly that we cannot separate them at all. This gives us three types: agglutinating, isolating, and fusional languages. Let me describe them one by one.</p>` },
    { time: "1:15 – 2:45", title: "2. Agglutinating Languages", speech: `<p>Some words are easy to cut cleanly into separate morphemes, as in <span class="ling-ex">un-friend-li-ness</span> or <span class="ling-ex">girl-s</span>. Languages in which <strong>most words work this way</strong> are called <mark>agglutinating languages</mark> <span class="hu">(agglutináló nyelvek)</span>. Their words are built from strings of separable <span class="hu">(elválasztható)</span> morphemes which are joined more or less like <strong>beads on a string</strong>.</p><p>Hungarian is a classic example, and since our native language is Hungarian, this is easy to understand. A word such as <span class="ling-ex">pénz-telen-ség-em-től</span> can be segmented <span class="hu">(részekre bontva)</span> into money, less, ness, my, from. Each piece contributes its own identifiable <span class="hu">(azonosítható)</span> slice of meaning, and the boundaries between the pieces are clear. Other agglutinating languages are Turkish and Finnish. The important point is that one morpheme usually expresses one meaning, and it is easy to find where one morpheme ends and the next begins. If a Hungarian speaker adds one more suffix, the word simply becomes longer, but the earlier pieces do not change. This regularity is the great advantage of agglutination <span class="hu">(az agglutináció nagy előnye)</span>.</p>` },
    { time: "2:45 – 4:00", title: "3. Isolating and Fusional Languages", speech: `<p>At the other extreme, many words are <mark>monomorphemic</mark> <span class="hu">(egymorfémás)</span>. They consist of just one morpheme, so the morpheme and the word coincide <span class="hu">(egybeesik)</span> exactly. Examples are <span class="ling-ex">go</span>, <span class="ling-ex">coffee</span> and <span class="ling-ex">elephant</span>. Languages in which most words are of this simple type are called <mark>isolating languages</mark> <span class="hu">(izoláló nyelvek)</span>. Classical Chinese is often cited as a representative case.</p><p>Finally, some words contain morphemes which have <strong>fused together</strong> so tightly that they can no longer be cleanly separated. English <span class="ling-ex">took</span> and <span class="ling-ex">mice</span> illustrate this. The word <span class="ling-ex">took</span> packages <span class="ling-ex">take</span> and past tense together, and <span class="ling-ex">mice</span> packages <span class="ling-ex">mouse</span> and plural together. We cannot point to any segment which means only past tense or only plural. Languages where this fusion is typical are called <mark>fusional</mark> or <mark>inflecting languages</mark> <span class="hu">(flektáló, fúziós nyelvek)</span>, and Latin is a classic example.</p>` },
    { time: "4:00 – 5:00", title: "4. Tendencies and Conclusion", speech: `<p>It is very important to say that no real language belongs purely to one of these three types. The labels describe <strong>overall tendencies</strong> <span class="hu">(általános tendenciák)</span> and not absolute categories. English is a good example, because it mixes all three patterns. It has agglutinating words like <span class="ling-ex">unfriendliness</span>, fusional forms like <span class="ling-ex">took</span> and <span class="ling-ex">mice</span>, and many monomorphemic words like <span class="ling-ex">go</span> and <span class="ling-ex">coffee</span>. Statistically, English leans towards the isolating end, since a large proportion of its words are monomorphemic. Hungarian, in contrast, leans strongly towards the agglutinating end. This is why a linguist never says that a language is simply agglutinating, but that it is mostly or typically agglutinating. The question is always about proportions <span class="hu">(arányok)</span>: how many of the words follow each pattern.</p><p>To conclude, the typology <span class="hu">(nyelvtipológia)</span> of agglutinating, isolating and fusional languages shows that the same basic units, the morphemes, can be organized in very different ways in the languages of the world. It also helps us understand why Hungarian speakers sometimes find English morphology surprisingly simple. Thank you.</p>` }
  ],
  followUpQuestions: [
    { q: "Why is Hungarian called an agglutinating language?", a: "Because its words are built from strings of clearly separable morphemes, each with its own meaning, like pénz-telen-ség-em-től = money-less-ness-my-from." },
    { q: "Why are took and mice examples of fusion?", a: "Because took contains take and past tense fused together, and mice contains mouse and plural. We cannot find a separate segment for past tense or plural." },
    { q: "Which type is English?", a: "English mixes all three types, but it leans statistically towards the isolating end because many of its words are monomorphemic, like go, coffee and elephant." }
  ],
  vocab: [
    { en: "segmentability", hu: "szegmentálhatóság", note: "Mennyire bontható a szó morfémákra." },
    { en: "typology", hu: "tipológia", note: "Nyelvek csoportosítása szerkezeti jegyek szerint." },
    { en: "agglutinating", hu: "agglutináló (ragozó)", note: "Tisztán elkülönülő toldalékok: magyar, török, finn." },
    { en: "isolating", hu: "izoláló", note: "Szinte minden szó egy morféma: klasszikus kínai." },
    { en: "fusional / inflecting", hu: "flektáló, fúziós", note: "Összeolvadt morfémák: latin, took, mice." },
    { en: "monomorphemic", hu: "egymorfémás", note: "go, coffee, elephant." },
    { en: "tendency", hu: "tendencia", note: "Nincs tiszta nyelvtípus, csak hajlam." },
    { en: "beads on a string", hu: "gyöngyök a zsinóron", note: "Az agglutináló szavak képes leírása." }
  ]
});

window.EXAM_QUESTIONS.push({
  id: "t2-q4",
  topicId: "topic-2",
  topicBadge: "Topic 2",
  topicTitle: "Topic 2: Morphology",
  topicHuTitle: "2. Témakör: Morfológia (Alaktan)",
  qNum: "2.4",
  title: "4. Grammatical Forms in English",
  huTitle: "Nyelvtani alakok az angolban (szintetikus és analitikus szerkezetek)",
  source: "Lecture 2.pdf • Section 8",
  summary: "Az angol nyelvtani alakok kétféleképpen épülnek fel: szintetikusan (egy szón belül: belső flexió, külső flexió, szuppletivitás) és analitikusan (segédige + tartalmas szó). Az angol az analitikus nyelvek tankönyvi példája.",
  keyPoints: [
    "Synthetic forms: built within the word",
    "Three mechanisms: inner inflection, outer inflection, suppletivity",
    "Analytical forms: auxiliary + content word",
    "Classical analytical forms: perfect, continuous, passive, do-forms, future",
    "have, be, do are purely grammatical markers"
  ],
  notesHtml: `
    <div class="def-box"><div class="def-box-label">📘 Key Definitions</div>
      <p><strong>Synthetic forms <span class="hu">(szintetikus alakok)</span>:</strong> built entirely <em>within the word itself</em>, through its morphemic composition.<br/>
      <strong>Analytical forms <span class="hu">(analitikus alakok)</span>:</strong> built by combining <em>at least two separate words</em>: typically a grammatical <span class="hu">(nyelvtani)</span> <strong>auxiliary</strong> <span class="hu">(segédige)</span> plus a <strong>content word</strong> carrying the concrete <span class="hu">(konkrét)</span> lexical meaning.</p></div>
    <h4>A) Three mechanisms of synthetic forms</h4>
    <div class="table-wrap"><table class="study-table"><thead><tr><th>Mechanism</th><th>How it works</th><th>Examples</th></tr></thead><tbody>
      <tr><td><strong>1. Inner inflection</strong> <span class="hu">(belső flexió)</span><br/>'grammatical infixation'</td><td>A vowel changes inside the word. <strong>Not productive <span class="hu">(termékeny)</span></strong> in Modern English (not extended to new verbs), but survives in old frequent forms.</td><td>Verbs: <span class="ling-ex">begin–began–begun, drive–drove–driven, give–gave–given</span>. Nouns: <span class="ling-ex">man–men, woman–women, goose–geese, foot–feet, mouse–mice, tooth–teeth</span>.</td></tr>
      <tr><td><strong>2. Outer inflection</strong> <span class="hu">(külső flexió)</span></td><td>Suffixation at the edge of the word. English lost grammatical prefixation after the Old English period.</td><td>Noun number and case; verb person, tense, participle and gerund forms; comparative and superlative of adjectives and adverbs.</td></tr>
      <tr><td><strong>3. Suppletivity</strong> <span class="hu">(szuppletivitás)</span></td><td>Switching to an entirely different root.</td><td><span class="ling-ex">be–am–is–are–was–were</span>, <span class="ling-ex">go–went</span>; <span class="ling-ex">good–better, bad–worse, much–more, little–less</span>; pronouns <span class="ling-ex">I–me, we–us, she–her</span>.</td></tr></tbody></table></div>
    <h4>B) Classical analytical forms of English</h4>
    <ul>
      <li><strong>Perfect:</strong> <span class="ling-ex">have / had gone</span></li>
      <li><strong>Continuous:</strong> <span class="ling-ex">is / was going</span></li>
      <li><strong>Perfect continuous:</strong> <span class="ling-ex">have / had been going</span></li>
      <li><strong>Passive voice:</strong> <span class="ling-ex">is / was built</span></li>
      <li><strong>Interrogative and negative with <em>do</em>:</strong> <span class="ling-ex">Do you go? You don't go.</span></li>
      <li><strong>Future with shall / will:</strong> <span class="ling-ex">I will go</span></li>
    </ul>
    <div class="tip-box"><div class="tip-box-label">⚠️ Exam Tip: why they are truly analytical</div><p>The auxiliaries <span class="ling-ex">have, be, do</span> have drifted so far from their original meanings of <strong>possession, existence and action</strong> that they now work as <strong>purely grammatical markers</strong>, not as independent <span class="hu">(önálló)</span> content words. English is therefore a textbook example of an <strong>analytical language</strong>.</p></div>
  `,
  oralScript: [
    { time: "0:00 – 1:15", title: "1. Introduction: Synthetic and Analytical Forms", speech: `<p>My last topic in morphology is grammatical <span class="hu">(nyelvtani)</span> word-forming in English. English grammatical forms can be classified according to <strong>how they are built</strong>. There are two big groups: <mark>synthetic forms</mark> <span class="hu">(szintetikus alakok)</span> and <mark>analytical forms</mark> <span class="hu">(analitikus alakok)</span>.</p><p>Synthetic forms are built <strong>entirely within the word itself</strong>, through its morphemic composition. The grammar is inside one word. Analytical forms, on the other hand, are built by combining <strong>at least two separate words</strong>. Typically this means a grammatical <mark>auxiliary</mark> <span class="hu">(segédige)</span> plus a content word which carries <span class="hu">(hordoz)</span> the concrete <span class="hu">(konkrét)</span> lexical meaning. In my answer I will describe the three mechanisms of synthetic forms, and then the classical analytical forms.</p>` },
    { time: "1:15 – 2:45", title: "2. Inner and Outer Inflection", speech: `<p>Synthetic forms in English rely on three mechanisms: inner inflection, outer inflection and suppletivity. Let me start with <mark>inner inflection</mark> <span class="hu">(belső flexió)</span>, which is sometimes called grammatical <span class="hu">(nyelvtani)</span> infixation. It works by <strong>changing a vowel inside the word</strong>. This is not a productive <span class="hu">(termékeny)</span> process in Modern English, which means that we do not extend it to new verbs. But it survives in a set of old, frequently used forms. We see it in many irregular <span class="hu">(szabálytalan)</span> verbs, such as <span class="ling-ex">begin, began, begun</span>, <span class="ling-ex">drive, drove, driven</span> and <span class="ling-ex">give, gave, given</span>. We also see it in a handful of nouns: <span class="ling-ex">man, men</span>, <span class="ling-ex">woman, women</span>, <span class="ling-ex">goose, geese</span>, <span class="ling-ex">foot, feet</span>, <span class="ling-ex">mouse, mice</span> and <span class="ling-ex">tooth, teeth</span>.</p><p><mark>Outer inflection</mark> <span class="hu">(külső flexió)</span>, by contrast, works through <strong>suffixation at the edge of the word</strong>. English lost the option of grammatical prefixation after the Old English period. Outer inflection is responsible for the number and case forms of nouns, the person, tense, participle and gerund forms of verbs, and the comparative and superlative forms of adjectives and adverbs.</p>` },
    { time: "2:45 – 4:00", title: "3. Suppletivity and Analytical Forms", speech: `<p>The third mechanism is <mark>suppletivity</mark> <span class="hu">(szuppletivitás)</span>. It means switching to an <strong>entirely different root</strong>. It appears in the forms of the verb <span class="ling-ex">be</span>, which are <span class="ling-ex">be, am, is, are, was, were</span>, and in the verb <span class="ling-ex">go</span>, with <span class="ling-ex">went</span>. It also appears in irregular <span class="hu">(szabálytalan)</span> comparison, like <span class="ling-ex">good, better</span>, <span class="ling-ex">bad, worse</span>, <span class="ling-ex">much, more</span> and <span class="ling-ex">little, less</span>, and in some personal pronouns, such as <span class="ling-ex">I, me</span>, <span class="ling-ex">we, us</span> and <span class="ling-ex">she, her</span>.</p><p>Now let us turn to analytical forms. They are so common in Modern English that the language is often called a textbook example of an <mark>analytical language</mark>. The classical analytical forms are the <strong>perfect</strong>, <span class="ling-ex">have gone</span> or <span class="ling-ex">had gone</span>; the <strong>continuous</strong>, <span class="ling-ex">is going</span> or <span class="ling-ex">was going</span>; the <strong>perfect continuous</strong>, <span class="ling-ex">have been going</span>; the <strong>passive voice</strong>, <span class="ling-ex">is built</span> or <span class="ling-ex">was built</span>; the question and negative forms with <span class="ling-ex">do</span>, <span class="ling-ex">Do you go?</span> and <span class="ling-ex">You don't go</span>; and the future with <span class="ling-ex">shall</span> or <span class="ling-ex">will</span>, as in <span class="ling-ex">I will go</span>.</p>` },
    { time: "4:00 – 5:00", title: "4. Why They Are Analytical, and Conclusion", speech: `<p>Why are these constructions the clearest and most reliable analytical forms? The reason is that the auxiliary verbs <span class="ling-ex">have</span>, <span class="ling-ex">be</span> and <span class="ling-ex">do</span> have drifted so far from their original meanings of <strong>possession, existence and action</strong> that they now function as <strong>purely grammatical <span class="hu">(nyelvtani)</span> markers</strong>. They are no longer independent <span class="hu">(önálló)</span> content words. In <span class="ling-ex">I have gone</span>, the word <span class="ling-ex">have</span> does not mean possession. It only helps to build the perfect. The real lexical meaning comes from the second word, <span class="ling-ex">gone</span>.</p><p>To sum up, grammatical forms in English can be built synthetically, through inner inflection, outer inflection or suppletivity, or analytically, through combinations of an auxiliary and a content word. English relies heavily on analytical constructions, and this is one of its most distinctive typological features. Combined with the previous question, this shows that English has moved from a more fusional system to a more analytical one. Thank you for your attention.</p>` }
  ],
  followUpQuestions: [
    { q: "What is the difference between inner and outer inflection?", a: "Inner inflection changes a vowel inside the word, for example begin, began, begun or foot, feet. Outer inflection adds a suffix at the end of the word, for example -s, -ed, -er, -est." },
    { q: "Is inner inflection productive in Modern English?", a: "No. We do not extend it to new verbs. It only survives in some old, frequently used irregular verbs and a few nouns like man, goose, foot, mouse and tooth." },
    { q: "Why are have, be and do treated as grammatical markers in analytical forms?", a: "Because they have lost their original meanings of possession, existence and action, so they do not work as content words any more. They only help to build forms like the perfect, the continuous, the passive and do-questions." }
  ],
  vocab: [
    { en: "synthetic form", hu: "szintetikus alak", note: "Egy szón belül kifejezett nyelvtani jelentés." },
    { en: "analytical form", hu: "analitikus alak", note: "Segédige + tartalmas szó: have gone, is built." },
    { en: "inner inflection", hu: "belső flexió", note: "Magánhangzóváltás: foot → feet." },
    { en: "outer inflection", hu: "külső flexió", note: "Végződés hozzáadása: -s, -ed, -est." },
    { en: "suppletivity", hu: "szuppletivitás", note: "Más tő használata: go → went, I → me." },
    { en: "auxiliary verb", hu: "segédige", note: "have, be, do, will." },
    { en: "productive", hu: "produktív, élő szabály", note: "Új szavakra is alkalmazható (a belső flexió nem az)." },
    { en: "prefixation", hu: "előtagolás", note: "Az angol az óangol kor után elvesztette a nyelvtani előtagokat." },
    { en: "perfect / continuous", hu: "befejezett / folyamatos (aspektus)", note: "have gone / is going." }
  ]
});
