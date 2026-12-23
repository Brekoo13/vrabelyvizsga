window.EXAM_QUESTIONS = window.EXAM_QUESTIONS || [];
window.EXAM_QUESTIONS.push(
  /* ==========================================================================
     QUESTION 1.1 — LINGUISTIC KNOWLEDGE
     ========================================================================== */
  {
    id: "t1-q1",
    topicId: "topic-1",
    topicBadge: "Topic 1",
    topicTitle: "Topic 1: The Study of Language and Grammar",
    topicHuTitle: "1. Témakör: A nyelv és a nyelvtan tanulmányozása",
    qNum: "1.1",
    title: "1. Linguistic Knowledge",
    huTitle: "Nyelvi tudás — Mit tudunk, amikor ismerünk egy nyelvet?",
    source: "Lecture 1.pdf • Section 1 (pp. 1–2)",
    summary: "A felelet bemutatja, mit jelent valójában ismerni egy nyelvet: a hangrendszer (és jelnyelvi struktúra) ismeretét, a hang és jelentés önkényes (arbitrary) kapcsolatát a hangutánzó szavak kivételével, a Noam Chomsky által leírt nyelvi kreativitást (véges szabályokból végtelen mondat), valamint a nyelvi kompetencia (competence) és performancia (performance) közötti alapvető különbséget.",
    keyPoints: [
      "Deceptive ease of acquisition: fluent speakers by age five storing an intricate, unconscious mental system",
      "Layer 1 — Sound knowledge & modality independence: recognizing possible sound sequences (and signed languages of Deaf communities)",
      "Layer 2 — Arbitrary pairing of sound and meaning: convention over nature (house / dom / casa) and why even onomatopoeia varies",
      "Layer 3 — Creativity & combinatorial rules: Chomsky's creative aspect of language use (finite rules → infinite sentences) & grammaticality judgements",
      "Chomsky's fundamental dichotomy: underlying unconscious Competence vs. real-time Performance (slips, hesitations)"
    ],
    notesHtml: `
      <p>Almost everyone knows at least one language, and most children become <mark>fluent speakers</mark> <span class="hu">(folyékony beszélők)</span> by the age of five — long before they can tie their shoelaces or do simple arithmetic. However, this apparent <span class="hu">(látszólagos)</span> ease is <strong>deceptive</strong> <span class="hu">(megtévesztő)</span>: behind even the simplest everyday conversation lies an <mark>intricate system of unconscious knowledge</mark> <span class="hu">(bonyolult, nem tudatos tudásrendszer)</span> stored in the speaker's mind.</p>

      <div class="def-box">
        <div class="def-box-label">📘 Key Definition — Linguistic Knowledge</div>
        <p>Asking what it means to <strong>know a language</strong> means asking what mental system a fluent speaker has stored in their mind that enables <span class="hu">(lehetővé teszi)</span> them to produce and understand speech utterances <span class="hu">(megnyilatkozásokat)</span> they have never encountered <span class="hu">(hallottak/tapasztaltak)</span> before.</p>
      </div>

      <h4>1. The Three Core Layers of Linguistic Knowledge</h4>
      <ul>
        <li><strong>Layer 1 — Knowledge of the Sound System (Phonological Knowledge):</strong> Knowing a language means knowing which speech sounds belong to that language and which do not, and being able to distinguish <span class="hu">(megkülönböztetni)</span> a <mark>well-formed sequence of sounds</mark> <span class="hu">(jól formált hangsort)</span> (a possible word) from an impossible sequence. Crucially, this structural knowledge is not restricted to spoken language: <strong>signed languages</strong> <span class="hu">(jelnyelvek)</span> used by Deaf communities <span class="hu">(siket közösségek)</span> exhibit <span class="hu">(mutatnak)</span> the exact same kind of linguistic organization, differing only in the <mark>physical channel</mark> <span class="hu">(fizikai csatorna)</span> of production.</li>
        <li><strong>Layer 2 — Knowledge of Word Meanings &amp; Arbitrariness:</strong> Sound patterns alone would be useless unless linked to meaning. Speakers know that specific sequences of sound stand for <span class="hu">(jelölnek)</span> specific concepts <span class="hu">(fogalmakat)</span>. For the vast majority of words, this pairing of sound and meaning is <mark>arbitrary</mark> <span class="hu">(önkényes / motiválatlan)</span> — based purely on social <strong>convention</strong> <span class="hu">(megegyezés / konvenció)</span> rather than any natural or intrinsic <span class="hu">(belső, természetes)</span> connection.</li>
        <li><strong>Layer 3 — Creativity &amp; Combinatorial Rules:</strong> No dictionary or phrasebook could ever list every sentence of a language because the number of possible sentences is <strong>infinite</strong> <span class="hu">(végtelen)</span> (we can always lengthen a sentence by adding another clause <span class="hu">(tagmondat)</span>). Fluent speakers routinely produce and understand brand-new sentences effortlessly. <strong>Noam Chomsky</strong> termed <span class="hu">(nevezte el)</span> this <mark>the creative aspect of language use</mark> <span class="hu">(a nyelvhasználat kreatív aspektusa)</span>: using a <code>finite set of rules → infinite output</code>. Speakers also make instant, unconscious <strong>grammaticality judgements</strong> <span class="hu">(nyelvhelyességi/grammatikalitási ítéletek)</span>, sensing immediately when a string of words violates combinatorial rules <span class="hu">(kombinációs szabályok)</span> even if they cannot consciously explain why.</li>
      </ul>

      <div class="ex-box">
        <div class="ex-box-label">💡 Professor's Examples — Arbitrariness &amp; Onomatopoeia</div>
        <ul>
          <li><strong>Arbitrary word labels across languages:</strong> Nothing in the sounds of English <span class="ling-ex">house</span> makes it a more natural label for a dwelling <span class="hu">(lakóhely/ház)</span> than Russian <span class="ling-ex">dom</span> or Spanish <span class="ling-ex">casa</span>; each speech community simply settled on its own convention.</li>
          <li><strong>Onomatopoeic words <span class="hu">(hangutánzó szavak)</span>:</strong> Words like English <span class="ling-ex">buzz</span> or <span class="ling-ex">murmur</span> appear to be exceptions because their pronunciation imitates <span class="hu">(utánozza)</span> the sound they refer to. Yet even onomatopoeia varies from language to language:
            <ul>
              <li>A rooster's crow <span class="hu">(kakaskukorékolás)</span> is <span class="ling-ex">cock-a-doodle-doo</span> in English, but <span class="ling-ex">kukkokiekuu</span> in Finnish.</li>
              <li>In Turkish, a turkey supposedly says <span class="ling-ex">glu-glu</span>.</li>
            </ul>
            This cross-linguistic variation proves that even imitative words are shaped by linguistic convention rather than pure nature!
          </li>
        </ul>
      </div>

      <h4>2. Linguistic Competence vs. Linguistic Performance</h4>
      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Linguistic Competence <span class="hu">(Kompetencia)</span></th>
              <th>Linguistic Performance <span class="hu">(Performancia)</span></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Definition</strong></td>
              <td>The speaker's <mark>underlying mental knowledge</mark> <span class="hu">(mögöttes mentális tudás)</span> of sounds, meanings, and rules that makes producing and understanding sentences possible.</td>
              <td>The <mark>actual use</mark> <span class="hu">(tényleges használat)</span> of that linguistic knowledge in real-life communicative situations.</td>
            </tr>
            <tr>
              <td><strong>Stability &amp; Purity</strong></td>
              <td>Intact and systematic; someone who chose never to speak again would lose <strong>none</strong> of their competence.</td>
              <td>Subject to memory limits and distractions: includes <strong>hesitations</strong> <span class="hu">(habozások)</span>, <strong>slips of the tongue</strong> <span class="hu">(nyelvbotlások)</span>, and <strong>false starts</strong> <span class="hu">(újrakezdések)</span>.</td>
            </tr>
            <tr>
              <td><strong>Consciousness</strong></td>
              <td>Mostly <strong>unconscious</strong> <span class="hu">(nem tudatos)</span> — absorbed automatically in early childhood (unlike adult language learning, which requires conscious, effortful study).</td>
              <td>Observable physical behavior (spoken, signed, or written production and real-time comprehension).</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="tip-box">
        <div class="tip-box-label">⚠️ Exam Tip / Key Distinction</div>
        <p>Don't confuse <strong>creativity</strong> in linguistics with literary talent! When Chomsky speaks of the <em>creative aspect of language use</em>, he does <strong>not</strong> mean being a poet or novelist — he means the everyday cognitive ability of every ordinary speaker to generate and comprehend novel <span class="hu">(újszerű, még sosem hallott)</span> combinations of words from a finite mental rule system.</p>
      </div>
    `,
    oralScript: [
      {
        time: "0:00 – 1:15",
        title: "1. Introduction & Sound Knowledge",
        speech: `
          <p>To begin with, language is such a familiar part of everyday life that we rarely pause to reflect <span class="hu">(elgondolkodni)</span> on the immense <span class="hu">(hatalmas)</span> system of knowledge behind it. Almost every child becomes a fluent speaker by the age of five, long before learning how to tie their shoelaces <span class="hu">(cipőfűzőt megkötni)</span> or do simple arithmetic <span class="hu">(számtan)</span>. However, this apparent <span class="hu">(látszólagos)</span> ease is deceptive <span class="hu">(megtévesztő)</span>. Asking what we know when we know a language really means asking what intricate <span class="hu">(bonyolult)</span> mental system fluent speakers store in their minds that allows them to produce and understand utterances <span class="hu">(megnyilatkozásokat)</span> they have never encountered <span class="hu">(hallottak)</span> before.</p>
          <p>The first layer of linguistic knowledge concerns the sound system. A speaker knows which sounds belong to their language and which do not, and can tell a well-formed <span class="hu">(jól formált)</span> sequence of sounds from an impossible word. Importantly, this structure is not limited to speech: signed languages <span class="hu">(jelnyelvek)</span> used by Deaf communities <span class="hu">(siket közösségek)</span> display the exact same structural organization, differing only in the physical channel <span class="hu">(fizikai csatorna)</span> of communication.</p>
        `
      },
      {
        time: "1:15 – 2:45",
        title: "2. Arbitrariness of Sound & Meaning (with Examples)",
        speech: `
          <p>Of course, knowing sound patterns would be useless if sounds were not connected to meanings. This brings us to the second layer of linguistic knowledge: knowing that particular sequences of sounds represent particular concepts <span class="hu">(fogalmakat)</span>. Crucially, for the vast majority of words in human languages, this pairing <span class="hu">(párosítás)</span> of sound and meaning is completely arbitrary <span class="hu">(önkényes)</span> — meaning it is based on social convention <span class="hu">(társadalmi megegyezés)</span> rather than any natural connection.</p>
          <p>For example, there is nothing in the acoustic properties of the English word <span class="ling-ex">house</span> that makes it a better or more natural label for a dwelling <span class="hu">(lakóhely)</span> than the Russian word <span class="ling-ex">dom</span> or the Spanish word <span class="ling-ex">casa</span>. At first glance, onomatopoeic words <span class="hu">(hangutánzó szavak)</span> like <span class="ling-ex">buzz</span> or <span class="ling-ex">murmur</span> look like an exception because their pronunciation imitates <span class="hu">(utánozza)</span> reality. Yet even these differ across languages: English speakers hear a rooster crow <span class="hu">(kakaskukorékolás)</span> as <span class="ling-ex">cock-a-doodle-doo</span>, Finnish speakers hear <span class="ling-ex">kukkokiekuu</span>, and in Turkish a turkey supposedly says <span class="ling-ex">glu-glu</span>. If the connection were natural rather than conventional, all languages would agree far more closely.</p>
        `
      },
      {
        time: "2:45 – 4:00",
        title: "3. Linguistic Creativity & Combinatorial Rules",
        speech: `
          <p>The third, and perhaps most remarkable <span class="hu">(figyelemre méltó)</span>, layer of linguistic knowledge is its creativity. No dictionary or phrasebook could ever list every sentence of a language, because the number of possible sentences is infinite <span class="hu">(végtelen)</span> — we can always extend any sentence by adding another clause <span class="hu">(tagmondat)</span>. Despite this, fluent speakers effortlessly produce and understand completely novel <span class="hu">(új)</span> sentences every single day.</p>
          <p>Noam Chomsky, one of the most influential linguists of the twentieth century, called this the creative aspect of language use <span class="hu">(a nyelvhasználat kreatív aspektusa)</span>. By creativity, Chomsky does not mean that every speaker is a poet or a novelist; rather, he means that ordinary speech constantly generates brand-new combinations of words from a finite <span class="hu">(véges)</span> set of mental rules that yield infinite output. Because speakers possess these combinatorial rules <span class="hu">(kombinációs szabályok)</span>, they can make rapid, unconscious grammaticality judgements <span class="hu">(nyelvhelyességi ítéletek)</span>: a native speaker immediately senses when a string of words sounds odd or ill-formed, even without being able to explain the exact grammatical rule it violates <span class="hu">(megsért)</span>. These rules must be compact enough to fit inside the finite human brain, yet powerful enough to generate limitless sentences.</p>
        `
      },
      {
        time: "4:00 – 5:00",
        title: "4. Competence vs. Performance & Unconscious Acquisition",
        speech: `
          <p>Finally, to complete the picture of linguistic knowledge, we must distinguish between linguistic competence <span class="hu">(nyelvi kompetencia)</span> and linguistic performance <span class="hu">(nyelvi performancia)</span>. Competence refers to the underlying <span class="hu">(mögöttes)</span> mental knowledge of sounds, words, and rules that makes speaking and understanding possible. Performance, on the other hand, is the actual application of that knowledge in real-time situations, complete with hesitations <span class="hu">(habozások)</span>, slips of the tongue <span class="hu">(nyelvbotlások)</span>, and false starts <span class="hu">(újrakezdések)</span>.</p>
          <p>A striking illustration from the lecture is that if someone decided never to speak again, they would lose none of their linguistic competence — the mental system would remain intact <span class="hu">(érintetlen)</span> even when unused. Moreover, for native speakers, this rich body of knowledge is largely unconscious <span class="hu">(nem tudatos)</span>: children absorb the sound system, meanings, and syntactic rules automatically through natural exposure, whereas adults learning a foreign language typically rely on conscious, effortful <span class="hu">(erőfeszítést igénylő)</span> study. Together, sound patterns, arbitrary signs, creative rules, and underlying competence define what it truly means to know a language.</p>
        `
      }
    ],
    followUpQuestions: [
      {
        q: "Why don't onomatopoeic words disprove the arbitrariness of language?",
        a: "Although onomatopoeic words such as 'buzz' or 'murmur' try to imitate real-world sounds, they are still filtered through each language's specific phonological system and social conventions. That is why a rooster says 'cock-a-doodle-doo' in English but 'kukkokiekuu' in Finnish, and a turkey says 'glu-glu' in Turkish. If the sound-meaning link were purely natural, every human language would use identical forms for animal sounds."
      },
      {
        q: "What did Noam Chomsky mean by 'the creative aspect of language use'?",
        a: "Chomsky did not mean artistic or literary creativity like writing poetry. Instead, he meant the everyday cognitive ability of all normal speakers to construct and understand an infinite number of brand-new sentences they have never heard before, using only a finite set of rules stored in the brain. We can prove this infinity by recursively adding clauses to any existing sentence."
      },
      {
        q: "If a speaker makes a slip of the tongue while tired, does that reflect a gap in their competence?",
        a: "No, it is purely an issue of linguistic performance, not competence. Competence is the speaker's intact, unconscious mental knowledge of the language system, whereas performance is how that knowledge is executed in real situations under memory, attention, or physical constraints. Even if someone took a vow of silence and stopped speaking entirely, their underlying competence would remain unchanged."
      }
    ],
    vocab: [
      { en: "deceptive ease", hu: "megtévesztő könnyedség", note: "Az anyanyelv elsajátítása könnyűnek tűnik, de hatalmas tudásrendszer áll mögötte." },
      { en: "arbitrary", hu: "önkényes, motiválatlan", note: "A hangalak és a jelentés között nincs természetes ok-okozati kapcsolat (pl. house / dom / casa)." },
      { en: "conventional", hu: "megállapodáson alapuló, konvencionális", note: "A nyelvközösség közös megegyezése rögzíti a szóalak és jelentés kapcsolatát." },
      { en: "onomatopoeic words", hu: "hangutánzó szavak", note: "Valós hangokat utánzó szavak (buzz, murmur, cock-a-doodle-doo)." },
      { en: "creative aspect of language use", hu: "a nyelvhasználat kreatív aspektusa", note: "Chomsky fogalma: véges szabálykészletből végtelen számú új mondat létrehozása." },
      { en: "finite set of rules", hu: "véges szabálykészlet", note: "Az emberi agyban tárolható, korlátozott számú kombinációs szabály." },
      { en: "combinatorial rules", hu: "kombinációs szabályok", note: "Szabályok arra, hogyan fűzhetők össze a szavak elfogadható mondatokká." },
      { en: "linguistic competence", hu: "nyelvi kompetencia", note: "A beszélő fejében tárolt mögöttes, nem tudatos nyelvi tudásrendszer." },
      { en: "linguistic performance", hu: "nyelvi performancia", note: "A nyelvi tudás tényleges, valós idejű alkalmazása (nyelvbotlásokkal, habozásokkal)." },
      { en: "slip of the tongue", hu: "nyelvbotlás", note: "Performancia-jelenség, amely nem érinti a beszélő kompetenciáját." },
      { en: "signed languages", hu: "jelnyelvek", note: "A siket közösségek vizuális-gesztuális csatornát használó, teljes értékű természetes nyelvei." }
    ]
  },

  /* ==========================================================================
     QUESTION 1.2 — THE STUDY OF LANGUAGE. LINGUISTICS AND ITS BRANCHES
     ========================================================================== */
  {
    id: "t1-q2",
    topicId: "topic-1",
    topicBadge: "Topic 1",
    topicTitle: "Topic 1: The Study of Language and Grammar",
    topicHuTitle: "1. Témakör: A nyelv és a nyelvtan tanulmányozása",
    qNum: "1.2",
    title: "2. The Study of Language. Linguistics and Its Branches",
    huTitle: "A nyelv tanulmányozása. A nyelvészet és ágai",
    source: "Lecture 1.pdf • Section 2 (p. 2)",
    summary: "A tétel definiálja a nyelvészetet mint a nyelv tudományos vizsgálatát, bemutatja a nyelv három nagy dimenzióját (forma, jelentés, használat), majd részletesen ismerteti a belső/alapvető részterületeket (fonetika, fonológia, morfológia, szintaxis, lexikológia, szemantika, pragmatika) és a határterületi ágakat (szociolingvisztika, pszicholingvisztika, történeti és alkalmazott nyelvészet).",
    keyPoints: [
      "Definition & dual goal: scientific study of individual languages AND the universal nature of human language as such",
      "Three broad dimensions organizing linguistics: Form (structure), Meaning (representation of ideas), and Use (interaction in context)",
      "Core structural & meaning branches: Phonetics vs. Phonology, Morphology vs. Syntax, Lexicology, Semantics vs. Pragmatics",
      "Interdisciplinary & macro branches: Sociolinguistics, Psycholinguistics, Historical Linguistics, and Applied Linguistics",
      "Holistic integration: no branch operates in isolation — analyzing even one sentence requires multiple branches simultaneously"
    ],
    notesHtml: `
      <div class="def-box">
        <div class="def-box-label">📘 Key Definition — Linguistics</div>
        <p><mark>Linguistics</mark> <span class="hu">(nyelvészet)</span> is the <strong>scientific study of language</strong>. While linguists investigate individual languages in detail, their broader goal is to understand the <mark>nature of human language as such</mark> <span class="hu">(az emberi nyelv természetét általában)</span>: what it is, how it works, and why it takes the particular forms that it does.</p>
      </div>

      <h4>1. The Three Broad Aspects of Language</h4>
      <p>To study language systematically, linguistics is organized around three overarching dimensions <span class="hu">(átfogó dimenzió)</span>:</p>
      <ol>
        <li><strong>Form <span class="hu">(Forma / Szerkezet)</span>:</strong> Covers the observable and abstract structure of language — its speech sounds, its words, and the grammatical rules that combine them.</li>
        <li><strong>Meaning <span class="hu">(Jelentés)</span>:</strong> Concerns how words, phrases, and sentences represent concepts, thoughts, and ideas.</li>
        <li><strong>Use <span class="hu">(Használat)</span>:</strong> Concerns how language actually functions in real human interaction <span class="hu">(valós interakció)</span>, including social roles <span class="hu">(társadalmi szerepek)</span> and communicative context <span class="hu">(kommunikatív kontextus)</span>.</li>
      </ol>

      <h4>2. Core Branches of Linguistics (Form, Vocabulary, Meaning &amp; Context)</h4>
      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Branch</th>
              <th>Exact Scope &amp; Focus (from Lecture 1)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Form (Sounds)</strong></td>
              <td><mark>Phonetics</mark> <span class="hu">(Fonetika / Hangtan)</span></td>
              <td>Studies the <strong>physical properties of speech sounds</strong> — how they are produced by the vocal tract <span class="hu">(hangképző szervek)</span> and perceived <span class="hu">(észlelve)</span> by the ear.</td>
            </tr>
            <tr>
              <td><strong>Form (Sounds)</strong></td>
              <td><mark>Phonology</mark> <span class="hu">(Fonológia)</span></td>
              <td>Studies how speech sounds <strong>pattern and function</strong> <span class="hu">(mintázódnak és működnek)</span> systematically within a particular language.</td>
            </tr>
            <tr>
              <td><strong>Form (Words)</strong></td>
              <td><mark>Morphology</mark> <span class="hu">(Morfológia / Alaktan)</span></td>
              <td>Examines the internal structure of words — how words are built up out of <strong>smaller meaningful pieces</strong> <span class="hu">(kisebb jelentéses egységekből, morfémákból)</span>.</td>
            </tr>
            <tr>
              <td><strong>Form (Sentences)</strong></td>
              <td><mark>Syntax</mark> <span class="hu">(Szintaxis / Mondattan)</span></td>
              <td>Examines how words combine into larger structural units: <strong>phrases</strong> <span class="hu">(szószerkezetek)</span> and <strong>sentences</strong> <span class="hu">(mondatok)</span>.</td>
            </tr>
            <tr>
              <td><strong>Vocabulary</strong></td>
              <td><mark>Lexicology</mark> <span class="hu">(Lexikológia / Szókincstan)</span></td>
              <td>Studies the <strong>vocabulary</strong> <span class="hu">(szókincs)</span> of a language as an organized whole.</td>
            </tr>
            <tr>
              <td><strong>Meaning</strong></td>
              <td><mark>Semantics</mark> <span class="hu">(Szemantika / Jelentéstan)</span></td>
              <td>Studies literal, conventional <strong>meaning at the level of words and sentences</strong>.</td>
            </tr>
            <tr>
              <td><strong>Use</strong></td>
              <td><mark>Pragmatics</mark> <span class="hu">(Pragmatika)</span></td>
              <td>Studies <strong>meaning in context</strong> — how speakers use language to achieve specific communicative goals in specific situations.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>3. Broader &amp; Interdisciplinary Branches ("Beyond the Core")</h4>
      <ul>
        <li><strong>Sociolinguistics <span class="hu">(Szociolingvisztika)</span>:</strong> Investigates language in its <mark>social setting</mark> <span class="hu">(társadalmi közeg)</span>, including social and regional variation <span class="hu">(változatosság)</span> and ongoing language change.</li>
        <li><strong>Psycholinguistics <span class="hu">(Pszicholingvisztika)</span>:</strong> Investigates how language is <mark>processed, acquired, and represented in the human mind</mark> <span class="hu">(feldolgozva és reprezentálva az elmében)</span>.</li>
        <li><strong>Historical Linguistics <span class="hu">(Történeti nyelvészet)</span>:</strong> Traces how languages <mark>evolve over time</mark> <span class="hu">(fejlődnek az idő során)</span> and how related languages are genetically connected to one another.</li>
        <li><strong>Applied Linguistics <span class="hu">(Alkalmazott nyelvészet)</span>:</strong> Puts theoretical linguistic insights to <mark>practical use</mark> <span class="hu">(gyakorlati hasznosítás)</span> — for example, in foreign language teaching <span class="hu">(nyelvoktatás)</span>, translation <span class="hu">(fordítás)</span>, or lexicography.</li>
      </ul>

      <div class="ex-box">
        <div class="ex-box-label">💡 Concrete Synthesis — Why No Branch Works in Isolation</div>
        <ul>
          <li>As the professor emphasizes, <strong>none of these branches works in isolation</strong> <span class="hu">(elszigetelten)</span>: giving a complete linguistic description of even a single utterance (such as <span class="ling-ex">"Could you close the window?"</span>) simultaneously draws on <strong>phonetics &amp; phonology</strong> (sound articulation &amp; intonation), <strong>morphology &amp; syntax</strong> (modal verb + interrogative word order), <strong>lexicology &amp; semantics</strong> (literal question about ability), and <strong>pragmatics &amp; sociolinguistics</strong> (a polite indirect request in a social context).</li>
        </ul>
      </div>

      <div class="tip-box">
        <div class="tip-box-label">⚠️ Exam Tip / Classic Contrast Pairs</div>
        <p>Examiners love asking you to contrast two neighboring branches in one sentence! Memorize these three sharp contrasts: <strong>(1) Phonetics vs. Phonology</strong> = physical production/perception of sounds vs. abstract functional sound system in a given language; <strong>(2) Morphology vs. Syntax</strong> = internal structure of words vs. combination of words into phrases/sentences; <strong>(3) Semantics vs. Pragmatics</strong> = context-free word/sentence meaning vs. speaker meaning in situational context.</p>
      </div>
    `,
    oralScript: [
      {
        time: "0:00 – 1:15",
        title: "1. Definition of Linguistics & Three Broad Dimensions",
        speech: `
          <p>Linguistics is defined as the scientific study of language <span class="hu">(a nyelv tudományos vizsgálata)</span>. Of course, linguists investigate individual languages — such as English, Hungarian, or Japanese — in great detail, but their ultimate, broader aim is to understand the nature of human language as such <span class="hu">(az emberi nyelv természete általában)</span>. That means asking three fundamental questions: what human language is, how it operates as a system, and why it takes the particular forms that we observe across the globe.</p>
          <p>Because human language is an extraordinarily rich phenomenon, modern linguistics organizes its inquiry <span class="hu">(vizsgálódását)</span> around three broad, interconnected aspects of language: its form <span class="hu">(forma)</span>, its meaning <span class="hu">(jelentés)</span>, and its use <span class="hu">(használat)</span>. Form covers the structural building blocks of language — speech sounds, words, and the rules combining them. Meaning deals with how words and sentences represent mental concepts and ideas. Finally, use examines how language actually functions in real-world interaction <span class="hu">(interakció)</span>, taking social roles and communicative context <span class="hu">(kommunikatív kontextus)</span> into account.</p>
        `
      },
      {
        time: "1:15 – 2:45",
        title: "2. Core Branches Studying Form and Vocabulary",
        speech: `
          <p>Each of these three dimensions has given rise to specialized <span class="hu">(szakosodott)</span> core branches of linguistics. Starting with the study of sound, we must carefully distinguish between phonetics <span class="hu">(fonetika)</span> and phonology <span class="hu">(fonológia)</span>. Phonetics studies the concrete physical properties of speech sounds — specifically how sounds are articulated by the human vocal tract <span class="hu">(hangképző szervek)</span>, transmitted through the air, and perceived <span class="hu">(észlelve)</span> by the ear. Phonology, by contrast, moves to a more abstract level: it studies how those sounds pattern and function <span class="hu">(mintázódnak és működnek)</span> systematically to distinguish meaning within a particular language.</p>
          <p>Moving up from sounds to words and sentences, morphology <span class="hu">(morfológia / alaktan)</span> examines the internal structure of words, investigating how complex words are built up out of smaller meaningful pieces called morphemes. Syntax <span class="hu">(szintaxis / mondattan)</span> then takes over at the next level, studying the rules that govern how words combine into phrases <span class="hu">(szószerkezetek)</span>, clauses, and complete sentences. Closely linked to both grammar and meaning is lexicology <span class="hu">(lexikológia / szókincstan)</span>, which studies the vocabulary of a language as an organized whole.</p>
        `
      },
      {
        time: "2:45 – 4:00",
        title: "3. Core Branches Studying Meaning and Context",
        speech: `
          <p>When we turn from form to meaning and communicative use, we encounter another essential pair of branches: semantics <span class="hu">(szemantika / jelentéstan)</span> and pragmatics <span class="hu">(pragmatika)</span>. Semantics investigates conventional, literal meaning at the level of individual words and grammatical sentences, asking how linguistic expressions map onto concepts independent of who says them or where they are spoken.</p>
          <p>Pragmatics, on the other hand, studies meaning in context <span class="hu">(kontextusban megvalósuló jelentés)</span>. It asks how speakers actively use utterances <span class="hu">(megnyilatkozásokat)</span> to achieve particular communicative goals in specific situations. For instance, semantics tells us what the sentence <span class="ling-ex">"It is cold in here"</span> literally means as a statement about room temperature, whereas pragmatics explains how a speaker uses that exact sentence in context as a polite indirect hint asking someone to close an open window. Together, phonetics, phonology, morphology, syntax, lexicology, semantics, and pragmatics form the core internal toolkit <span class="hu">(eszköztár)</span> of linguistic analysis.</p>
        `
      },
      {
        time: "4:00 – 5:00",
        title: "4. Interdisciplinary Macro-Branches & Holistic Unity",
        speech: `
          <p>Beyond these core structural disciplines, linguistics connects with neighboring sciences through several major interdisciplinary <span class="hu">(határterületi / interdiszciplináris)</span> branches. Sociolinguistics <span class="hu">(szociolingvisztika)</span> examines language in its social setting, analyzing dialects, social variation <span class="hu">(társadalmi változatosság)</span>, and how social factors drive language change. Psycholinguistics <span class="hu">(pszicholingvisztika)</span> explores the cognitive side, studying how language is acquired by children and how it is represented and processed in the mind <span class="hu">(az elmében feldolgozva)</span>.</p>
          <p>Furthermore, historical linguistics <span class="hu">(történeti nyelvészet)</span> traces how languages evolve <span class="hu">(fejlődnek)</span> over centuries and reconstructs family relationships among languages, while applied linguistics <span class="hu">(alkalmazott nyelvészet)</span> puts theoretical insights to practical work in fields such as foreign language teaching <span class="hu">(idegennyelv-oktatás)</span> and translation <span class="hu">(fordítás)</span>. To conclude, the lecture stresses one vital principle: none of these branches works in isolation <span class="hu">(elszigetelten)</span>. A full scientific description of even a single everyday sentence simultaneously requires insights from sound, word structure, syntax, meaning, and social context working together.</p>
        `
      }
    ],
    followUpQuestions: [
      {
        q: "What is the exact difference between phonetics and phonology?",
        a: "Phonetics deals with the physical, measurable reality of speech sounds in general — how the vocal organs articulate them and how the human ear perceives them. Phonology, by contrast, studies the abstract functional role of sounds inside a specific language system, looking at how sound contrasts distinguish words and what sound combinations that language permits."
      },
      {
        q: "How does semantics differ from pragmatics when analyzing the same sentence?",
        a: "Semantics analyzes the literal, conventional meaning coded directly in the words and syntactic structure of a sentence, regardless of the situation. Pragmatics examines what a real speaker intends to accomplish by uttering that sentence in a particular physical and social context — such as irony, politeness, or indirect requests."
      },
      {
        q: "Can you give two concrete examples of what applied linguistics does?",
        a: "Applied linguistics bridges theoretical linguistic knowledge and real-world practical challenges. Two prime examples highlighted in the lecture are language pedagogy — designing effective curricula, textbooks, and methods for teaching second or foreign languages — and translation studies, as well as clinical speech therapy or dictionary-making."
      }
    ],
    vocab: [
      { en: "scientific study of language", hu: "a nyelv tudományos vizsgálata", note: "A nyelvészet tömör, pontos definíciója (objektív, leíró megközelítés)." },
      { en: "vocal tract", hu: "hangképző csatorna / szervek", note: "A beszédhangok fizikai képzésében részt vevő anatómiai szervek (fonetika)." },
      { en: "phonetics", hu: "fonetika (hangtan)", note: "A beszédhangok fizikai képzését, akusztikáját és észlelését vizsgáló ág." },
      { en: "phonology", hu: "fonológia", note: "A hangok rendszerszerű működését és jelentésmegkülönböztető szerepét vizsgálja egy adott nyelvben." },
      { en: "morphology", hu: "morfológia (alaktan)", note: "A szavak belső felépítését, kisebb jelentéses egységekből (morfémákból) való felépülését kutatja." },
      { en: "syntax", hu: "szintaxis (mondattan)", note: "A szavak szószerkezetekké és mondatokká való összekapcsolódásának szabályait vizsgálja." },
      { en: "lexicology", hu: "lexikológia (szókincstan)", note: "A nyelv szókincsét (lexikonát) mint rendszert tanulmányozó ág." },
      { en: "semantics", hu: "szemantika (jelentéstan)", note: "A szavak és mondatok kontextustól független, szó szerinti jelentését vizsgálja." },
      { en: "pragmatics", hu: "pragmatika", note: "A kontextusfüggő nyelvhasználatot és a beszélői szándék megvalósulását vizsgálja." },
      { en: "sociolinguistics", hu: "szociolingvisztika", note: "A nyelv és társadalom kapcsolatát, a nyelvi változatosságot (dialektusok, regiszterek) kutatja." },
      { en: "psycholinguistics", hu: "pszicholingvisztika", note: "A nyelv mentális reprezentációját, feldolgozását és elsajátítását vizsgálja." },
      { en: "applied linguistics", hu: "alkalmazott nyelvészet", note: "A nyelvészeti eredmények gyakorlati alkalmazása (pl. nyelvoktatás, fordítás)." }
    ]
  },

  /* ==========================================================================
     QUESTION 1.3 — STRUCTURALISM, FORMALISM AND FUNCTIONALISM
     ========================================================================== */
  {
    id: "t1-q3",
    topicId: "topic-1",
    topicBadge: "Topic 1",
    topicTitle: "Topic 1: The Study of Language and Grammar",
    topicHuTitle: "1. Témakör: A nyelv és a nyelvtan tanulmányozása",
    qNum: "1.3",
    title: "3. Structuralism, Formalism and Functionalism",
    huTitle: "Strukturalizmus, formalizmus és funkcionalizmus",
    source: "Lecture 1.pdf • Section 3 (pp. 2–3)",
    summary: "A felelet összehasonlítja a modern nyelvészet három nagy irányzatát: a Saussure és Bloomfield nevéhez fűződő strukturalizmust (a nyelv mint önmagában zárt jelrendszer: jelölő és jelölt), a Chomsky-féle formalizmust (transzformációs generatív grammatika, szintaxis és univerzális szabályok), valamint a Prágai Iskola (Jakobson, Mathesius) és Halliday által képviselt funkcionalizmust (a nyelv mint kommunikatív erőforrás és a három metafunkció).",
    keyPoints: [
      "Structuralism (early 20th c.): Ferdinand de Saussure (sign = signifier + signified; relational meaning) & Leonard Bloomfield (American descriptive rigor)",
      "Formalism (mid-20th c.): Noam Chomsky's Transformational-Generative Grammar (finite rules → infinite sentences, primacy of syntax, universal principles)",
      "Functionalism (1950s–60s): Grammar as a communicative resource; Prague School (Jakobson, Mathesius) & M. A. K. Halliday's Systemic Functional Linguistics",
      "Halliday's three simultaneous functions: representing experience, enacting social relationships, and organizing texts",
      "Complementary synthesis: relational system (Structuralism) + internal formal rules (Formalism) + communicative purpose (Functionalism)"
    ],
    notesHtml: `
      <p>Modern linguistics in the twentieth century and beyond has been shaped by <mark>three major intellectual traditions</mark> <span class="hu">(három nagy szellemi irányzat)</span>. While they arose partly in competition with one another, today they are best viewed as <strong>complementary perspectives</strong> <span class="hu">(egymást kiegészítő nézőpontok)</span> on human language.</p>

      <h4>1. Structuralism (Early 20th Century)</h4>
      <div class="def-box">
        <div class="def-box-label">📘 Key Paradigm — Structuralism &amp; Saussure's Sign</div>
        <p>Pioneered by <strong>Ferdinand de Saussure</strong>, <mark>structuralism</mark> <span class="hu">(strukturalizmus)</span> views language as a self-contained <span class="hu">(önmagában zárt)</span>, structured <strong>system of signs</strong> <span class="hu">(jelrendszer)</span>. Every linguistic sign consists of two inseparable halves: <code>Sign = Signifier (sound/written form) + Signified (mental concept)</code>. Crucially, a word's meaning does not exist in isolation; it arises from its <strong>relations and contrasts</strong> <span class="hu">(viszonyaiból és ellentéteiből)</span> with other signs inside the system.</p>
      </div>
      <ul>
        <li><strong>American Structuralism (1930s–1940s):</strong> Saussure's ideas inspired American linguists such as <strong>Leonard Bloomfield</strong>, who emphasized <mark>painstaking, careful empirical description</mark> <span class="hu">(aprólékos, gondos leírás)</span> of the phonology and grammar of individual languages (including unwritten Native American languages).</li>
        <li><strong>Core assumption:</strong> Language is essentially <em>autonomous and self-contained</em> — value and meaning come from internal oppositions within the system rather than external factors.</li>
      </ul>

      <h4>2. Formalism (Mid-20th Century)</h4>
      <ul>
        <li><strong>Founder &amp; Breakthrough:</strong> Developed above all by <strong>Noam Chomsky</strong> in the 1950s as a challenge to structuralist cataloguing. <mark>Formalism</mark> <span class="hu">(formalizmus)</span> defines language as a formal, mental computational system governed by <strong>internal rules</strong> and, ultimately, by <strong>universal principles</strong> <span class="hu">(egyetemes elvek)</span> shared across all human languages.</li>
        <li><strong>Transformational-Generative Grammar (TGG) <span class="hu">(Transzformációs generatív grammatika)</span>:</strong> Aimed to explain how a speaker equipped with only a <em>finite set of rules</em> can generate and comprehend an <em>infinite number of sentences</em>.</li>
        <li><strong>Focus &amp; Critique:</strong> Places heavy emphasis on <mark>syntax</mark> and abstract underlying structures rather than social context or communicative purpose. While it gave linguists powerful tools for analyzing deep, hidden structural patterns and linguistic universals, critics argue that focusing so narrowly on formal syntax risks <strong>losing sight of meaning and real-world communication</strong> <span class="hu">(szem elől téveszti a jelentést és a valós kommunikációt)</span>.</li>
      </ul>

      <h4>3. Functionalism (1950s–1960s Onwards)</h4>
      <ul>
        <li><strong>Core Premise:</strong> Emerged partly as a reaction against Chomsky's formalism. <mark>Functionalism</mark> <span class="hu">(funkcionalizmus)</span> insists that language must be studied in terms of <strong>what it is actually used for</strong>: grammar is not an abstract mathematical code, but a <mark>communicative resource</mark> <span class="hu">(kommunikatív erőforrás)</span> shaped by our everyday need to convey meaning and manage human interaction.</li>
        <li><strong>The Prague School <span class="hu">(Prágai Iskola)</span>:</strong> Scholars such as <strong>Roman Jakobson</strong> and <strong>Vilém Mathesius</strong> highlighted the functional roles played by linguistic elements in real communication (e.g., how word order packages known vs. new information).</li>
        <li><strong>M. A. K. Halliday &amp; Systemic Functional Linguistics (SFL):</strong> Halliday developed functionalism into a comprehensive framework identifying <strong>three broad functions</strong> (metafunctions) that language always performs simultaneously <span class="hu">(egyidejűleg)</span>:
          <ol>
            <li><strong>Representing experience</strong> <span class="hu">(tapasztalatok megjelenítése — ideational)</span> of the external and internal world;</li>
            <li><strong>Enacting social relationships</strong> <span class="hu">(társadalmi kapcsolatok megteremtése/fenntartása — interpersonal)</span> between speaker and listener;</li>
            <li><strong>Organizing texts</strong> <span class="hu">(szövegek megszervezése — textual)</span> into coherent discourse.</li>
          </ol>
        </li>
        <li><strong>View of Language Change:</strong> Functionalists explain historical language change primarily by arguing that <strong>the communicative needs of language users change over time</strong>.</li>
      </ul>

      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>Dimension</th>
              <th>Structuralism</th>
              <th>Formalism</th>
              <th>Functionalism</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Key Scholars</strong></td>
              <td>Ferdinand de Saussure, Leonard Bloomfield</td>
              <td>Noam Chomsky</td>
              <td>Prague School (Jakobson, Mathesius), M. A. K. Halliday</td>
            </tr>
            <tr>
              <td><strong>Core View of Language</strong></td>
              <td>Self-contained network of contrasting signs (<code>signifier + signified</code>)</td>
              <td>Mental formal rule system (TGG) generating infinite syntactic structures</td>
              <td>Social &amp; communicative resource shaped by real interaction</td>
            </tr>
            <tr>
              <td><strong>Primary Focus</strong></td>
              <td>Internal relations, oppositions &amp; rigorous description</td>
              <td>Abstract syntax, generative rules &amp; language universals</td>
              <td>Communicative purpose, context, Halliday's 3 functions &amp; user-driven change</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="tip-box">
        <div class="tip-box-label">⚠️ Exam Tip — Always End with Their Complementarity!</div>
        <p>The professor concludes Section 3 by stressing that these three schools are <strong>complementary rather than mutually exclusive</strong> <span class="hu">(kiegészítik, nem pedig kizárják egymást)</span>: Structuralism highlights systematic internal relations, Formalism illuminates generative rules and universals, and Functionalism reminds us that language exists first and foremost as a tool for human communication.</p>
      </div>
    `,
    oralScript: [
      {
        time: "0:00 – 1:15",
        title: "1. Introduction & Structuralism (Saussure and Bloomfield)",
        speech: `
          <p>Modern linguistics has been shaped by three major, and in some ways competing <span class="hu">(versengő)</span>, theoretical traditions: structuralism <span class="hu">(strukturalizmus)</span>, formalism <span class="hu">(formalizmus)</span>, and functionalism <span class="hu">(funkcionalizmus)</span>. Understanding how each school views language gives us a complete picture of how the discipline evolved across the twentieth century.</p>
          <p>The earliest of the three, structuralism, emerged in the early twentieth century and is most famously associated with the Swiss linguist Ferdinand de Saussure. Saussure proposed that language must be studied as a structured, self-contained <span class="hu">(önmagában zárt)</span> system of signs <span class="hu">(jelrendszer)</span>. Every linguistic sign unites two sides: a signifier <span class="hu">(jelölő)</span>, which is its spoken sound or written form, and a signified <span class="hu">(jelölt)</span>, which is the mental concept it stands for. Crucially, on Saussure's view, a word's meaning never exists in isolation; instead, it arises from that word's internal relations and contrasts <span class="hu">(viszonyaiból és ellentéteiből)</span> with neighboring words in the system. In the 1930s and 1940s, Saussure's ideas inspired American structuralists led by Leonard Bloomfield, who emphasized painstaking <span class="hu">(aprólékos)</span>, rigorous description of the sounds and grammatical patterns of individual languages.</p>
        `
      },
      {
        time: "1:15 – 2:45",
        title: "2. Formalism & Chomsky's Generative Revolution",
        speech: `
          <p>By the middle of the twentieth century, however, classical structuralism was forcefully challenged by the second great tradition: formalism, pioneered above all by Noam Chomsky. Whereas structuralists focused on cataloguing observable forms in individual languages, formalists argue that human language is best understood as an abstract formal system governed by internal mental rules and, ultimately, by universal principles <span class="hu">(egyetemes elvek)</span> shared across every human language.</p>
          <p>Chomsky developed Transformational-Generative Grammar <span class="hu">(transzformációs generatív grammatika)</span> specifically to explain the miracle of linguistic creativity — how a human speaker equipped with only a finite <span class="hu">(véges)</span> set of mental rules can produce and comprehend an infinite <span class="hu">(végtelen)</span> number of grammatical sentences. Formalism places its heaviest emphasis on syntax <span class="hu">(mondattan)</span> and on deep, abstract structures underlying every sentence, deliberately setting aside social context or communicative intent. This movement revolutionized linguistics by providing precise formal tools for uncovering hidden structural patterns and searching for genuine language universals <span class="hu">(nyelvi univerzálék)</span>. At the same time, critics pointed out that by focusing so intensely on pure structure, formalism risks losing sight of meaning and real human communication.</p>
        `
      },
      {
        time: "2:45 – 4:00",
        title: "3. Functionalism (Prague School & Halliday's SFL)",
        speech: `
          <p>Partly in reaction against Chomsky's abstract formalism, the third tradition — functionalism — gained prominence during the 1950s and 1960s. Functionalists insist that you cannot truly understand language without asking what language is actually for. From a functionalist perspective, grammar is not an autonomous mathematical code; rather, it is a flexible resource <span class="hu">(erőforrás)</span> shaped by our everyday need to convey meaning <span class="hu">(jelentést közvetíteni)</span> and manage social interaction.</p>
          <p>An early pioneer of functional thinking was the Prague School <span class="hu">(Prágai Iskola)</span>, featuring scholars like Roman Jakobson and Vilém Mathesius, who demonstrated how different parts of a sentence fulfill distinct communicative roles. Later, M. A. K. Halliday expanded this line of thought into Systemic Functional Linguistics <span class="hu">(rendszerelvű funkcionális nyelvészet)</span>. Halliday showed that whenever we use language, it simultaneously <span class="hu">(egyidejűleg)</span> performs three broad functions: first, representing human experience <span class="hu">(tapasztalatok megjelenítése)</span> of the world; second, enacting social relationships <span class="hu">(társadalmi kapcsolatok működtetése)</span> between participants; and third, organizing sentences into coherent texts <span class="hu">(szövegek szervezése)</span>. Functionalists also argue that languages change over time primarily because the communicative needs of their speakers change.</p>
        `
      },
      {
        time: "4:00 – 5:00",
        title: "4. Synthesis: Complementary rather than Mutually Exclusive",
        speech: `
          <p>When we step back and compare all three schools, it might look as if we have to choose one winner. Yet, as our lecture emphasizes, structuralism, formalism, and functionalism are best understood as complementary <span class="hu">(egymást kiegészítő)</span> rather than mutually exclusive <span class="hu">(egymást kizáró)</span>.</p>
          <p>Each tradition illuminates <span class="hu">(megvilágít)</span> an essential truth about human language that the others might downplay <span class="hu">(háttérbe szorít)</span>. Structuralism teaches us to see language as a tightly woven, relational network of signs where contrasts create value. Formalism reveals the remarkable cognitive machinery of internal generative rules and universal syntactic principles inside the human mind. And functionalism keeps our feet on the ground by reminding us that, whatever else language may be structurally, it exists first and foremost as a living tool for human communication and social life. Consequently, a well-rounded <span class="hu">(átfogó, kiegyensúlyozott)</span> linguistic analysis draws on insights from all three traditions together.</p>
        `
      }
    ],
    followUpQuestions: [
      {
        q: "According to Ferdinand de Saussure, what are the two components of a linguistic sign, and how does a word get its meaning?",
        a: "Saussure defined the linguistic sign as uniting a signifier (the spoken sound pattern or written form) and a signified (the mental concept it represents). Crucially, a sign's meaning or value is not self-contained inside the word itself; it emerges from contrasts and relationships with other words in the system — for example, 'warm' gets its exact value in contrast to 'lukewarm', 'cool', and 'hot'."
      },
      {
        q: "What is the main criticism that functionalists level against Chomsky's formalism?",
        a: "Functionalists argue that by treating syntax as an isolated, self-contained formal rule system divorced from context, formalism loses sight of meaning and real-life human interaction. For functionalists, grammatical structures look the way they do precisely because they evolved to serve communicative and social needs."
      },
      {
        q: "What are the three simultaneous functions of language in M. A. K. Halliday's Systemic Functional Linguistics?",
        a: "Halliday identified three broad functions that every clause performs simultaneously: representing experience of the external and internal world (the ideational function), enacting social roles and relationships between speaker and hearer (the interpersonal function), and organizing information into coherent, connected discourse (the textual function)."
      }
    ],
    vocab: [
      { en: "structuralism", hu: "strukturalizmus", note: "Saussure és Bloomfield irányzata: a nyelv önmagában zárt, elemek viszonyain alapuló jelrendszer." },
      { en: "signifier", hu: "jelölő (hangalak / írott forma)", note: "A nyelvi jel érzékelhető, fizikai vagy akusztikus oldala Saussure modelljében." },
      { en: "signified", hu: "jelölt (fogalom)", note: "A nyelvi jelhez kapcsolódó mentális fogalom Saussure modelljében." },
      { en: "self-contained system", hu: "önmagában zárt rendszer", note: "A jelentés a rendszeren belüli viszonyokból fakad, nem külső tényezőkből." },
      { en: "formalism", hu: "formalizmus", note: "Chomsky irányzata: a nyelv formális mentális szabályrendszer, középpontban a szintaxissal." },
      { en: "Transformational-Generative Grammar", hu: "transzformációs generatív grammatika", note: "Chomsky elmélete arról, hogyan hoz létre véges szabálykészlet végtelen számú mondatot." },
      { en: "functionalism", hu: "funkcionalizmus", note: "A nyelvet kommunikatív funkciói és társadalmi használata felől vizsgáló irányzat." },
      { en: "The Prague School", hu: "a Prágai Iskola", note: "Roman Jakobson és Vilém Mathesius nevéhez fűződő funkcionális strukturalista műhely." },
      { en: "Systemic Functional Linguistics (SFL)", hu: "rendszerelvű funkcionális nyelvészet", note: "M. A. K. Halliday elmélete a nyelv három egyidejű funkciójáról." },
      { en: "complementary", hu: "egymást kiegészítő", note: "A három irányzat nem kizárja, hanem gazdagítja egymást." },
      { en: "mutually exclusive", hu: "egymást kölcsönösen kizáró", note: "A három nyelvészeti hagyomány NEM ilyen — mindháromra szükség van." }
    ]
  },

  /* ==========================================================================
     QUESTION 1.4 — GRAMMAR AND ITS TYPES
     ========================================================================== */
  {
    id: "t1-q4",
    topicId: "topic-1",
    topicBadge: "Topic 1",
    topicTitle: "Topic 1: The Study of Language and Grammar",
    topicHuTitle: "1. Témakör: A nyelv és a nyelvtan tanulmányozása",
    qNum: "1.4",
    title: "4. Grammar and Its Types",
    huTitle: "A nyelvtan fogalma és típusai (leíró, előíró, oktató)",
    source: "Lecture 1.pdf • Section 4 (pp. 3–4)",
    summary: "A felelet tisztázza a nyelvtan (grammar) tág és szűk nyelvészeti értelmezését (mentális lexikon + szabályok = kompetencia), majd szembeállítja a leíró (descriptive), az előíró (prescriptive — az alexandriai görögöktől a 18–19. századi angol grammatikusokig, Winston Churchill híres elöljárószavas gúnyolódásával) és az oktató (teaching) nyelvtant, kitérve a nyelvjárások egyenrangúságára és az írott nyelv sajátos helyzetére.",
    keyPoints: [
      "Broad vs. narrow sense of 'grammar': complete model of linguistic competence (+ lexicon) vs. specifically morphology and syntax",
      "Descriptive grammar: objectively models speakers' actual unconscious rules; linguistic equality of all languages and dialects (no 'primitive' grammars)",
      "Prescriptive grammar: dictates how people 'should' speak (Alexandrians, Arabic scholars, 18th–19th c. grammarians); Winston Churchill's preposition anecdote",
      "Standard English vs. non-standard dialects: social/political prestige rather than linguistic superiority",
      "Teaching (pedagogical) grammar for adult learners + why writing inherently requires explicit prescriptive conventions unlike spoken language"
    ],
    notesHtml: `
      <h4>1. Two Senses of the Term <em>Grammar</em> in Linguistics</h4>
      <div class="def-box">
        <div class="def-box-label">📘 Key Definition — Broad vs. Narrow Grammar</div>
        <p>In linguistics, <mark>grammar</mark> is used in two distinct senses:<br>
        • <strong>Broad sense:</strong> The explicit scientific theory a linguist constructs to describe a speaker's entire underlying <strong>linguistic competence</strong> — covering rules for combining sounds into words, building words, combining words into phrases/sentences, and assigning meaning. Together with the mental dictionary (<mark>lexicon</mark> <span class="hu">(mentális szótár / lexikon)</span>), this grammar constitutes competence.<br>
        • <strong>Narrow sense:</strong> Specifically <strong>morphology</strong> <span class="hu">(alaktan: szóalkotás és szófaji kategóriák)</span> and <strong>syntax</strong> <span class="hu">(mondattan: mondatalkotás)</span>, set alongside phonology, lexicology, semantics, and pragmatics.</p>
      </div>

      <h4>2. The Three Types of Grammar</h4>
      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Goal &amp; Attitude</th>
              <th>Key Characteristics &amp; Target Audience</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><mark>1. Descriptive Grammar</mark><br><span class="hu">(Leíró nyelvtan)</span></td>
              <td>Describes how speakers <strong>actually speak</strong> and what they unconsciously know.</td>
              <td>Makes <strong>zero value judgements</strong> <span class="hu">(értékítélet-mentes)</span>. Recognizes that every human language and dialect is equally complex, logical, and expressive — including those of technologically less developed societies (no grammar is "primitive" or "deficient" <span class="hu">(hiányos)</span>).</td>
            </tr>
            <tr>
              <td><mark>2. Prescriptive Grammar</mark><br><span class="hu">(Előíró / normatív nyelvtan)</span></td>
              <td>Tells people how they <strong>should / ought to speak</strong> ("correct" vs. "incorrect").</td>
              <td>Dates back to <strong>Greek Alexandrians</strong> <span class="hu">(alexandriai görög tudósok)</span> and <strong>Arabic scholars</strong>; flourished among <strong>18th–19th century English grammarians</strong> who viewed natural language change as <mark>corruption</mark> <span class="hu">(romlás)</span>.</td>
            </tr>
            <tr>
              <td><mark>3. Teaching Grammar</mark><br><span class="hu">(Oktató / pedagógiai nyelvtan)</span></td>
              <td>Helps learners acquire a <strong>foreign language</strong> or a new dialect.</td>
              <td>States rules <strong>explicitly</strong> <span class="hu">(kifejezetten, tudatosan)</span>, lists vocabulary and pronunciation, and compares target grammar with the student's native grammar. Crucial for <strong>adult learners</strong> <span class="hu">(felnőtt nyelvtanulók)</span>, who rarely learn purely via immersion <span class="hu">(nyelvi fürdő / belemerülés)</span>.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="ex-box">
        <div class="ex-box-label">💡 Professor's Famous Anecdote — Winston Churchill vs. Prescriptivism</div>
        <ul>
          <li>Eighteenth- and nineteenth-century prescriptive grammarians invented an artificial rule stating that <em>you must never end an English sentence with a preposition</em> <span class="hu">(elöljárószóval)</span> (modeled awkwardly on Latin).</li>
          <li><strong>Winston Churchill</strong> famously mocked <span class="hu">(kigúnyolta)</span> this rule by saying:<br>
          <span class="ling-ex">"This is the sort of nonsense up with which I will not put."</span> (instead of natural English <span class="ling-ex">"...nonsense which I will not put up with"</span>).</li>
          <li><strong>Why this proves the linguist's point:</strong> It brilliantly exposes how unnatural and artificial <span class="hu">(mesterkélt)</span> prescriptive decrees feel when they collide <span class="hu">(összeütköznek)</span> with the real, systematic rules of spoken English!</li>
        </ul>
      </div>

      <h4>3. Dialects, Prestige, and Spoken vs. Written Language</h4>
      <ul>
        <li><strong>Linguistic Equality of Dialects:</strong> Modern linguists emphasize that <mark>non-standard dialects</mark> <span class="hu">(nem sztenderd nyelvjárások)</span> are just as rule-governed <span class="hu">(szabályvezérelt)</span>, logical, and expressive as Standard English. Standard English enjoys higher <strong>social prestige</strong> <span class="hu">(társadalmi presztízs)</span> solely because of <em>social and political history</em> (e.g., the dialect of London's court, government, and printing), never because of intrinsic linguistic superiority.</li>
        <li><strong>Spoken vs. Written Language:</strong> The contrast between descriptive and prescriptive grammar applies primarily to <strong>spoken language</strong>. Unlike speech, <mark>writing</mark> is never acquired unconsciously in infancy — it must be explicitly taught and naturally relies on standardized prescriptive conventions of spelling, usage, and style that vary far less than everyday speech.</li>
      </ul>

      <div class="tip-box">
        <div class="tip-box-label">⚠️ Exam Tip / High-Scoring Nuance</div>
        <p>Be careful not to say that prescriptive conventions have zero place anywhere! Mention the professor's final nuance: while <strong>spoken dialects</strong> are acquired naturally and described without judgement, <strong>written language</strong> is a taught cultural artifact that legitimately follows more stable prescriptive norms of orthography and style.</p>
      </div>
    `,
    oralScript: [
      {
        time: "0:00 – 1:15",
        title: "1. Broad vs. Narrow Senses of 'Grammar'",
        speech: `
          <p>In everyday conversation people often think of grammar simply as a list of schoolroom rules about right and wrong usage, edit marks, and punctuation. In linguistics, however, the term grammar <span class="hu">(nyelvtan)</span> carries two precise, related meanings: a broad sense and a narrow sense.</p>
          <p>In its broad sense, grammar refers to the explicit scientific theory that a linguist builds to model a speaker's entire underlying linguistic competence <span class="hu">(nyelvi kompetencia)</span>. Put simply, it encompasses all the mental units and rules speakers possess: rules for combining sounds into words, building complex words, arranging words into phrases and sentences, and assigning meaning. Together with our mental dictionary — which linguists call the lexicon <span class="hu">(mentális lexikon)</span> — this broad grammar constitutes our competence. In its narrower and more familiar sense, grammar refers specifically to morphology <span class="hu">(alaktan)</span> — governing word formation and parts of speech <span class="hu">(szófajok)</span> — and syntax <span class="hu">(mondattan)</span> — governing how words combine into sentences, studied alongside phonology, lexicology, semantics, and pragmatics.</p>
        `
      },
      {
        time: "1:15 – 2:45",
        title: "2. Descriptive Grammar & Linguistic Equality",
        speech: `
          <p>Crucially, linguists distinguish between three very different kinds of grammar depending on their purpose: descriptive, prescriptive, and teaching grammars. First, a descriptive grammar <span class="hu">(leíró nyelvtan)</span> sets out to objectively describe the unconscious linguistic knowledge that native speakers actually possess and use. It does not tell anyone how they ought to speak, nor does it pass value judgements <span class="hu">(értékítéleteket)</span> claiming that one dialect is better than another.</p>
          <p>From a scientific, descriptive standpoint, no human language or dialect is superior <span class="hu">(felsőbbrendű)</span> to any other. Every grammar on Earth is equally complex, equally logical, and equally capable of expressing any idea its speakers wish to convey, even though languages use different structural tools to do so. Importantly, the lecture emphasizes that this holds just as true for technologically less developed societies as for industrialized <span class="hu">(iparosodott)</span> nations: there is simply no such thing as a primitive or grammatically deficient <span class="hu">(hiányos)</span> human language.</p>
        `
      },
      {
        time: "2:45 – 4:00",
        title: "3. Prescriptive Grammar & Winston Churchill's Joke",
        speech: `
          <p>A prescriptive grammar <span class="hu">(előíró / normatív nyelvtan)</span>, by sharp contrast, does not describe how people actually speak; instead, it legislates <span class="hu">(előírja)</span> how people should speak. This prescriptive tradition has deep historical roots stretching back to the ancient Greek Alexandrians <span class="hu">(alexandriai görögök)</span> and medieval Arabic scholars, and it became especially prominent among eighteenth- and nineteenth-century English grammarians. Many of those scholars viewed natural historical language change as corruption <span class="hu">(nyelvromlás)</span> and tried to enforce fixed rules for all educated speakers.</p>
          <p>A famous anecdote involving Winston Churchill captures just how artificial <span class="hu">(mesterkélt)</span> prescriptive rules can sound when they clash with real English syntax. Mocking the traditional rule against ending a sentence with a preposition <span class="hu">(elöljárószó)</span>, Churchill supposedly remarked: <span class="ling-ex">"This is the sort of nonsense up with which I will not put."</span> Clearly, natural English requires <span class="ling-ex">"put up with"</span> at the end! Modern linguists point out that all dialects — including non-standard dialects — are completely rule-governed <span class="hu">(szabályvezérelt)</span> and logical; Standard English carries higher social prestige <span class="hu">(társadalmi presztízs)</span> solely due to social and political history, not linguistic superiority.</p>
        `
      },
      {
        time: "4:00 – 5:00",
        title: "4. Teaching Grammar & Spoken vs. Written Conventions",
        speech: `
          <p>The third type, a teaching grammar <span class="hu">(oktató / pedagógiai nyelvtan)</span>, serves a practical educational purpose: helping students learn a foreign language or master a new dialect of their native tongue. Unlike descriptive grammars aimed at researchers, teaching grammars state grammatical rules explicitly <span class="hu">(nyíltan, kifejezetten)</span>, list vocabulary and pronunciation guides, and actively compare the structure of the target language with the learner's native grammar. They are indispensable for adult learners, because adults rarely acquire a second language purely through effortless immersion <span class="hu">(nyelvi belemerülés)</span> the way young children acquire their first.</p>
          <p>Finally, it is important to note that the contrast between descriptive and prescriptive approaches applies chiefly to spoken language <span class="hu">(beszélt nyelv)</span>. Writing is never absorbed unconsciously in childhood; it must be deliberately taught, and written prose naturally relies on standardized prescriptive conventions of spelling, usage, and style that remain far less variable than everyday speech.</p>
        `
      }
    ],
    followUpQuestions: [
      {
        q: "Why does Standard English have higher prestige than regional or non-standard dialects if it isn't linguistically superior?",
        a: "Standard English owes its prestige entirely to extra-linguistic social, economic, and political history — specifically because it grew out of the dialect spoken by the ruling elite, universities, and printing presses around London. Linguistically, non-standard dialects follow systematic grammatical rules that are just as regular, logical, and expressive as those of Standard English."
      },
      {
        q: "What is the point of the Winston Churchill quotation 'This is the sort of nonsense up with which I will not put'?",
        a: "Churchill's witty sentence mocks the 18th-century prescriptive rule forbidding speakers from ending a sentence with a preposition (a rule imported artificially from Latin grammar, where prepositions cannot be stranded). Moving 'up' and 'with' in front of 'which' turns a natural English phrasal-prepositional verb ('put up with') into absurdly clumsy prose, illustrating how prescriptive rules often clash with native English syntax."
      },
      {
        q: "Why are teaching grammars particularly necessary for adults compared to four-year-old children?",
        a: "Young children acquire their native spoken language unconsciously and automatically just by being immersed in a speech community. Adults, however, typically lose that effortless unconscious acquisition ability and learn a second language through conscious, effortful cognitive study — so explicit rules and comparisons with their first language in a teaching grammar speed up learning enormously."
      }
    ],
    vocab: [
      { en: "lexicon", hu: "mentális lexikon / szótár", note: "A beszélő elméjében tárolt szavak és jelentéseik készlete; a nyelvtannal együtt alkotja a kompetenciát." },
      { en: "descriptive grammar", hu: "leíró nyelvtan", note: "Értékítélet nélkül írja le a beszélők tényleges, nem tudatos nyelvi szabályrendszerét." },
      { en: "prescriptive grammar", hu: "előíró (normatív) nyelvtan", note: "Megmondja, hogyan 'kellene' helyesen beszélni; a nyelvi változást gyakran romlásnak tekinti." },
      { en: "teaching grammar", hu: "oktató (pedagógiai) nyelvtan", note: "Idegen nyelv vagy új dialektus tudatos elsajátítását segítő, explicit szabályokat közlő nyelvtan." },
      { en: "language corruption", hu: "nyelvromlás", note: "A 18–19. századi előíró grammatikusok téves elnevezése a természetes nyelvi változásra." },
      { en: "preposition stranding", hu: "elöljárószó mondatvégi hátrahagyása", note: "Az angolban természetes szerkezet (put up with), amit az előíró nyelvtan mesterségesen tiltott." },
      { en: "social prestige", hu: "társadalmi presztízs", note: "A sztenderd nyelvváltozat társadalmi-politikai tekintélye (nem nyelvészeti felsőbbrendűség!)." },
      { en: "rule-governed", hu: "szabályvezérelt", note: "Minden nem sztenderd dialektus is szigorú, következetes belső szabályokat követ." },
      { en: "immersion", hu: "nyelvi fürdő / belemerülés", note: "Nyelvelsajátítás természetes nyelvi környezetben való részvétel útján, explicit tanítás nélkül." },
      { en: "deficient", hu: "hiányos, alacsonyabb rendű", note: "Nyelvészetileg egyetlen emberi nyelv vagy dialektus sem hiányos vagy primitív." }
    ]
  },

  /* ==========================================================================
     QUESTION 1.5 — LANGUAGE UNIVERSALS
     ========================================================================== */
  {
    id: "t1-q5",
    topicId: "topic-1",
    topicBadge: "Topic 1",
    topicTitle: "Topic 1: The Study of Language and Grammar",
    topicHuTitle: "1. Témakör: A nyelv és a nyelvtan tanulmányozása",
    qNum: "1.5",
    title: "5. Language Universals",
    huTitle: "Nyelvi univerzálék és az Egyetemes Nyelvtan (Universal Grammar)",
    source: "Lecture 1.pdf • Section 5 & Summary (pp. 4–6)",
    summary: "A felelet bemutatja a Föld mintegy 7000 nyelve mögött meghúzódó közös tulajdonságokat (nyelvi univerzálék) és az ezeket magyarázó Egyetemes Nyelvtant (Universal Grammar): Johann Heinrich Alsted 1630-as évekbeli 'general grammar' fogalmától Chomsky 1957-es Syntactic Structures című művéig (magmondatok, mélyszerkezet és felszíni szerkezet — 'John saw Mary' / 'Mary was seen by John'), felsorolja a konkrét univerzálékat, és az anyanyelv-elsajátítással bizonyítja a veleszületett nyelvi képességet.",
    keyPoints: [
      "Surface diversity across ~7,000 languages vs. shared deep properties (Language Universals) & Universal Grammar (UG)",
      "Historical origin: Johann Heinrich Alsted (1630s) distinguishing 'general grammar' from the 'special grammar' of one language",
      "Chomsky (1957, Syntactic Structures): kernel sentences, Deep Structure vs. Surface Structure ('John saw Mary' / 'Mary was seen by John')",
      "Comprehensive inventory of universals: vowels/consonants, nouns/verbs, negation, questions, commands, time reference, biological equality",
      "Strongest empirical proof for UG: rapid, effortless, uniform first-language acquisition by age 4–5 pointing to an innate language capacity"
    ],
    notesHtml: `
      <div class="def-box">
        <div class="def-box-label">📘 Key Definitions — Language Universals &amp; Universal Grammar</div>
        <p>Beneath the striking surface diversity of the world's roughly <strong>7,000 human languages</strong>, linguists find fundamental properties shared by every human language. These shared properties are called <mark>language universals</mark> <span class="hu">(nyelvi univerzálék)</span>, and the theoretical framework that aims to capture them and characterize our innate biological faculty for language is called <mark>Universal Grammar (UG)</mark> <span class="hu">(Egyetemes Nyelvtan)</span>.</p>
      </div>

      <h4>1. Historical Roots &amp; Chomsky's Modern Theory</h4>
      <ul>
        <li><strong>Early Philosophical Origin — Johann Heinrich Alsted (1630s):</strong> The concept predates modern linguistics by centuries. As early as the 1630s, the German philosopher <strong>Johann Heinrich Alsted</strong> used the term <mark>general grammar</mark> <span class="hu">(általános nyelvtan)</span> for features common to all languages, contrasting it with the <mark>special grammar</mark> <span class="hu">(speciális / egyedi nyelvtan)</span> of any single language.</li>
        <li><strong>Noam Chomsky's Breakthrough (1957):</strong> In his landmark book <span class="ling-ex">Syntactic Structures</span> (1957), Chomsky introduced <strong>Transformational Grammar</strong> <span class="hu">(transzformációs grammatika)</span>. Instead of building sentences bottom-up from isolated sounds, Chomsky started from a small set of elementary <mark>kernel sentences</mark> <span class="hu">(magmondatok / elemi mondatok)</span>, applying transformational rules to generate an unlimited range of complex sentences.</li>
        <li><strong>Two Levels of Syntactic Representation:</strong>
          <ul>
            <li><strong>Deep Structure <span class="hu">(Mélyszerkezet)</span>:</strong> The abstract underlying syntactic level corresponding to the core conceptual <strong>meaning</strong> of the sentence.</li>
            <li><strong>Surface Structure <span class="hu">(Felszíni szerkezet)</span>:</strong> The actual linear sequence of words spoken or written to express that meaning.</li>
          </ul>
        </li>
      </ul>

      <div class="ex-box">
        <div class="ex-box-label">💡 Professor's Example — Deep Structure vs. Surface Structure</div>
        <ul>
          <li>Compare the active sentence <span class="ling-ex">"John saw Mary"</span> and its passive counterpart <span class="ling-ex">"Mary was seen by John."</span></li>
          <li>They clearly differ in their <strong>surface structure</strong> (word order, auxiliary <span class="ling-ex">was</span>, past participle <span class="ling-ex">seen</span>, preposition <span class="ling-ex">by</span>), yet they share essentially the <strong>exact same deep structure</strong> (who saw whom).</li>
          <li><strong>Why this supports Universal Grammar:</strong> Chomsky argued that across radically different languages, <em>deep structures resemble one another far more closely than surface structures do</em> — providing powerful structural evidence for Universal Grammar!</li>
        </ul>
      </div>

      <h4>2. Complete Inventory of Language Universals (from Lecture 1)</h4>
      <p>Systematic typological comparison across the world's languages reveals the following universal facts:</p>
      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Universal Property Shared Across Human Languages</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Existence &amp; Equality</strong></td>
              <td>Wherever human beings exist, language exists. <strong>No "primitive" languages exist</strong>: every language can express any thought, and every vocabulary can expand to accommodate new concepts.</td>
            </tr>
            <tr>
              <td><strong>Change &amp; Arbitrariness</strong></td>
              <td>All living languages <strong>change over time</strong> <span class="hu">(változnak az időben)</span>, and in nearly every language the link between word sound and meaning is essentially <strong>arbitrary</strong>.</td>
            </tr>
            <tr>
              <td><strong>Sound Structure</strong></td>
              <td>Every language builds meaningful units out of a <strong>finite set of discrete sounds</strong> <span class="hu">(véges számú elkülönülő hang)</span> and distinguishes <strong>vowels from consonants</strong> <span class="hu">(magánhangzókat a mássalhangzóktól)</span>.</td>
            </tr>
            <tr>
              <td><strong>Categories &amp; Operations</strong></td>
              <td>Every language recognizes core grammatical categories like <strong>nouns and verbs</strong>, and has grammatical ways of <strong>negating a statement</strong> <span class="hu">(állítás tagadása)</span>, <strong>forming a question</strong> <span class="hu">(kérdésalkotás)</span>, <strong>issuing a command</strong> <span class="hu">(felszólítás)</span>, and <strong>referring to past or future time</strong> <span class="hu">(múlt/jövő időre utalás)</span>.</td>
            </tr>
            <tr>
              <td><strong>Creativity &amp; Biology</strong></td>
              <td>Speakers of every language can produce/understand limitless sentences, and <strong>any child of any background can learn any human language</strong> they are exposed to (proving language differences have zero biological/racial basis).</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>3. First-Language Acquisition as Proof of Innateness</h4>
      <p>The strongest empirical <span class="hu">(tapasztalati)</span> evidence for Universal Grammar comes from <mark>child language acquisition</mark> <span class="hu">(gyermeki nyelvelsajátítás)</span>: children are not deliberately taught grammatical rules, yet merely through natural exposure <span class="hu">(kitettség / nyelvi környezet)</span> they pass through remarkably uniform developmental stages and master near-complete adult grammar by <strong>age four or five</strong>. This rapid, effortless uniformity points directly to an <mark>innate capacity for language</mark> <span class="hu">(veleszületett nyelvi képesség)</span>.</p>

      <div class="tip-box">
        <div class="tip-box-label">⚠️ Exam Tip / Must-Know Dates &amp; Names</div>
        <p>Mentioning <strong>Johann Heinrich Alsted (1630s — <em>general</em> vs. <em>special grammar</em>)</strong> alongside <strong>Noam Chomsky (1957 — <em>Syntactic Structures</em>, kernel sentences, deep vs. surface structure)</strong> immediately impresses the examiner because it shows you studied the exact historical framing in Lecture 1!</p>
      </div>
    `,
    oralScript: [
      {
        time: "0:00 – 1:15",
        title: "1. Surface Diversity vs. Language Universals & Alsted (1630s)",
        speech: `
          <p>At first glance, the roughly seven thousand languages spoken across our planet look overwhelmingly diverse <span class="hu">(rendkívül sokfélék)</span> in their sounds, scripts, and word orders. Yet linguists have long observed that beneath this striking surface diversity <span class="hu">(felszíni sokféleség)</span> lie deep structural properties shared by all human languages. These shared properties are called language universals <span class="hu">(nyelvi univerzálék)</span>, and the theory designed to capture and explain them is known as Universal Grammar <span class="hu">(Egyetemes Nyelvtan)</span>.</p>
          <p>Interestingly, the core idea is centuries old. As early as the 1630s, the German philosopher Johann Heinrich Alsted introduced the phrase general grammar <span class="hu">(általános nyelvtan)</span> to describe the fundamental principles common to every human language, contrasting it with the special grammar <span class="hu">(egyedi nyelvtan)</span> of any individual tongue such as English, Latin, or Hungarian.</p>
        `
      },
      {
        time: "1:15 – 2:45",
        title: "2. Chomsky (1957): Kernel Sentences, Deep & Surface Structure",
        speech: `
          <p>The modern scientific formulation of Universal Grammar owes most to Noam Chomsky, who in 1957 published his groundbreaking book <span class="ling-ex">Syntactic Structures</span>, introducing Transformational Grammar <span class="hu">(transzformációs grammatika)</span>. Rather than trying to build language bottom-up from isolated speech sounds, Chomsky began with a limited set of elementary sentences, called kernel sentences <span class="hu">(magmondatok)</span>, which could be combined and transformed by formal rules to generate an unlimited number of complex sentences.</p>
          <p>Central to Chomsky's model is the claim that every sentence has two distinct levels of representation: a deep structure <span class="hu">(mélyszerkezet)</span>, which captures its underlying conceptual meaning, and a surface structure <span class="hu">(felszíni szerkezet)</span>, which is the actual arrangement of words spoken aloud or written down. Consider the professor's classic example: the active sentence <span class="ling-ex">"John saw Mary"</span> and its passive counterpart <span class="ling-ex">"Mary was seen by John."</span> On the surface, their word order and verb forms are completely different, yet both derive from essentially the same deep structure representing the same event. Chomsky argued that the deep structures of different languages resemble one another far more closely than their surface structures do — offering powerful syntactic evidence for Universal Grammar.</p>
        `
      },
      {
        time: "2:45 – 4:00",
        title: "3. Catalogue of Substantive & Formal Universals",
        speech: `
          <p>When linguists systematically compare languages worldwide, we find a rich inventory <span class="hu">(leltár / készlet)</span> of concrete universals. First, wherever human communities exist, language exists, and no language is primitive: every language can express any complex idea, and its vocabulary can always be expanded <span class="hu">(bővíthető)</span> to cover new concepts. Furthermore, all living languages change over time, and in nearly all words the pairing of sound and meaning is arbitrary <span class="hu">(önkényes)</span>.</p>
          <p>On the structural side, every spoken language builds meaningful words out of a finite set of discrete <span class="hu">(elkülönülő)</span> sounds and distinguishes vowels from consonants <span class="hu">(magánhangzókat a mássalhangzóktól)</span>. Grammatically, every language recognizes core categories such as nouns and verbs, and every language possesses systematic ways of negating a statement <span class="hu">(állítás tagadása)</span>, forming a question, issuing a command <span class="hu">(parancs/felszólítás)</span>, and referring to past or future time. Moreover, speakers of every language enjoy infinite syntactic creativity, and crucially, any infant from any ethnic or geographical background can natively acquire any human language they are exposed to — proving that linguistic differences never stem from biological differences between human groups.</p>
        `
      },
      {
        time: "4:00 – 5:00",
        title: "4. Child Language Acquisition & Innate Capacity",
        speech: `
          <p>Finally, one of the strongest pieces of empirical evidence <span class="hu">(tapasztalati bizonyíték)</span> for Universal Grammar comes from observing how young children acquire their first language. Parents do not sit toddlers down to lecture them explicitly on complex syntactic rules.</p>
          <p>Instead, children acquire their native language simply through natural everyday exposure <span class="hu">(nyelvi közegnek való kitettség)</span>, progressing through broadly predictable developmental stages across all cultures and mastering nearly the entire adult grammar by the age of four or five. The fact that this acquisition process is so rapid, effortless <span class="hu">(erőfeszítésmentes)</span>, and remarkably uniform <span class="hu">(egységes)</span> worldwide strongly suggests that human beings are born with an innate biological capacity <span class="hu">(veleszületett biológiai képesség)</span> for language — and characterizing that innate blueprint is precisely the mission of Universal Grammar.</p>
        `
      }
    ],
    followUpQuestions: [
      {
        q: "How do the sentences 'John saw Mary' and 'Mary was seen by John' illustrate Chomsky's distinction between deep and surface structure?",
        a: "The two sentences display very different surface structures: in the first, 'John' is the grammatical subject before an active verb, whereas in the second, 'Mary' is promoted to subject before a passive verb phrase ('was seen by John'). Nevertheless, both sentences express the exact same underlying propositional event (John is the perceiver and Mary is perceived), meaning they share the same deep structure linked to surface forms by passive transformation."
      },
      {
        q: "What does the fact that any baby can learn any language on Earth prove about human languages?",
        a: "A child born to Hungarian parents but raised from infancy in Tokyo will grow up speaking native, accent-free Japanese just like local children. This proves that differences among the world's 7,000 languages are purely cultural and historical conventions, not tied to genetics or biology, while the underlying language faculty itself is a universal species-wide human trait."
      },
      {
        q: "Can you name four universal communicative or grammatical functions that every human language has a mechanism to express?",
        a: "As highlighted in Lecture 1, every known human language provides systematic grammatical mechanisms to: (1) negate a statement, (2) form a question, (3) issue a command or directive, and (4) refer to past or future time, alongside distinguishing core word categories like nouns and verbs."
      }
    ],
    vocab: [
      { en: "language universals", hu: "nyelvi univerzálék", note: "Minden természetes emberi nyelvre egyaránt jellemző közös strukturális tulajdonságok." },
      { en: "Universal Grammar (UG)", hu: "Egyetemes Nyelvtan", note: "A nyelvi univerzálékat és a veleszületett emberi nyelvi képességet leíró elmélet." },
      { en: "general grammar vs. special grammar", hu: "általános vs. egyedi nyelvtan", note: "Johann Heinrich Alsted (1630-as évek) megkülönböztetése az egyetemes és az egyes nyelvekre jellemző nyelvtan között." },
      { en: "kernel sentences", hu: "magmondatok (elemi mondatok)", note: "Chomsky (1957) alapvető egyszerű mondatai, amelyekből transzformációkkal jönnek létre az összetett mondatok." },
      { en: "deep structure", hu: "mélyszerkezet", note: "A mondat alapvető fogalmi jelentését hordozó elvont szintaktikai szint." },
      { en: "surface structure", hu: "felszíni szerkezet", note: "A ténylegesen kimondott vagy leírt szavak konkrét sorrendje és formája." },
      { en: "discrete sounds", hu: "elkülönülő (diszkrét) hangok", note: "Minden nyelv véges számú, egymástól jól elkülöníthető beszédhangból építkezik." },
      { en: "innate capacity", hu: "veleszületett képesség", note: "Az emberi faj genetikailag kódolt biológiai adottsága az anyanyelv elsajátítására." },
      { en: "surface diversity", hu: "felszíni sokféleség", note: "A világ ~7000 nyelvének látványos külső különbségei a közös mélyszerkezeti elvek felett." },
      { en: "exposure", hu: "nyelvi kitettség / nyelvi közeg", note: "A gyermek pusztán a környezetében hallott beszéd révén, explicit oktatás nélkül sajátítja el anyanyelvét." }
    ]
  },

  /* ==========================================================================
     QUESTION 1.6 — THE SYSTEMATIC CONCEPTION OF LANGUAGE. LANGUAGE AND SPEECH
     ========================================================================== */
  {
    id: "t1-q6",
    topicId: "topic-1",
    topicBadge: "Topic 1",
    topicTitle: "Topic 1: The Study of Language and Grammar",
    topicHuTitle: "1. Témakör: A nyelv és a nyelvtan tanulmányozása",
    qNum: "1.6",
    title: "6. The Systematic Conception of Language. Language and Speech",
    huTitle: "A nyelv rendszerszerűsége. Nyelv és beszéd, szinkrónia és diakónia",
    source: "Lecture 1.pdf • Section 6 (p. 5)",
    summary: "A felelet kifejti a nyelv mint jelrendszer két alapfunkcióját (gondolkodás/kogníció és kommunikáció), három egymásba kapcsolódó alrendszerét (fonológiai, lexikai, grammatikai), majd részletezi Jan Baudouin de Courtenay és Ferdinand de Saussure alapvető megkülönböztetését a nyelv (abstract system / langue) és a beszéd (concrete utterances / parole), valamint a szinkrón és a diakrón nyelvvizsgálat között.",
    keyPoints: [
      "Language as an interconnected system of signs serving two primary functions: Cognition (thinking) and Communication (interaction)",
      "Three interlocking subsystems & their disciplines: Phonological (phonology), Lexical (lexicology), and Grammatical (morphology & syntax)",
      "Language vs. Speech (Baudouin de Courtenay & Ferdinand de Saussure): abstract shared community system vs. concrete individual utterances",
      "Synchronic vs. Diachronic study: analyzing a functioning system at a single moment vs. tracing historical evolution (e.g., Old English → Modern English)",
      "Saussure's methodological rule: synchrony and diachrony are equally legitimate and complementary, but must never be confused"
    ],
    notesHtml: `
      <div class="def-box">
        <div class="def-box-label">📘 Key Definition — Language as a System</div>
        <p>Language is a <mark>system of signs</mark> <span class="hu">(jelrendszer)</span> serving two closely intertwined primary purposes: <strong>cognition</strong> <span class="hu">(kogníció / gondolkodás)</span> and <strong>communication</strong> <span class="hu">(kommunikáció / másokkal való interakció)</span>. It qualifies as a <em>system</em> precisely because all of its parts are <strong>interconnected</strong> <span class="hu">(összekapcsolódnak)</span> and function together rather than independently.</p>
      </div>

      <h4>1. The Three Interlocking Subsystems of Language</h4>
      <p>Linguists identify <mark>three interlocking subsystems</mark> <span class="hu">(három egymásba fonódó alrendszer)</span> inside the overall system of language, each studied by its own dedicated branch:</p>
      <ol>
        <li><strong>The Phonological Subsystem <span class="hu">(Fonológiai alrendszer)</span>:</strong> Determines the distinctive <em>sound shape</em> <span class="hu">(hangalak)</span> of meaningful units → studied by <strong>phonology</strong>.</li>
        <li><strong>The Lexical Subsystem <span class="hu">(Lexikai / szókincsbeli alrendszer)</span>:</strong> Encompasses the entire vocabulary — individual words and <em>stable word combinations</em> <span class="hu">(állandósult szókapcsolatok)</span> → studied by <strong>lexicology</strong>.</li>
        <li><strong>The Grammatical Subsystem <span class="hu">(Grammatikai alrendszer)</span>:</strong> Governs how words are inflected and combined into larger structural units such as phrases <span class="hu">(szószerkezetek)</span>, clauses <span class="hu">(tagmondatok)</span>, and sentences → studied by <strong>grammar</strong> (morphology and syntax).</li>
      </ol>

      <h4>2. Language vs. Speech (<em>Langue</em> vs. <em>Parole</em>)</h4>
      <p>Clarified at the turn of the 19th and 20th centuries by scholars including <strong>Jan Baudouin de Courtenay</strong> and, above all, <strong>Ferdinand de Saussure</strong>, this is one of the most foundational distinctions in all of linguistics:</p>
      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>Dimension</th>
              <th>Language <span class="hu">(Nyelv — Saussure: <em>langue</em>)</span></th>
              <th>Speech <span class="hu">(Beszéd — Saussure: <em>parole</em>)</span></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Nature</strong></td>
              <td>The <mark>abstract system of signs and rules</mark> <span class="hu">(elvont jel- és szabályrendszer)</span> stored collectively.</td>
              <td>The <mark>concrete, actual use</mark> <span class="hu">(konkrét, tényleges használat)</span> of that system in real communication.</td>
            </tr>
            <tr>
              <td><strong>Ownership</strong></td>
              <td>Social and shared by an entire <strong>speech community</strong> <span class="hu">(nyelvközösség)</span>.</td>
              <td>Individual acts of speaking/writing and specific <strong>utterances</strong> <span class="hu">(megnyilatkozások)</span> (spoken or written).</td>
            </tr>
            <tr>
              <td><strong>Inventory</strong></td>
              <td>Sounds (phonemes), morphemes, words, word-groups, and regularities governing their use.</td>
              <td>Concrete spoken conversations, written texts, real-time realizations of the system.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>3. Synchronic vs. Diachronic Study of Language</h4>
      <p>Directly linked to viewing language as an organized system are two complementary <span class="hu">(egymást kiegészítő)</span> time perspectives emphasized by <strong>Saussure</strong>:</p>
      <ul>
        <li><strong>Synchronic Study <span class="hu">(Szinkrón vizsgálat)</span>:</strong> Examines language as a functioning system at a <mark>single point in time</mark> <span class="hu">(egyetlen adott időpontban / keresztmetszetben)</span> — as if "frozen at one moment" — without asking how it historically evolved. Explains <em>how</em> a language works right now.</li>
        <li><strong>Diachronic Study <span class="hu">(Diakrón / történeti vizsgálat)</span>:</strong> Traces language as a continuous process of change <mark>across history</mark> <span class="hu">(történeti hosszmetszetben)</span> — examining how sounds, words, and grammatical structures evolve over centuries. Explains <em>why</em> a language came to look the way it does and hints at future changes.</li>
      </ul>

      <div class="ex-box">
        <div class="ex-box-label">💡 Professor's Examples — Synchrony vs. Diachrony</div>
        <ul>
          <li><strong>Synchronic undertaking:</strong> Writing a grammatical description of <em>present-day English</em> as spoken right now (or describing Elizabethan English solely within Shakespeare's own moment).</li>
          <li><strong>Diachronic undertaking:</strong> Tracing step-by-step how <em>Old English</em> <span class="hu">(óangol)</span> gradually lost case endings, shifted its vowels, and evolved into <em>present-day Modern English</em>.</li>
        </ul>
      </div>

      <div class="tip-box">
        <div class="tip-box-label">⚠️ Exam Tip — Saussure's Methodological Warning</div>
        <p>Highlight <strong>Saussure's rule</strong>: synchrony and diachrony are <em>equally legitimate and important</em>, but they <strong>must never be confused</strong>! To understand how chess works at a given move (synchrony), you look at the current board configuration, not the history of previous moves — just as speakers operate present-day English without knowing Old English etymology.</p>
      </div>
    `,
    oralScript: [
      {
        time: "0:00 – 1:15",
        title: "1. Language as a System: Functions & Three Subsystems",
        speech: `
          <p>In modern linguistics, language is defined as an organized system of signs <span class="hu">(jelrendszer)</span> that fulfills two closely connected human purposes: first, cognition <span class="hu">(kogníció / gondolkodás)</span> — allowing us to form, structure, and clarify thoughts — and second, communication <span class="hu">(kommunikáció)</span> — allowing us to interact and share ideas with others. We call language a system rather than a random pile of words because all of its components are tightly interconnected <span class="hu">(egymással összefüggenek)</span> and operate together.</p>
          <p>Specifically, linguists recognize three interlocking subsystems <span class="hu">(egymásba kapcsolódó alrendszer)</span> within language, each investigated by its own branch of linguistics. First, the phonological system <span class="hu">(fonológiai alrendszer)</span>, studied by phonology, determines the distinctive sound shape of meaningful units. Second, the lexical system <span class="hu">(lexikai alrendszer)</span>, studied by lexicology, comprises the entire vocabulary of the language — both individual words and stable word combinations <span class="hu">(állandósult szókapcsolatok)</span>. Third, the grammatical system <span class="hu">(grammatikai alrendszer)</span>, studied by morphology and syntax, governs how words are inflected and combined into phrases, clauses, and complete sentences.</p>
        `
      },
      {
        time: "1:15 – 2:45",
        title: "2. Language vs. Speech (Baudouin de Courtenay & Saussure)",
        speech: `
          <p>Viewing language systematically leads directly to one of the most foundational distinctions in our entire discipline: the contrast between language <span class="hu">(nyelv)</span> and speech <span class="hu">(beszéd)</span>. This distinction was clarified at the end of the nineteenth and beginning of the twentieth century by pioneers including the Polish-Russian linguist Jan Baudouin de Courtenay and, most famously, Ferdinand de Saussure.</p>
          <p>In its narrow theoretical sense, language refers to the abstract system of signs and rules <span class="hu">(elvont jel- és szabályrendszer)</span> shared collectively by an entire speech community <span class="hu">(nyelvközösség)</span>: its inventory of phonemes, morphemes, words, word-groups, and the regularities governing their combination. Speech, by contrast, is the concrete, actual use of that abstract system in real-life communication. Speech encompasses both the physical or written acts of producing language and the specific utterances <span class="hu">(konkrét megnyilatkozások)</span> — spoken conversations or written texts — that result. To put it concisely, language is the underlying collective blueprint, whereas speech is that system put into active practice. Neither can exist without the other: speech is only intelligible because of the shared system of language, and language lives and evolves through millions of daily acts of speech.</p>
        `
      },
      {
        time: "2:45 – 4:00",
        title: "3. Synchronic vs. Diachronic Perspectives (with Examples)",
        speech: `
          <p>This systematic conception of language connects directly to two complementary ways of studying language in relation to time: synchronic <span class="hu">(szinkrón)</span> analysis and diachronic <span class="hu">(diakrón)</span> analysis. A synchronic study examines a language as a self-contained, functioning system at one single point in time <span class="hu">(egyetlen időpontban)</span>, completely setting aside how it evolved historically. As the lecture illustrates, writing a grammatical description of present-day English as it functions right now is a classic synchronic undertaking <span class="hu">(vállalkozás)</span> — treating the language system as frozen at a single moment.</p>
          <p>A diachronic study, on the other hand, traces how sounds, vocabulary, and grammatical structures change across history <span class="hu">(történeti változásban)</span>. For example, investigating how Old English <span class="hu">(óangol)</span> gradually lost most of its inflectional endings, underwent major vowel shifts, and developed into the Modern English spoken today is a diachronic investigation.</p>
        `
      },
      {
        time: "4:00 – 5:00",
        title: "4. Saussure's Methodological Principle & Synthesis",
        speech: `
          <p>Ferdinand de Saussure argued forcefully that while synchrony and diachrony are equally legitimate <span class="hu">(jogos)</span> and scientifically vital, linguists must never confuse the two perspectives. Before Saussure, nineteenth-century scholars often assumed that the only scientific way to study language was historically.</p>
          <p>Saussure demonstrated that a native speaker does not need to know the history of Old English in order to use present-day English as a working system — therefore, synchronic analysis must describe internal relationships at a given stage on their own terms. Modern linguistics still rests firmly on this balance: synchronic analysis explains how a language operates as an integrated system right now, whereas diachronic analysis explains why it came to look the way it does today and offers valuable clues about how it may continue changing in the future.</p>
        `
      }
    ],
    followUpQuestions: [
      {
        q: "How does Saussure's 'language vs. speech' distinction relate to Chomsky's 'competence vs. performance'?",
        a: "Both distinctions separate an underlying abstract rule system from concrete, real-world utterances. The subtle difference is social versus psychological focus: Saussure viewed 'language' (langue) primarily as a collective social institution shared across an entire speech community, whereas Chomsky defined 'competence' psychologically as the internal mental grammar stored inside an individual speaker's brain."
      },
      {
        q: "Does 'synchronic linguistics' always mean studying a contemporary, living language spoken today?",
        a: "Not necessarily! 'Synchronic' simply means analyzing a language system at one single slice in time without tracing historical change. Describing the grammatical system of Classical Latin in 50 BC or Old English in the year 900 AD at that single historical moment is still a synchronic study, whereas comparing 900 AD English to 1500 AD English is diachronic."
      },
      {
        q: "Why are all three subsystems (phonological, lexical, and grammatical) essential for language to work?",
        a: "Without the phonological subsystem, abstract ideas would have no perceivable physical or distinctive sound shapes; without the lexical subsystem, we would have no vocabulary items naming concepts and objects; and without the grammatical subsystem, we could only utter isolated words rather than combining them into structured propositions and sentences."
      }
    ],
    vocab: [
      { en: "cognition", hu: "kogníció (gondolkodás, megismerés)", note: "A nyelv egyik alapfunkciója a kommunikáció mellett: a gondolatok megformálása." },
      { en: "interlocking subsystems", hu: "egymásba kapcsolódó alrendszerek", note: "A fonológiai, a lexikai és a grammatikai alrendszer szoros együttműködése." },
      { en: "stable word combinations", hu: "állandósult szókapcsolatok", note: "A lexikai alrendszer részei az egyedi szavak mellett (pl. idiómák, kollokációk)." },
      { en: "language vs. speech", hu: "nyelv és beszéd (langue és parole)", note: "Baudouin de Courtenay és Saussure alapvető kettőssége: elvont közösségi rendszer vs. konkrét megnyilatkozás." },
      { en: "speech community", hu: "nyelvközösség", note: "Az ugyanazon nyelvi jel- és szabályrendszert közösen birtokló beszélők közössége." },
      { en: "utterance", hu: "megnyilatkozás", note: "A beszéd (speech) konkrét, elhangzott vagy leírt egyedi terméke." },
      { en: "synchronic study", hu: "szinkrón nyelvvizsgálat", note: "A nyelvi rendszer működésének leírása egyetlen adott időpontban (időbeli keresztmetszet)." },
      { en: "diachronic study", hu: "diakrón (történeti) nyelvvizsgálat", note: "A nyelvi elemek és szerkezetek történeti változásának vizsgálata (időbeli hosszmetszet)." },
      { en: "Old English", hu: "óangol nyelv", note: "Az angol nyelv legkorábbi történeti korszaka (~450–1150), a diakrón vizsgálat klasszikus példája." },
      { en: "Jan Baudouin de Courtenay", hu: "Jan Baudouin de Courtenay", note: "Lengyel–orosz nyelvész, aki Saussure mellett tisztázta a nyelv és beszéd (valamint a fonéma) fogalmát." }
    ]
  },

  /* ==========================================================================
     QUESTION 1.7 — HIERARCHICAL STRUCTURING OF THE LANGUAGE SYSTEM
     ========================================================================== */
  {
    id: "t1-q7",
    topicId: "topic-1",
    topicBadge: "Topic 1",
    topicTitle: "Topic 1: The Study of Language and Grammar",
    topicHuTitle: "1. Témakör: A nyelv és a nyelvtan tanulmányozása",
    qNum: "1.7",
    title: "7. Hierarchical Structuring of the Language System",
    huTitle: "A nyelvi rendszer hierarchikus felépítése",
    source: "Lecture 1.pdf • Section 7 (p. 6)",
    summary: "A felelet bemutatja a nyelvi rendszer 5 egymásra épülő hierarchikus szintjét alulról felfelé: a fonémikus szintet (jelentés nélküli, megkülönböztető szerepű fonéma: bad/bed, pork/fork), a morfémikus szintet (legkisebb jelentéses egység: rosy -y, comes -s), a lexémikus szintet (szó mint legkisebb megnevező/nominatív egység), a szintaktikai szintet (mondat mint kommunikatív jel) és a szövegszintet (strukturális vs. funkcionális definíció: 'Fire!', 'Help!').",
    keyPoints: [
      "Hierarchy principle + crucial caveat: higher units built from lower ones, NOT mechanical stacking — each level has unique functional properties",
      "Level 1 — Phonemic level (phoneme): NOT a sign (carries no meaning); purely differential function (minimal pairs: bad/bed, pork/fork)",
      "Level 2 — Morphemic level (morpheme): smallest meaningful part of a word (-y in rosy, -s in comes)",
      "Level 3 — Lexemic level (word): smallest naming / nominative unit designating things, qualities, or relations",
      "Levels 4 & 5 — Syntactic level (sentence = complete communicative sign) & Textual level (structural vs. functional text: 'Fire!', 'Help!')"
    ],
    notesHtml: `
      <div class="def-box">
        <div class="def-box-label">📘 Key Principle — Hierarchical Organization (Not Mechanical Stacking!)</div>
        <p>Modern linguistics models language as a system organized into a <mark>hierarchy of levels</mark> <span class="hu">(szintek hierarchiája)</span>, where units at each level are constructed out of units from the level immediately below. However, this is <strong>not merely mechanical stacking</strong> <span class="hu">(nem pusztán mechanikus egymásra rakosgatás)</span> of smaller blocks into bigger ones: <mark>each level possesses its own distinct functional properties</mark> <span class="hu">(minden szintnek saját, egyedi funkcionális tulajdonságai vannak)</span>, which is how linguists distinguish the levels in the first place.</p>
      </div>

      <div class="diagram-card">
        <div class="diagram-title">🏛️ The 5 Hierarchical Levels of the Language System (Top → Bottom &amp; Bottom → Top)</div>
        <div class="hierarchy-stack">
          <div class="h-level">
            <span class="h-level-name">5. Textual Level — Unit: Text <span class="hu">(Szöveg)</span></span>
            <span class="h-level-desc">Topmost communicative unit: sequence of thematically linked sentences (structurally) OR even one word performing a full communicative act (<span class="ling-ex">"Fire!"</span>, <span class="ling-ex">"Help!"</span>).</span>
          </div>
          <div class="h-level">
            <span class="h-level-name">4. Syntactic Level — Unit: Sentence <span class="hu">(Mondat)</span></span>
            <span class="h-level-desc">Complete linguistic sign performing a genuine <strong>communicative function</strong> — transmitting a message from speaker to hearer.</span>
          </div>
          <div class="h-level">
            <span class="h-level-name">3. Lexemic Level — Unit: Word / Lexeme <span class="hu">(Szó / Lexéma)</span></span>
            <span class="h-level-desc">Built of one or more morphemes; the smallest <strong>naming (nominative)</strong> unit designating objects, qualities, or relations.</span>
          </div>
          <div class="h-level">
            <span class="h-level-name">2. Morphemic Level — Unit: Morpheme <span class="hu">(Morféma)</span></span>
            <span class="h-level-desc">Smallest <strong>meaningful</strong> piece of a word (first bilateral sign level!), e.g., <span class="ling-ex">-y</span> in <span class="ling-ex">rosy</span> or <span class="ling-ex">-s</span> in <span class="ling-ex">comes</span>.</span>
          </div>
          <div class="h-level">
            <span class="h-level-name">1. Phonemic Level — Unit: Phoneme <span class="hu">(Fonéma)</span></span>
            <span class="h-level-desc"><strong>NOT a sign</strong> (no meaning of its own!); purely <strong>differential</strong> function keeping words apart (<span class="ling-ex">bad / bed</span>, <span class="ling-ex">pork / fork</span>).</span>
          </div>
        </div>
      </div>

      <h4>Detailed Breakdown of All 5 Levels &amp; Their Functions</h4>
      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>Level (Bottom → Up)</th>
              <th>Basic Unit</th>
              <th>Is It a Sign?</th>
              <th>Distinctive Function &amp; Professor's Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Phonemic Level</strong><br><span class="hu">(Fonémikus szint)</span></td>
              <td><mark>Phoneme</mark><br><span class="hu">(Fonéma)</span></td>
              <td><strong>No!</strong> (Has sound, zero meaning)</td>
              <td><strong>Purely differential function</strong> <span class="hu">(megkülönböztető szerep)</span>: distinguishes one morpheme/word from another. Examples: <span class="ling-ex">bad</span> vs. <span class="ling-ex">bed</span>; <span class="ling-ex">pork</span> vs. <span class="ling-ex">fork</span>.</td>
            </tr>
            <tr>
              <td><strong>2. Morphemic Level</strong><br><span class="hu">(Morfémikus szint)</span></td>
              <td><mark>Morpheme</mark><br><span class="hu">(Morféma)</span></td>
              <td><strong>Yes</strong> (Minimal sign inside words)</td>
              <td><strong>Significative / word-building &amp; grammatical function</strong>: smallest meaningful piece of a word, built of one or more phonemes. Examples: <span class="ling-ex">-y</span> in <span class="ling-ex">rosy</span>; <span class="ling-ex">-s</span> in <span class="ling-ex">comes</span>.</td>
            </tr>
            <tr>
              <td><strong>3. Lexemic Level</strong><br><span class="hu">(Lexémikus szint)</span></td>
              <td><mark>Word</mark><br><span class="hu">(Szó)</span></td>
              <td><strong>Yes</strong> (Independent naming sign)</td>
              <td><strong>Nominative (naming) function</strong> <span class="hu">(megnevező funkció)</span>: smallest unit independently designating <span class="hu">(megnevező)</span> things, qualities, or relations.</td>
            </tr>
            <tr>
              <td><strong>4. Syntactic Level</strong><br><span class="hu">(Szintaktikai szint)</span></td>
              <td><mark>Sentence</mark><br><span class="hu">(Mondat)</span></td>
              <td><strong>Yes</strong> (Complete predicative sign)</td>
              <td><strong>Communicative function</strong> <span class="hu">(kommunikatív funkció)</span>: does not merely name something, but transmits a piece of information from speaker to hearer.</td>
            </tr>
            <tr>
              <td><strong>5. Textual Level</strong><br><span class="hu">(Szövegszint)</span></td>
              <td><mark>Text</mark><br><span class="hu">(Szöveg)</span></td>
              <td><strong>Yes</strong> (Topmost macro-sign)</td>
              <td><strong>Macro-communicative discourse function</strong>: structurally a sequence of thematically connected sentences; functionally even one word in context (<span class="ling-ex">"Fire!"</span>, <span class="ling-ex">"Help!"</span>).</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="ex-box">
        <div class="ex-box-label">💡 Professor's Crucial Examples — Explain Every One!</div>
        <ul>
          <li><strong>Minimal pairs at the Phonemic Level:</strong> <span class="ling-ex">bad</span> vs. <span class="ling-ex">bed</span> (contrasting vowels <code>/æ/</code> vs. <code>/e/</code>) and <span class="ling-ex">pork</span> vs. <span class="ling-ex">fork</span> (contrasting consonants <code>/p/</code> vs. <code>/f/</code>) are kept apart solely by a single contrasting phoneme, even though <code>/p/</code> or <code>/f/</code> alone means nothing.</li>
          <li><strong>Single-phoneme Morphemes:</strong> In <span class="ling-ex">rosy</span>, the derivational suffix <span class="ling-ex">-y</span> (a single vowel phoneme <code>/i/</code>) carries the meaning 'having the quality of roses'; in <span class="ling-ex">comes</span>, the inflectional suffix <span class="ling-ex">-s</span> (<code>/z/</code>) carries grammatical meaning ('3rd person singular present tense').</li>
          <li><strong>Structural vs. Functional Definition of Text:</strong> Structurally, a text is a sequence of well-formed, thematically connected <span class="hu">(tematikusan összekapcsolódó)</span> sentences depicting a broader stretch of reality. Functionally, however, a single exclaimed word like <span class="ling-ex">"Fire!"</span> or <span class="ling-ex">"Help!"</span> counts as a complete <strong>text</strong> because in its situational context it performs a complete communicative act on its own!</li>
        </ul>
      </div>

      <div class="tip-box">
        <div class="tip-box-label">⚠️ Exam Tip — Two Favorite Examiner Traps!</div>
        <p><strong>Trap 1:</strong> "Are phonemes linguistic signs?" → <strong>NO!</strong> A sign must pair form AND meaning; phonemes have no meaning of their own, only a <em>differential</em> job. Morphemes are the first meaningful units.<br>
        <strong>Trap 2:</strong> "Is the sentence the highest unit of the hierarchy?" → <strong>NO!</strong> The <strong>textual level (text)</strong> sits above the syntactic level, and you MUST give both its <em>structural</em> and <em>functional</em> definitions (<span class="ling-ex">"Fire!" / "Help!"</span>).</p>
      </div>
    `,
    oralScript: [
      {
        time: "0:00 – 1:15",
        title: "1. Principle of Hierarchy & Functional Distinctness",
        speech: `
          <p>Modern linguistics views language not as a flat list of items, but as a structured system of signs organized into a strict hierarchy of levels <span class="hu">(szintek hierarchiája)</span>. The general structural principle is straightforward: units at any given level are built out of units from the level immediately below it. Thus, morphemes are constructed out of phonemes, words are constructed out of morphemes, sentences are formed out of words and phrases, and texts are built out of sentences.</p>
          <p>However, the lecture highlights one vital warning right at the start: it would be a serious mistake to imagine this hierarchy simply as mechanically stacking <span class="hu">(mechanikus egymásra rakosgatás)</span> smaller building blocks into larger ones, like identical bricks in a wall. Instead, every single level possesses its own qualitatively distinct functional properties <span class="hu">(eltérő funkcionális tulajdonságok)</span>, and it is precisely this difference in function that enables linguists to tell the five levels apart.</p>
        `
      },
      {
        time: "1:15 – 2:45",
        title: "2. Lower Levels: Phonemic, Morphemic & Lexemic",
        speech: `
          <p>Starting at the very bottom of the hierarchy sits the phonemic level <span class="hu">(fonémikus szint)</span>, whose basic unit is the phoneme <span class="hu">(fonéma)</span>. Crucially, phonemes are not linguistic signs in themselves, because a single phoneme carries no meaning of its own. Instead, a phoneme's job is purely differential <span class="hu">(tisztán megkülönböztető)</span>: it distinguishes one morpheme or word from another. For instance, the English words <span class="ling-ex">bad</span> and <span class="ling-ex">bed</span>, or <span class="ling-ex">pork</span> and <span class="ling-ex">fork</span>, are kept apart solely by a single contrasting phoneme.</p>
          <p>Moving one step up, we reach the morphemic level <span class="hu">(morfémikus szint)</span>, whose unit is the morpheme <span class="hu">(morféma)</span> — the smallest meaningful piece of a word, and thus the lowest unit that actually pairs form with meaning. A morpheme can consist of a short sequence of phonemes or even a single phoneme, such as the adjective-forming suffix <span class="ling-ex">-y</span> in <span class="ling-ex">rosy</span> or the third-person singular inflection <span class="ling-ex">-s</span> in <span class="ling-ex">comes</span>. Above morphemes lies the lexemic level <span class="hu">(lexémikus szint)</span>, whose central unit is the word <span class="hu">(szó)</span>. Built from one or more morphemes, the word serves as the smallest naming, or nominative, unit <span class="hu">(legkisebb megnevező egység)</span> of language, independently designating objects, qualities, actions, or relations in the world.</p>
        `
      },
      {
        time: "2:45 – 4:00",
        title: "3. Upper Levels: Syntactic (Sentence) & Textual (Text)",
        speech: `
          <p>Rising above individual words, we enter the syntactic level <span class="hu">(szintaktikai szint)</span>, whose central unit is the sentence <span class="hu">(mondat)</span>. Unlike an isolated word such as <span class="ling-ex">table</span> or <span class="ling-ex">running</span>, which merely names a concept, a sentence is a complete linguistic sign in its own right that performs a genuine communicative function <span class="hu">(valódi kommunikatív funkció)</span>: it predicates something about reality and transmits a complete piece of information from speaker to hearer.</p>
          <p>For a long time traditional grammar stopped at the sentence, yet in modern linguistics the sentence is not the topmost <span class="hu">(legfelső)</span> level of the hierarchy. That highest position belongs to the textual level <span class="hu">(szövegszint)</span>, whose unit is the text <span class="hu">(szöveg)</span>. As our lecture explains, a text can be defined from two complementary angles. From a structural point of view <span class="hu">(szerkezeti szempontból)</span>, a text is a sequence of well-formed, thematically connected <span class="hu">(tematikusan összekapcsolódó)</span> sentences that together represent a broader stretch of reality than any single sentence could capture alone.</p>
        `
      },
      {
        time: "4:00 – 5:00",
        title: "4. Functional Definition of Text ('Fire!', 'Help!') & Summary",
        speech: `
          <p>From a functional point of view <span class="hu">(funkcionális szempontból)</span>, however, what defines a text is not sheer length, but communicative completeness <span class="hu">(kommunikatív teljesség)</span>. Even a single word can qualify as an entire text whenever it performs a complete communicative act on its own in context. That is why a lone urgent exclamation <span class="hu">(felkiáltás)</span> such as <span class="ling-ex">"Fire!"</span> or <span class="ling-ex">"Help!"</span> stands as a full text in an emergency situation — the surrounding physical context supplies everything needed to make the message whole.</p>
          <p>To sum up, the hierarchical structure of language takes us seamlessly across five functionally distinct levels: from meaningless differential phonemes (<span class="ling-ex">pork</span> versus <span class="ling-ex">fork</span>), through minimal meaningful morphemes (<span class="ling-ex">-y</span> in <span class="ling-ex">rosy</span>), naming words, and information-transmitting sentences, all the way up to coherent texts in real human communication.</p>
        `
      }
    ],
    followUpQuestions: [
      {
        q: "Why do linguists say that phonemes are NOT signs, whereas morphemes are?",
        a: "By Saussure's definition, every linguistic sign must unite two sides: a perceivable form (signifier) and a concept or meaning (signified). A phoneme like /p/ or /f/ in 'pork' versus 'fork' has no meaning of its own — its function is purely differential, keeping words apart. A morpheme like '-y' in 'rosy' or '-s' in 'comes' is the lowest unit that carries its own lexical or grammatical meaning."
      },
      {
        q: "What is the functional difference between a word (at the lexemic level) and a sentence (at the syntactic level)?",
        a: "A word has a nominative (naming) function: it labels or designates an entity, quality, or action (like 'dog' or 'bark'), without asserting anything true or false or conveying a complete message. A sentence performs a genuine communicative function by linking units into a proposition ('The dog is barking outside') that transmits a complete piece of information from speaker to hearer."
      },
      {
        q: "How can a single word like 'Fire!' simultaneously relate to multiple levels of the linguistic hierarchy?",
        a: "As a dictionary unit built of phonemes /faɪə/, 'fire' is a morpheme and a lexeme (word) naming a physical phenomenon. When shouted aloud in an emergency ('Fire!'), however, it functions as a one-word elliptical sentence and, from a functional viewpoint, as a complete text, because supported by situational context it accomplishes an entire communicative warning act on its own."
      }
    ],
    vocab: [
      { en: "hierarchy of levels", hu: "szintek hierarchiája", note: "A nyelvi rendszer egymásra épülő szintjei (fonémikus → morfémikus → lexémikus → szintaktikai → szövegszint)." },
      { en: "phonemic level", hu: "fonémikus szint", note: "A hierarchia legalsó szintje; alapegysége a jelentéssel nem bíró fonéma." },
      { en: "differential function", hu: "megkülönböztető (differenciáló) funkció", note: "A fonémák egyetlen feladata a morfémák és szavak egymástól való elkülönítése (bad/bed, pork/fork)." },
      { en: "morphemic level", hu: "morfémikus szint", note: "Második szint; alapegysége a morféma, a szó legkisebb jelentéses alkotóeleme." },
      { en: "lexemic level", hu: "lexémikus szint", note: "Harmadik szint; alapegysége a szó (lexéma)." },
      { en: "nominative (naming) unit", hu: "megnevező (nominatív) egység", note: "A szó alapfunkciója: dolgok, tulajdonságok, viszonyok önálló megnevezése." },
      { en: "syntactic level", hu: "szintaktikai (mondattani) szint", note: "Negyedik szint; alapegysége a kommunikatív funkciót betöltő mondat." },
      { en: "textual level", hu: "szövegszint", note: "A nyelvi hierarchia legfelső szintje; alapegysége a szöveg (text)." },
      { en: "thematically connected sentences", hu: "tematikusan összekapcsolódó mondatok", note: "A szöveg strukturális definíciója: tartalmilag összefüggő, jól formált mondatok sora." },
      { en: "complete communicative function", hu: "teljes kommunikatív funkció", note: "Funkcionális értelemben már egyetlen szó ('Fire!', 'Help!') is szöveg, ha önállóan teljes üzenetet közvetít." }
    ]
  }
);
