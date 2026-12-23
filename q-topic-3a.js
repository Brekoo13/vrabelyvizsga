/* ==========================================================================
   QUESTION BANK: TOPIC 3 (PART 1) — SYNTAX: PHRASES AND SENTENCES
   Source: Lectures 4-6.pdf (Theme 4, with connections to Lectures 1-5)
   ========================================================================== */

window.EXAM_QUESTIONS = window.EXAM_QUESTIONS || [];

window.EXAM_QUESTIONS.push(
  // ========================================================================
  // 3A.1 — DEFINITION OF A SENTENCE
  // ========================================================================
  {
    id: "t3a-q1",
    topicId: "topic-3a",
    topicBadge: "Topic 3 (Part 1)",
    topicTitle: "Topic 3 (Part 1): Syntax — Phrases and Sentences",
    topicHuTitle: "3. Témakör (1. rész): Szintaxis — Frázisok és mondatok szerkezete",
    qNum: "3A.1",
    title: "1. Definition of a Sentence",
    huTitle: "A mondat definíciója, határai (írás vs. hanglejtés) és végtelen bővíthetősége",
    source: "Lectures 4-6.pdf • Theme 4",
    summary:
      "Ez a felelet bemutatja a szintaxis görög eredetét és célját, a mondatok végtelen bővíthetőségét (rekurzió), a mondat pontos kommunikatív definícióját (kijelentés, felszólítás, kérdés), valamint az írásbeli (nagybetű–írásjel) és szóbeli (hanglejtés/intonáció) mondathatárok különbségét a professzor példáival.",
    keyPoints: [
      "Etymology & task of syntax: Greek 'a putting together'; linear order vs. generative rule systems",
      "Infinite creativity of sentences: recursive expansion ('The cat chased the mouse that ate the cheese...')",
      "Core communicative definition of a sentence + 3 communicative acts (statement, command, question)",
      "Marking sentence boundaries: capitalization & punctuation in writing vs. intonation contours in speech",
      "Sentence vs. word-group distinction: finite verbs, predication, and complete acts of communication"
    ],
    notesHtml: `
      <h4>1. What Is Syntax and Why Are Sentences Infinite?</h4>
      <p>
        <strong>Syntax <span class="hu">(szintaxis / mondattan)</span></strong> is the branch of linguistics concerned with how words are arranged <span class="hu">(elrendezve)</span> into phrases <span class="hu">(frázisokba / szószerkezetekbe)</span> and sentences. The term itself comes from the <strong>Greek</strong> word meaning <em>“a putting together”</em> <span class="hu">(összeillesztés / egymás mellé helyezés)</span>.
      </p>
      <ul>
        <li><strong>Earlier approaches <span class="hu">(korábbi megközelítések)</span>:</strong> Focused mainly on describing the linear <em>“arrangement”</em> <span class="hu">(lineáris sorrend)</span> in which elements appear in a sentence.</li>
        <li><strong>Modern (generative) approaches <span class="hu">(modern generatív megközelítés)</span>:</strong> Shift the focus to the <strong>underlying mental rule system <span class="hu">(mögöttes szabályrendszer)</span></strong> that fluent speakers use to produce and understand novel sentences without hesitation <span class="hu">(habozás nélkül)</span>.</li>
      </ul>

      <div class="ex-box">
        <div class="ex-box-label">💡 Professor's Example — Infinite Number of Sentences (Recursion)</div>
        <p>
          In principle <span class="hu">(elvileg)</span>, the sentences of any human language are <strong>infinite in number <span class="hu">(végtelen számúak)</span></strong>. No speaker has memorized <span class="hu">(memorizálta)</span> all possible sentences, because any sentence can be extended without a natural stopping point <span class="hu">(természetes megállási pont nélkül)</span>:
        </p>
        <ul>
          <li><span class="ling-ex">The cat chased the mouse.</span></li>
          <li><span class="ling-ex">The cat chased the mouse that ate the cheese.</span></li>
          <li><span class="ling-ex">The cat chased the mouse that ate the cheese that came from the cow...</span> (and so on infinitely!).</li>
        </ul>
      </div>

      <h4>2. Exact Definition of a Sentence & Communicative Functions</h4>
      <div class="def-box">
        <div class="def-box-label">📘 Key Definition: Sentence</div>
        <p>
          A <strong>sentence <span class="hu">(mondat)</span></strong> is defined as the <strong>smallest linguistic unit capable of performing an act of communication <span class="hu">(kommunikációs aktus végrehajtására képes legkisebb nyelvi egység)</span> and conveying a complete piece of information <span class="hu">(teljes információegység közvetítése)</span></strong>.
        </p>
      </div>

      <p>
        Sentences allow speakers to carry out fundamental communicative acts <span class="hu">(kommunikációs műveletek)</span>:
      </p>
      <ul>
        <li><strong>Making statements <span class="hu">(kijelentések)</span>:</strong> <span class="ling-ex">London is the capital of the UK.</span></li>
        <li><strong>Giving commands or requests <span class="hu">(parancsok vagy kérések)</span>:</strong> <span class="ling-ex">Wash your hands before eating.</span></li>
        <li><strong>Asking questions <span class="hu">(kérdések)</span>:</strong> <span class="ling-ex">Have you ever been to Paris?</span></li>
      </ul>

      <h4>3. Sentence Boundaries: Writing vs. Speech (Intonation)</h4>
      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>Medium <span class="hu">(Közeg)</span></th>
              <th>Boundary Marker <span class="hu">(Határjelölő)</span></th>
              <th>Key Mechanism <span class="hu">(Működési elv)</span></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Writing <span class="hu">(Írás)</span></strong></td>
              <td>Initial capital letter → closing punctuation mark <span class="hu">(kezdő nagybetű → záró írásjel)</span></td>
              <td>Visual convention <span class="hu">(írásbeli konvenció)</span>: full stop (<code>.</code>), question mark (<code>?</code>), or exclamation mark (<code>!</code>).</td>
            </tr>
            <tr>
              <td><strong>Speech <span class="hu">(Beszéd)</span></strong></td>
              <td><strong>Intonation <span class="hu">(hanglejtés / intonáció)</span></strong></td>
              <td>Prosodic contour <span class="hu">(prozódiai ív)</span> determines whether stretches with multiple <strong>finite verbs <span class="hu">(ragozott igealakok)</span></strong> form one sentence or two!</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="ex-box">
        <div class="ex-box-label">💡 Professor's Example — One Compound Sentence vs. Two Separate Sentences</div>
        <p>
          When an utterance <span class="hu">(megnyilatkozás)</span> contains more than one <strong>finite verb <span class="hu">(ragozott ige)</span></strong> (here: <em>was</em> and <em>filled</em>), <strong>intonation alone <span class="hu">(egyedül a hanglejtés)</span></strong> decides whether it counts as one sentence or two:
        </p>
        <ul>
          <li><strong>Single continuous intonation contour <span class="hu">(egyetlen folyamatos hanglejtésív)</span> → 1 compound sentence <span class="hu">(összetett mondat)</span>:</strong><br/>
            <span class="ling-ex">The class was over, the noisy children filled the corridors.</span></li>
          <li><strong>Two prosodically distinct contours <span class="hu">(prozódiailag elkülönülő ívek)</span> → 2 separate sentences:</strong><br/>
            <span class="ling-ex">The class was over. The noisy children filled the corridors.</span><br/>
            <em>Note:</em> Even when spoken as two separate sentences, they remain logically and syntactically connected <span class="hu">(logikailag és szintaktikailag összekapcsoltak)</span>!</li>
        </ul>
      </div>

      <h4>4. Deeper Connection: Sentence vs. Word-Group (Theme 4 & Theme 5)</h4>
      <div class="tip-box">
        <div class="tip-box-label">🎓 Exam Tip — How to Contrast a Sentence with a Word-Group</div>
        <p>
          To impress the examiner, connect Theme 4 with Theme 5: below the sentence level we find <strong>word-groups <span class="hu">(szószerkezetek)</span></strong> (e.g., <span class="ling-ex">a week of heavy reading</span>). Unlike a sentence, a word-group merely names a concept — it <strong>performs no act of communication</strong>, lacks <strong>predication <span class="hu">(predikáció / állítmányi viszony)</span></strong>, and carries <strong>no sentence intonation</strong> of its own until it is built into a full sentence around a finite predicate (<span class="ling-ex">A week of heavy reading had passed since that evening</span>).
        </p>
      </div>
    `,
    oralScript: [
      {
        time: "0:00 – 1:15",
        title: "1. Introduction: Etymology of Syntax & Infinite Creativity",
        speech: `
          <p>To define what a sentence is, I would first like to place the concept within the wider field of <strong>syntax</strong> <span class="hu">(mondattan)</span>. Syntax is the branch of linguistics <span class="hu">(nyelvészet ága)</span> that investigates how words are combined and arranged <span class="hu">(elrendezve)</span> into larger phrases and sentences. Etymologically <span class="hu">(etimológiailag)</span>, the word <em>syntax</em> comes from Ancient Greek and literally means “a putting together” <span class="hu">(összeillesztés)</span>.</p>
          <p>Why is syntax such a central area of linguistics? Because it is very easy to prove that the sentences of any human language are, in principle <span class="hu">(elvileg)</span>, <strong>infinite in number</strong> <span class="hu">(végtelen számúak)</span>. Consider the simple sentence <em>The cat chased the mouse</em>. We can easily expand it to <em>The cat chased the mouse that ate the cheese</em>, and then expand it again to <em>The cat chased the mouse that ate the cheese that came from the cow</em>, and so on without any natural stopping point <span class="hu">(megállási pont)</span>. Obviously, no human speaker has memorized <span class="hu">(bemagolta)</span> a fixed list of all these sentences, yet any fluent speaker can produce and understand them without hesitation <span class="hu">(habozás nélkül)</span>.</p>
        `
      },
      {
        time: "1:15 – 2:45",
        title: "2. Core Communicative Definition & Functions of a Sentence",
        speech: `
          <p>Historically, earlier approaches to syntax concentrated mostly on describing the surface, linear arrangement <span class="hu">(lineáris elrendezés)</span> of words—staying close to the Greek root meaning “putting together.” However, modern approaches shift the focus toward the underlying mental rule system <span class="hu">(mögöttes mentális szabályrendszer)</span> that allows speakers to actively generate <span class="hu">(generálni / létrehozni)</span> sentences.</p>
          <p>Within this framework, how do we define a <strong>sentence</strong>? According to our lecture material, a sentence is <strong>the smallest linguistic unit capable of performing an act of communication <span class="hu">(kommunikációs aktus végrehajtására képes legkisebb nyelvi egység)</span> and conveying a complete piece of information <span class="hu">(teljes információ közvetítése)</span></strong>. Unlike isolated words or phrases, which merely label concepts, a sentence does communicative work in real life. Specifically, sentences allow us to perform three basic communicative functions: first, we can make <strong>statements</strong> <span class="hu">(kijelentések)</span>, such as <em>London is the capital of the UK</em>; second, we can give <strong>commands or requests</strong> <span class="hu">(parancsok vagy kérések)</span>, such as <em>Wash your hands before eating</em>; and third, we can ask <strong>questions</strong> <span class="hu">(kérdések)</span>, such as <em>Have you ever been to Paris?</em>.</p>
        `
      },
      {
        time: "2:45 – 4:00",
        title: "3. Sentence Boundaries in Writing vs. Speech (Intonation)",
        speech: `
          <p>An essential question in linguistics is how we recognize the boundaries <span class="hu">(határok)</span> of a sentence—where one sentence ends and the next begins. This depends heavily on whether we look at writing or spoken language. In <strong>writing</strong>, a sentence is conventionally <span class="hu">(hagyományosan / konvencionálisan)</span> marked as a string of words running from an initial capital letter <span class="hu">(kezdő nagybetű)</span> to a closing punctuation mark <span class="hu">(záró írásjel)</span>, such as a full stop, question mark, or exclamation mark.</p>
          <p>In <strong>speech</strong>, however, there are no capital letters or punctuation marks; the spoken equivalent is <strong>intonation</strong> <span class="hu">(hanglejtés)</span>. Intonation becomes especially decisive <span class="hu">(döntő jelentőségű)</span> in stretches of speech that contain more than one <strong>finite verb</strong> <span class="hu">(ragozott igealak)</span>, because intonation alone can determine whether that stretch counts as one single sentence or two separate sentences. Take the professor's example: <em>The class was over, the noisy children filled the corridors</em>. If we pronounce this under a single continuous intonation contour <span class="hu">(egyetlen folyamatos hanglejtésívvel)</span>, it functions as <strong>one compound sentence</strong> <span class="hu">(egy összetett mondat)</span>. By contrast, if we introduce a falling boundary tone and say, <em>The class was over. The noisy children filled the corridors</em>, we produce <strong>two separate sentences</strong> that are prosodically distinct <span class="hu">(prozódiailag elkülönültek)</span>, even though they remain logically and syntactically connected.</p>
        `
      },
      {
        time: "4:00 – 5:00",
        title: "4. Deeper Syntactic Connections: Sentences vs. Word-Groups",
        speech: `
          <p>Finally, we can deepen this definition by contrasting sentences with lower-level units on the grammatical hierarchy, namely <strong>word-groups</strong> <span class="hu">(szószerkezetek)</span> or phrases. As we also learn in the syntax lectures, a word-group like <em>an interesting book</em> or <em>a week of heavy reading</em> combines notional words <span class="hu">(fogalomszavak)</span>, but it is not a sentence because it carries no sentence intonation and performs no act of communication on its own.</p>
          <p>To become a genuine sentence, words must be organized around a <strong>predicative bond</strong> <span class="hu">(predikatív / állítmányi kapcsolat)</span>—typically linking a subject and a finite verbal predicate <span class="hu">(ragozott igei állítmány)</span>—so that the structure reflects a complete real or imagined situation <span class="hu">(elképzelt szituáció)</span>. Even in imperative sentences <span class="hu">(felszólító mondatok)</span> like <em>Wash your hands before eating</em>, where the subject <em>you</em> is left unexpressed, the finite verb anchors the clause. In sum, a sentence is defined simultaneously by its communicative completeness, its prosodic or punctuation boundaries, and its finite grammatical structure.</p>
        `
      }
    ],
    followUpQuestions: [
      {
        q: "How does a word-group (or phrase) differ from a sentence?",
        a: "A word-group, such as 'a sleepless night' or 'near London', is a combination of words below the sentence level that names an entity, quality, or circumstance, but it performs no complete act of communication and has no sentence intonation. A sentence, by contrast, contains predication (anchored by a finite verb) and conveys a complete piece of information—such as a statement, command, or question."
      },
      {
        q: "Can a single clause without an explicit subject still count as a sentence in English?",
        a: "Yes! Imperative sentences that express commands or requests—such as the lecture example 'Wash your hands before eating'—typically leave the second-person subject ('you') unexpressed. Because they still contain a finite verbal predicate, carry complete sentence intonation, and perform a clear communicative act, they are fully grammatical sentences."
      },
      {
        q: "What feature of human language allows sentences like 'The cat chased the mouse that ate the cheese...' to be extended infinitely?",
        a: "This property is called recursion—the ability to embed a syntactic structure (here, a relative clause or noun phrase) inside another structure of the same type repeatedly. Thanks to recursion and our productive mental rule system, speakers can create and understand an infinite number of sentences using a finite vocabulary and a finite set of rules."
      }
    ],
    vocab: [
      { en: "syntax", hu: "szintaxis / mondattan", note: "Görög 'összeillesztés'; a szavak frázisokká és mondatokká rendezésének tudománya." },
      { en: "act of communication", hu: "kommunikációs aktus", note: "A mondat alapfunkciója: kijelentés, kérdés vagy felszólítás végrehajtása." },
      { en: "to convey information", hu: "információt közvetíteni", note: "A mondat teljes gondolati egységet ad át a hallgatónak." },
      { en: "infinite in number", hu: "végtelen számú", note: "A nyelv mondatainak száma elvileg végtelen a rekurzív bővíthetőség miatt." },
      { en: "intonation contour", hu: "hanglejtésív / intonációs ív", note: "Beszédben ez jelöli a mondathatárt a nagybetű és az írásjel helyett." },
      { en: "finite verb", hu: "ragozott (véges) igealak", note: "Személyben, számban és időben meghatározott ige (pl. 'was', 'filled')." },
      { en: "compound sentence", hu: "mellérendelő összetett mondat", note: "Egyetlen folyamatos hanglejtésív alatt kimondott több tagmondatos egység." },
      { en: "prosodically distinct", hu: "prozódiailag (hangzásilag) elkülönülő", note: "Külön mondathangsúllyal és lezáró hanglejtéssel kiejtett egységek." },
      { en: "linear arrangement", hu: "lineáris elrendezés / szórend", note: "A szavak egymás utáni felszíni sorrendje, amire a korai mondattan fókuszált." },
      { en: "underlying rule system", hu: "mögöttes szabályrendszer", note: "Az a mentális nyelvtan, amellyel a beszélők új mondatokat generálnak." }
    ]
  },

  // ========================================================================
  // 3A.2 — SYNTACTIC RULES (GENERATIVE GRAMMAR, DEEP/SURFACE, AMBIGUITY, TREES)
  // ========================================================================
  {
    id: "t3a-q2",
    topicId: "topic-3a",
    topicBadge: "Topic 3 (Part 1)",
    topicTitle: "Topic 3 (Part 1): Syntax — Phrases and Sentences",
    topicHuTitle: "3. Témakör (1. rész): Szintaxis — Frázisok és mondatok szerkezete",
    qNum: "3A.2",
    title: "2. Syntactic Rules (Generative Grammar, Deep & Surface Structure, Structural Ambiguity, Tree Diagrams)",
    huTitle: "Szintaktikai szabályok: generatív nyelvtan, mély- és felszíni szerkezet, szerkezeti kétértelműség és ágrajzok",
    source: "Lectures 4-6.pdf • Theme 4",
    summary:
      "Ez a komplex felelet végigvezet az „all and only” kritériumon (*near tree vs. near a tree), a generatív nyelvtan alapelvén, a mélyszerkezet és felszíni szerkezet különbségén (Charlie broke the window), a szerkezeti és lexikális kétértelműségen (Annie... with an umbrella, Groucho Marx elefántos vicce, grown another foot), végül pedig az ágrajzok (tree diagrams) és a szintaktikai jelölések rendszerén.",
    keyPoints: [
      "The 'all and only' criterion: refining PP → Prep + N (*near tree) to PP → Prep + NP (near London, with you, near a tree)",
      "Generative grammar: finite rules generating infinite structures + explaining two core syntactic puzzles",
      "Deep structure vs. Surface structure: one deep structure yielding active, passive, cleft, and interrogative surfaces",
      "Structural ambiguity vs. Lexical ambiguity: Annie's umbrella, Groucho Marx's pajamas joke, and 'grown another foot'",
      "Tree diagrams & notation: downward hierarchical branching, category abbreviations, and symbols (→, (), {})"
    ],
    notesHtml: `
      <h4>1. What a Syntactic Rule Must Achieve: The “All and Only” Criterion</h4>
      <div class="def-box">
        <div class="def-box-label">📘 Key Definition: The “All and Only” Criterion</div>
        <p>
          Syntactic rules must satisfy the <strong>“all and only” criterion <span class="hu">(„mindent és csakis azt” kritérium)</span></strong>: they must account for <strong>all</strong> of the grammatically well-formed <span class="hu">(nyelvtanilag jól formált)</span> phrases and sentences of a language, and <strong>only</strong> those—never generating ungrammatical strings <span class="hu">(nyelvtanilag helytelen sorok)</span> (marked with an asterisk <code>*</code>).
        </p>
      </div>

      <div class="ex-box">
        <div class="ex-box-label">💡 Professor's Example — Testing & Refining the Prepositional Phrase Rule</div>
        <ul>
          <li><strong>Failed Attempt #1 (<code>Preposition + Noun</code>):</strong> Works for <span class="ling-ex">near London</span>, <em>but</em> mechanically generates ungrammatical strings like <span class="ling-ex">*near tree</span> and <span class="ling-ex">*with dog</span>! Thus it fails the “all and only” test.</li>
          <li><strong>Refined Rule (<code>Preposition + Noun Phrase</code>):</strong> A preposition must be followed by a full <strong>noun phrase (NP)</strong>—which may be a proper noun (<span class="ling-ex">London</span>), a pronoun (<span class="ling-ex">you</span>), or an article + noun (<span class="ling-ex">a tree, the dog</span>).</li>
          <li><strong>Result:</strong> Correctly generates <span class="ling-ex">near London</span>, <span class="ling-ex">with you</span>, <span class="ling-ex">near a tree</span>, and <span class="ling-ex">with the dog</span>, without producing anything ill-formed <span class="hu">(hibás szerkezetű)</span>!</li>
        </ul>
      </div>

      <h4>2. Generative Grammar, Deep Structure & Surface Structure</h4>
      <div class="def-box">
        <div class="def-box-label">📘 Key Definitions: Generative Grammar, Deep & Surface Structure</div>
        <p>
          • <strong>Generative grammar <span class="hu">(generatív nyelvtan)</span>:</strong> A grammar consisting of a <strong>small, finite set of rules <span class="hu">(kis, véges szabálykészlet)</span></strong> capable of actively generating a potentially <strong>infinite number</strong> of well-formed sentence structures (inspired by Noam Chomsky).<br/>
          • <strong>Surface structure <span class="hu">(felszíni szerkezet)</span>:</strong> The particular, actual syntactic form <span class="hu">(tényleges szintaktikai forma)</span> each individual English sentence takes in speech or writing.<br/>
          • <strong>Deep structure <span class="hu">(mélyszerkezet)</span>:</strong> An abstract underlying level of structural organization <span class="hu">(absztrakt mögöttes szerkezeti szint)</span> containing the basic conceptual components (roughly <code>Noun Phrase + Verb + Noun Phrase</code>) and participant roles.
        </p>
      </div>

      <p>
        A good generative grammar must solve <strong>two opposite puzzles <span class="hu">(két ellentétes rejtvény)</span></strong>:
      </p>
      <ol>
        <li>How sentences that look very <strong>different on the surface</strong> can be closely related underneath (<strong>1 Deep Structure → Multiple Surface Structures</strong>).</li>
        <li>How sentences that look <strong>identical on the surface</strong> can have completely different underlying meanings (<strong>2 Deep Structures → 1 Surface Structure</strong>).</li>
      </ol>

      <div class="ex-box">
        <div class="ex-box-label">💡 Puzzle 1 Example — One Deep Structure, Four Surface Structures</div>
        <p>
          All four sentences below share the <strong>same abstract deep structure</strong> (<code>NP [Charlie] + V [break] + NP [the window]</code>), even though their surface structures foreground <span class="hu">(előtérbe helyeznek)</span> different elements:
        </p>
        <ul>
          <li><strong>Active <span class="hu">(cselekvő)</span>:</strong> <span class="ling-ex">Charlie broke the window.</span> (foregrounds what Charlie did)</li>
          <li><strong>Passive <span class="hu">(szenvedő)</span>:</strong> <span class="ling-ex">The window was broken by Charlie.</span> (foregrounds the window and what happened to it)</li>
          <li><strong>Cleft sentence <span class="hu">(hasított kiemelő mondat)</span>:</strong> <span class="ling-ex">It was Charlie who broke the window.</span></li>
          <li><strong>Yes/No passive question <span class="hu">(eldöntendő kérdés)</span>:</strong> <span class="ling-ex">Was the window broken by Charlie?</span></li>
        </ul>
      </div>

      <h4>3. Structural Ambiguity vs. Lexical Ambiguity</h4>
      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>Type of Ambiguity</th>
              <th>Cause <span class="hu">(Kiváltó ok)</span></th>
              <th>Professor's Examples from Lecture 4</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Structural Ambiguity <span class="hu">(Szerkezeti kétértelműség)</span></strong></td>
              <td><strong>Two distinct deep structures</strong> collapse <span class="hu">(összeomlanak / egybeesnek)</span> into <strong>one identical surface string</strong> of words (different constituent grouping).</td>
              <td>
                1. <span class="ling-ex">Annie bumped into a man with an umbrella.</span><br/>
                • Reading A: Annie was carrying the umbrella when she bumped into a man (<code>PP</code> attaches to <code>VP</code>).<br/>
                • Reading B: The man she bumped into had an umbrella (<code>PP</code> attaches inside <code>NP</code>).<br/><br/>
                2. <strong>Groucho Marx's joke:</strong> <span class="ling-ex">“I once shot an elephant in my pajamas. How he got into my pajamas I'll never know.”</span><br/>
                • Ordinary reading: I shot an elephant <em>while I was wearing my pajamas</em>.<br/>
                • Joke reading: I shot an elephant <em>that was inside my pajamas</em>!
              </td>
            </tr>
            <tr>
              <td><strong>Lexical Ambiguity <span class="hu">(Lexikális / szókincsi kétértelműség)</span></strong></td>
              <td>A <strong>single word</strong> (homonym/polyseme) has more than one dictionary meaning, while syntactic structure stays the same.</td>
              <td>
                <span class="ling-ex">Their child has grown another foot.</span><br/>
                • Meaning 1: <em>foot</em> = a body part <span class="hu">(testrész: lábfej)</span>.<br/>
                • Meaning 2: <em>foot</em> = a unit of measurement <span class="hu">(hosszmérték: ~30,48 cm)</span>.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>4. Representing Structure: Tree Diagrams & Syntactic Symbols</h4>
      <p>
        A <strong>tree diagram <span class="hu">(ágrajz)</span></strong> visually represents <strong>hierarchical structure <span class="hu">(hierarchikus szerkezet)</span></strong>, showing how larger <strong>constituents <span class="hu">(összetevők)</span></strong> branch downward <span class="hu">(lefelé ágaznak el)</span> into smaller ones. It contains the exact same information as labeled bracketing <span class="hu">(címkézett zárójelezés)</span>, but makes higher vs. lower levels of analysis (e.g., the phrase level <code>NP</code> vs. the word level <code>N</code>) clear at a glance <span class="hu">(egy pillantásra)</span>.
      </p>

      <ul>
        <li><strong>Core Category Abbreviations:</strong> <code>S</code> (sentence), <code>NP</code> (noun phrase), <code>VP</code> (verb phrase), <code>PP</code> (prepositional phrase), <code>N</code> (noun), <code>Art</code> (article), <code>V</code> (verb), <code>Prep</code> (preposition), <code>Adj</code> (adjective), <code>Adv</code> (adverb), <code>Pro</code> (pronoun), <code>PN</code> (proper noun).</li>
        <li><strong>Arrow <code>→</code> (“consists of” / “rewrites as” <span class="hu">[„ebből áll” / „átíródik mint”]</span>):</strong> <code>NP → Art N</code> (<span class="ling-ex">the dog</span>).</li>
        <li><strong>Round brackets <code>( )</code> (optional constituent <span class="hu">[fakultatív / választható elem]</span>):</strong> <code>NP → Art (Adj) N</code> generates <span class="ling-ex">the dog</span>, <span class="ling-ex">the small dog</span>, <span class="ling-ex">a cat</span>, <span class="ling-ex">a big cat</span>.</li>
        <li><strong>Curly brackets <code>{ }</code> (choice of exactly one alternative <span class="hu">[kötelező választás pontosan egy elem közül]</span>):</strong> <code>NP → {Art (Adj) N, Pro, PN}</code>.</li>
      </ul>

      <div class="diagram-card">
        <div class="diagram-title">🌳 Tree Diagram: Hierarchical Constituency of “A dog followed the boy”</div>
        <div class="syntax-tree">
          <div class="tree-node">
            <span class="node-tag">S</span>
            <div class="tree-children">
              <div class="tree-node">
                <span class="node-tag">NP</span>
                <div class="tree-children">
                  <div class="tree-node"><span class="node-tag">Art</span><span class="node-word">A</span></div>
                  <div class="tree-node"><span class="node-tag">N</span><span class="node-word">dog</span></div>
                </div>
              </div>
              <div class="tree-node">
                <span class="node-tag">VP</span>
                <div class="tree-children">
                  <div class="tree-node"><span class="node-tag">V</span><span class="node-word">followed</span></div>
                  <div class="tree-node">
                    <span class="node-tag">NP</span>
                    <div class="tree-children">
                      <div class="tree-node"><span class="node-tag">Art</span><span class="node-word">the</span></div>
                      <div class="tree-node"><span class="node-tag">N</span><span class="node-word">boy</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
    oralScript: [
      {
        time: "0:00 – 1:15",
        title: "1. The 'All and Only' Criterion & Generative Grammar",
        speech: `
          <p>When linguists formulate <span class="hu">(megfogalmaznak)</span> syntactic rules for a language, their primary goal is to satisfy the <strong>“all and only” criterion</strong> <span class="hu">(„mindent és csakis azt” kritérium)</span>. This means our rules must account for <strong>all</strong> of the grammatically well-formed <span class="hu">(nyelvtanilag helyes)</span> phrases and sentences, and <strong>only</strong> those—never producing ungrammatical strings <span class="hu">(helytelen szekvenciák)</span>, which we mark with an asterisk <span class="hu">(csillaggal)</span>.</p>
          <p>To illustrate this, imagine an informal first rule for English prepositional phrases <span class="hu">(elöljárószós szerkezetek)</span> stating that a preposition is simply followed by a noun, as in <em>near London</em>. Mechanically applying this rule fails the “all and only” test because it also produces ungrammatical phrases like <em>*near tree</em> and <em>*with dog</em>. We must refine <span class="hu">(finomítani)</span> the rule: a preposition is followed by a full <strong>noun phrase</strong>—whether a proper noun like <em>London</em>, a pronoun like <em>you</em>, or an article plus a noun like <em>a tree</em>. This revised rule generates <em>near London</em>, <em>with you</em>, <em>near a tree</em>, and <em>with the dog</em>, and nothing ill-formed. A grammar built from a small, finite set of rules capable of actively producing a potentially infinite number of well-formed structures is called a <strong>generative grammar</strong> <span class="hu">(generatív nyelvtan)</span>.</p>
        `
      },
      {
        time: "1:15 – 2:45",
        title: "2. Deep Structure vs. Surface Structure",
        speech: `
          <p>Beyond generating grammatical strings, a generative grammar must explain two fascinating puzzles: first, how sentences that look very different on the surface can be closely related underneath; and second, how one single surface sentence can hide two completely different meanings. To explain the first puzzle, linguists distinguish between <strong>surface structure</strong> <span class="hu">(felszíni szerkezet)</span> and <strong>deep structure</strong> <span class="hu">(mélyszerkezet)</span>.</p>
          <p>Consider the active sentence <em>Charlie broke the window</em>, which foregrounds <span class="hu">(előtérbe helyezi)</span> what Charlie did, and the passive sentence <em>The window was broken by Charlie</em>, which foregrounds the window. Their actual spoken or written forms differ—that is a difference in <strong>surface structure</strong>. Underneath, however, at an abstract level called <strong>deep structure</strong>, both share the exact same core components—roughly <code>Noun Phrase + Verb + Noun Phrase</code>—and the same participant roles <span class="hu">(szereplői viszonyok)</span>. In fact, that single deep structure can also surface as the cleft sentence <span class="hu">(hasított mondat)</span> <em>It was Charlie who broke the window</em>, or the question <em>Was the window broken by Charlie?</em>.</p>
        `
      },
      {
        time: "2:45 – 4:00",
        title: "3. Structural Ambiguity vs. Lexical Ambiguity",
        speech: `
          <p>The reverse situation—where two distinct deep structures collapse <span class="hu">(egybeesnek)</span> into one identical surface structure—creates <strong>structural ambiguity</strong> <span class="hu">(szerkezeti kétértelműség)</span>. For example, <em>Annie bumped into a man with an umbrella</em> has two underlying interpretations: either Annie herself was carrying the umbrella when she bumped into a man, or she bumped into a man who was carrying an umbrella.</p>
          <p>The comedian Groucho Marx built a famous joke on this exact mechanism: <em>“I once shot an elephant in my pajamas. How he got into my pajamas I'll never know.”</em> Here, the ordinary deep structure means “I shot an elephant while wearing my pajamas,” whereas the joke forces the second deep structure: “I shot an elephant that was inside my pajamas.” Importantly, we must distinguish structural ambiguity from <strong>lexical ambiguity</strong> <span class="hu">(szókincsi kétértelműség)</span>, which arises when a single word has multiple meanings, as in <em>Their child has grown another foot</em>, where <em>foot</em> means either a body part or a twelve-inch unit of measurement <span class="hu">(mértékegység)</span>.</p>
        `
      },
      {
        time: "4:00 – 5:00",
        title: "4. Tree Diagrams and Syntactic Notation",
        speech: `
          <p>Finally, to represent hierarchical organization <span class="hu">(hierarchikus felépítés)</span> clearly, linguists use <strong>tree diagrams</strong> <span class="hu">(ágrajzok)</span> whose branches grow downward <span class="hu">(lefelé ágaznak)</span> from larger constituents to smaller ones. A sentence <code>S</code> splits into a noun phrase <code>NP</code> and a verb phrase <code>VP</code>, and <code>NP</code> splits further into an article <code>Art</code> and a noun <code>N</code>, showing different levels of analysis much more clearly than labeled bracketing <span class="hu">(zárójelezés)</span>.</p>
          <p>Alongside category labels like <code>S</code>, <code>NP</code>, <code>VP</code>, <code>PP</code>, <code>Art</code>, <code>Adj</code>, <code>Adv</code>, <code>Pro</code>, and <code>PN</code>, we rely on three key symbols. First, the <strong>arrow</strong> (<code>→</code>) means “consists of” or “rewrites as,” as in <code>NP → Art N</code>. Second, <strong>round brackets</strong> mark an optional constituent <span class="hu">(választható elem)</span>: <code>NP → Art (Adj) N</code> generates both <em>the dog</em> and <em>the small dog</em>. Third, <strong>curly brackets</strong> indicate that exactly one alternative must be chosen <span class="hu">(kötelező választás)</span>: <code>NP → {Art (Adj) N, Pro, PN}</code> compactly captures all three ways to build a noun phrase.</p>
        `
      }
    ],
    followUpQuestions: [
      {
        q: "How would a tree diagram disambiguate 'Annie bumped into a man with an umbrella'?",
        a: "In a tree diagram, the two meanings correspond to two different attachment sites for the prepositional phrase 'with an umbrella'. If 'with an umbrella' branches directly from the Verb Phrase (VP) alongside 'bumped into a man', it modifies the action of bumping, meaning Annie used or held the umbrella. If 'with an umbrella' branches inside the object Noun Phrase ('a man with an umbrella'), it modifies 'a man', meaning the man had the umbrella."
      },
      {
        q: "Why is labeled bracketing less convenient than a tree diagram even though both show the same structure?",
        a: "Both labeled bracketing and tree diagrams represent the exact same hierarchical constituent relationships. However, when brackets are nested linearly on one line, it becomes visually difficult to see which constituents sit at higher phrase levels (like NP or VP) versus lower word levels (like Art or N), whereas a downward-branching tree makes every hierarchical level visible at a glance."
      },
      {
        q: "What does the asterisk (*) mean in syntactic analysis, and why is it essential?",
        a: "In linguistics, an asterisk placed before an expression—such as '*near tree' or '*with dog'—indicates that the string is ungrammatical or ill-formed according to native speakers' competence. Testing ungrammatical strings is essential for verifying the 'only' half of the 'all and only' criterion, ensuring our rules do not overgenerate impossible structures."
      }
    ],
    vocab: [
      { en: "all and only criterion", hu: "„mindent és csakis azt” kritérium", note: "A szabályoknak minden helyes mondatot le kell vezetniük, és egyetlen helytelent sem." },
      { en: "ungrammatical string (*)", hu: "nyelvtanilag helytelen sor", note: "Csillaggal (*) jelöljük, pl. *near tree, *with dog." },
      { en: "generative grammar", hu: "generatív nyelvtan", note: "Véges számú szabályból végtelen számú helyes mondatot létrehozó nyelvtan." },
      { en: "deep structure", hu: "mélyszerkezet", note: "A mondat absztrakt, mögöttes szerkezeti és jelentésbeli reprezentációja." },
      { en: "surface structure", hu: "felszíni szerkezet", note: "Az adott mondat konkrét kimondott vagy leírt szintaktikai alakja (pl. aktív vs. passzív)." },
      { en: "structural ambiguity", hu: "szerkezeti kétértelműség", note: "Egyetlen felszíni mondat mögött két eltérő mélyszerkezet áll (pl. Groucho Marx vicce)." },
      { en: "lexical ambiguity", hu: "lexikális (szókincsi) kétértelműség", note: "Egyetlen többjelentésű szó okozza a kétértelműséget (pl. foot = lábfej / láb mértékegység)." },
      { en: "tree diagram", hu: "ágrajz", note: "A mondat hierarchikus összetevőit lefelé ágazva ábrázoló szintaktikai gráf." },
      { en: "constituent", hu: "összetevő / alkotóelem", note: "A mondat szerkezeti egysége, amely egy magasabb csomópontból ágazik le." },
      { en: "optional constituent ( )", hu: "fakultatív (választható) összetevő", note: "Kerek zárójel jelöli a szabályban: pl. (Adj) a the (small) dog szerkezetben." },
      { en: "curly brackets { }", hu: "kapcsos zárójel", note: "Egymást kizáró alternatívák közüli kötelező választást jelöl (pontosan egyet kell választani)." }
    ]
  },

  // ========================================================================
  // 3A.3 — PHRASE STRUCTURE RULES
  // ========================================================================
  {
    id: "t3a-q3",
    topicId: "topic-3a",
    topicBadge: "Topic 3 (Part 1)",
    topicTitle: "Topic 3 (Part 1): Syntax — Phrases and Sentences",
    topicHuTitle: "3. Témakör (1. rész): Szintaxis — Frázisok és mondatok szerkezete",
    qNum: "3A.3",
    title: "3. Phrase Structure Rules",
    huTitle: "Frázisstruktúra-szabályok (PS-szabályok, jelölések és mondatépítés)",
    source: "Lectures 4-6.pdf • Theme 4",
    summary:
      "Ez a felelet részletesen elmagyarázza a frázisstruktúra-szabályok (PS-szabályok) definícióját, kapcsolatát az ágrajzokkal, a teljes jelölésrendszert (→, (), {}, kategória-rövidítések), majd sorról sorra elemzi az előadás négy alapszabályát (S, NP, VP, PP) és a rekurzív mondatépítés mechanizmusát.",
    keyPoints: [
      "Definition of Phrase Structure (PS) rules & dynamic equivalence with static tree diagrams",
      "Complete syntactic notation toolkit: category labels + rewrite arrow (→), round brackets (), curly brackets {}",
      "Step-by-step analysis of the 4 core English PS rules: S → NP VP, NP → {Art (Adj) N, Pro, PN}, VP → V NP (PP) (Adv), PP → Prep NP",
      "Satisfying 'all and only' & enabling recursion (NP inside VP and PP; PP inside VP)",
      "Limitations of pure PS rules: abstract structural templates needing lexical rules & movement rules"
    ],
    notesHtml: `
      <h4>1. Definition & Role of Phrase Structure Rules</h4>
      <div class="def-box">
        <div class="def-box-label">📘 Key Definition: Phrase Structure Rules</div>
        <p>
          <strong>Phrase structure rules <span class="hu">(frázisstruktúra-szabályok / PS-szabályok)</span></strong> are general generative rules each stating that <strong>the structure of a phrase of a specific type consists of one or more constituents <span class="hu">(összetevőkből áll)</span> in a particular order <span class="hu">(meghatározott sorrendben)</span></strong>.
        </p>
      </div>

      <p>
        <strong>Connection to Tree Diagrams:</strong> While a tree diagram displays the hierarchy of <em>one particular</em> sentence visually, a tree diagram is really a compact record <span class="hu">(tömör lenyomata)</span> of general phrase structure rules. Instead of treating every tree as unique, PS rules give us the <strong>dynamic recipe <span class="hu">(dinamikus recept)</span></strong> capable of generating thousands of well-formed trees!
      </p>

      <h4>2. Complete Notational System Used in PS Rules</h4>
      <ul>
        <li><strong>Phrase-level categories <span class="hu">(frázisszintű kategóriák)</span>:</strong> <code>S</code> (Sentence), <code>NP</code> (Noun Phrase), <code>VP</code> (Verb Phrase), <code>PP</code> (Prepositional Phrase).</li>
        <li><strong>Word-level categories <span class="hu">(szófaji kategóriák)</span>:</strong> <code>N</code> (Noun), <code>Art</code> (Article), <code>Adj</code> (Adjective), <code>Pro</code> (Pronoun), <code>PN</code> (Proper Noun), <code>V</code> (Verb), <code>Prep</code> (Preposition), <code>Adv</code> (Adverb).</li>
        <li><strong>Rewrite arrow <code>→</code>:</strong> Means <em>“consists of”</em> or <em>“rewrites as”</em> <span class="hu">(„ebből áll” / „átíródik mint”)</span>.</li>
        <li><strong>Round brackets <code>( )</code>:</strong> Mark an <strong>optional constituent <span class="hu">(elhagyható / fakultatív elem)</span></strong>.</li>
        <li><strong>Curly brackets <code>{ }</code>:</strong> Mark a <strong>choice among mutually exclusive alternatives <span class="hu">(egymást kizáró alternatívák)</span></strong>—<em>exactly one</em> must be chosen, never all three together!</li>
      </ul>

      <h4>3. The Core English Phrase Structure Rule Fragment (Lecture 4)</h4>
      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>PS Rule</th>
              <th>Exact Linguistic Reading</th>
              <th>Examples Generated</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>S → NP VP</code></td>
              <td>A sentence consists of a noun phrase followed by a verb phrase.</td>
              <td><span class="ling-ex">[A dog]<sub>NP</sub> [followed the boy]<sub>VP</sub></span></td>
            </tr>
            <tr>
              <td><code>NP → {Art (Adj) N, Pro, PN}</code></td>
              <td>A noun phrase consists of <em>either</em> an article + optional adjective + noun, <em>or</em> a pronoun, <em>or</em> a proper noun.</td>
              <td><span class="ling-ex">the dog, the small dog, a big cat</span> (<code>Art (Adj) N</code>); <span class="ling-ex">you, it</span> (<code>Pro</code>); <span class="ling-ex">Mary, London</span> (<code>PN</code>)</td>
            </tr>
            <tr>
              <td><code>VP → V NP (PP) (Adv)</code></td>
              <td>A verb phrase consists of a verb, a noun phrase, an optional prepositional phrase, and an optional adverb.</td>
              <td><span class="ling-ex">saw the dog</span>; <span class="ling-ex">followed the boy near London</span>; <span class="ling-ex">helped Mary with you yesterday</span></td>
            </tr>
            <tr>
              <td><code>PP → Prep NP</code></td>
              <td>A prepositional phrase consists of a preposition followed by a full noun phrase.</td>
              <td><span class="ling-ex">near London, with you, near a tree, with the dog</span> (blocks <span class="ling-ex">*near tree, *with dog</span>!)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="diagram-card">
        <div class="diagram-title">🌳 Visual Tree Generated by All 4 PS Rules: “Mary saw the small dog near London”</div>
        <div class="syntax-tree">
          <div class="tree-node">
            <span class="node-tag">S</span>
            <div class="tree-children">
              <div class="tree-node">
                <span class="node-tag">NP</span>
                <div class="tree-children">
                  <div class="tree-node"><span class="node-tag">PN</span><span class="node-word">Mary</span></div>
                </div>
              </div>
              <div class="tree-node">
                <span class="node-tag">VP</span>
                <div class="tree-children">
                  <div class="tree-node"><span class="node-tag">V</span><span class="node-word">saw</span></div>
                  <div class="tree-node">
                    <span class="node-tag">NP</span>
                    <div class="tree-children">
                      <div class="tree-node"><span class="node-tag">Art</span><span class="node-word">the</span></div>
                      <div class="tree-node"><span class="node-tag">Adj</span><span class="node-word">small</span></div>
                      <div class="tree-node"><span class="node-tag">N</span><span class="node-word">dog</span></div>
                    </div>
                  </div>
                  <div class="tree-node">
                    <span class="node-tag">PP</span>
                    <div class="tree-children">
                      <div class="tree-node"><span class="node-tag">Prep</span><span class="node-word">near</span></div>
                      <div class="tree-node">
                        <span class="node-tag">NP</span>
                        <div class="tree-children">
                          <div class="tree-node"><span class="node-tag">PN</span><span class="node-word">London</span></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <h4>4. Why Even This Small Fragment Is So Powerful (and Where Its Limits Lie)</h4>
      <div class="tip-box">
        <div class="tip-box-label">🎓 Exam Tip — Economy, Recursion, and the Next Two Rule Types</div>
        <p>
          1. <strong>Economy & Mutual Feeding <span class="hu">(gazdaságosság és egymásba épülés)</span>:</strong> Notice how <code>NP</code> is defined once, yet reused in <em>three</em> places: as Subject under <code>S</code>, as Object under <code>VP</code>, and as Prepositional Complement under <code>PP</code>!<br/>
          2. <strong>Simplified Fragment <span class="hu">(leegyszerűsített töredék)</span>:</strong> Of course, a complete grammar of English needs additional rules (e.g., intransitive verbs without an object NP, or relative clauses inside NP for infinite recursion).<br/>
          3. <strong>Abstract Skeletons Only:</strong> PS rules generate <strong>abstract structural slots <span class="hu">(absztrakt szerkezeti helyek)</span></strong> with a fixed declarative word order—so they must cooperate with <strong>lexical rules</strong> (to insert real words) and <strong>movement rules</strong> (to form questions and emphasis).
        </p>
      </div>
    `,
    oralScript: [
      {
        time: "0:00 – 1:15",
        title: "1. Definition of Phrase Structure Rules & Relation to Trees",
        speech: `
          <p>In generative syntax <span class="hu">(generatív mondattan)</span>, <strong>phrase structure rules</strong> <span class="hu">(frázisstruktúra-szabályok)</span> form the foundational engine that builds the hierarchical skeleton <span class="hu">(hierarchikus váz)</span> of sentences. By definition, a phrase structure rule states that a phrase of a given syntactic type consists of one or more constituents <span class="hu">(összetevőkből áll)</span> arranged in a particular linear order <span class="hu">(meghatározott sorrendben)</span>.</p>
          <p>The best way to understand phrase structure rules is to connect them to <strong>tree diagrams</strong> <span class="hu">(ágrajzok)</span>. When we draw a tree diagram for a specific sentence, we see how a sentence branches downward <span class="hu">(lefelé ágazik)</span> into smaller phrases and word categories. However, linguists do not want to treat every single tree diagram as an isolated drawing. Instead, a tree diagram is really a compact visual record <span class="hu">(tömör vizuális lenyomat)</span> of a small number of general phrase structure rules. If a tree diagram is the finished building, phrase structure rules are the architectural blueprint <span class="hu">(építészeti tervrajz)</span> capable of generating an unlimited number of well-formed trees while obeying the “all and only” criterion <span class="hu">(„mindent és csakis azt” elv)</span>.</p>
        `
      },
      {
        time: "1:15 – 2:45",
        title: "2. Syntactic Categories and Notational Symbols (→, (), {})",
        speech: `
          <p>To write phrase structure rules economically <span class="hu">(gazdaságosan)</span>, linguists rely on standard category abbreviations and three essential notational symbols <span class="hu">(jelölési szimbólumok)</span>. Our core labels distinguish phrase-level units—<code>S</code> for sentence, <code>NP</code> for noun phrase, <code>VP</code> for verb phrase, and <code>PP</code> for prepositional phrase—from word-level classes <span class="hu">(szófajok)</span> such as <code>N</code> (noun), <code>Art</code> (article), <code>Adj</code> (adjective), <code>Pro</code> (pronoun), <code>PN</code> (proper noun), <code>V</code> (verb), <code>Prep</code> (preposition), and <code>Adv</code> (adverb).</p>
          <p>The three operational symbols do most of the formal work. First, the <strong>arrow</strong> (<code>→</code>) means “consists of” or “rewrites as” <span class="hu">(„átíródik mint”)</span>; so <code>NP → Art N</code> states that a noun phrase like <em>the dog</em> consists of an article followed by a noun. Second, <strong>round brackets</strong> mark an optional constituent <span class="hu">(fakultatív elem)</span>: writing <code>NP → Art (Adj) N</code> allows us to insert an adjective optionally, generating <em>the dog</em>, <em>the small dog</em>, <em>a cat</em>, and <em>a big cat</em>. Third, <strong>curly brackets</strong> indicate a forced choice among alternatives <span class="hu">(kötelező választás alternatívák közül)</span>, where <em>exactly one</em> option must be selected—never a combination of all of them at once.</p>
        `
      },
      {
        time: "2:45 – 4:00",
        title: "3. Walkthrough of the Four Core English PS Rules",
        speech: `
          <p>In Lecture 4, our professor introduces a compact, four-rule fragment <span class="hu">(négy szabályból álló töredék)</span> of English phrase structure grammar that already generates a huge range of sentence patterns. The first rule is <code>S → NP VP</code>, stating that a basic English sentence consists of a noun phrase—typically functioning as subject—followed by a verb phrase functioning as predicate.</p>
          <p>The second rule expands the noun phrase using curly and round brackets together: <code>NP → {Art (Adj) N, Pro, PN}</code>. This single compact line captures the fact that a noun phrase can be an article-plus-noun combination like <em>a tree</em> or <em>the small dog</em>, a pronoun like <em>you</em> or <em>it</em>, or a proper noun like <em>Mary</em> or <em>London</em>. The third rule defines the verb phrase: <code>VP → V NP (PP) (Adv)</code>, meaning a transitive verb <span class="hu">(tranzitív / tárgyas ige)</span> is followed by an object noun phrase, plus an optional prepositional phrase and an optional adverb. Finally, the fourth rule is <code>PP → Prep NP</code>, stating that a prepositional phrase consists of a preposition followed by a full noun phrase, which neatly generates <em>near London</em>, <em>with you</em>, and <em>near a tree</em> while blocking ungrammatical strings like <em>*near tree</em> or <em>*with dog</em>.</p>
        `
      },
      {
        time: "4:00 – 5:00",
        title: "4. Structural Economy, Recursion, and Interactions with Other Rules",
        speech: `
          <p>What makes even this simplified fragment <span class="hu">(leegyszerűsített modell)</span> so impressive is how the rules feed into one another <span class="hu">(egymásba épülnek)</span>. Notice that we only define <code>NP</code> once, yet that single rule supplies the subject inside <code>S</code>, the direct object inside <code>VP</code>, and the prepositional object inside <code>PP</code>. When we expand a full grammar to allow a prepositional phrase or relative clause <span class="hu">(vonatkozó mellékmondat)</span> inside an <code>NP</code> as well, the rules become <strong>recursive</strong> <span class="hu">(rekurzívak)</span>, explaining how sentences can be extended infinitely.</p>
          <p>At the same time, we must remember the exact division of labor <span class="hu">(munkamegosztás)</span> in generative grammar. Phrase structure rules alone only produce abstract structural templates <span class="hu">(absztrakt szerkezeti sablonok)</span> with a fixed declarative word order. To turn those abstract slots into real English sentences like <em>A dog followed the boy</em>, we also need <strong>lexical rules</strong> to insert vocabulary, and to create questions like <em>Can you see it?</em>, we need <strong>movement rules</strong>.</p>
        `
      }
    ],
    followUpQuestions: [
      {
        q: "Why can't we write 'NP → (Art) (Adj) N (Pro) (PN)' using only round brackets instead of curly brackets?",
        a: "If we used only round brackets, every item would be independently optional, which would fail the 'all and only' criterion in two ways! First, if we chose multiple items together, it would generate ungrammatical combinations like '*the small dog you Mary'. Second, if we omitted the article before a singular countable noun without choosing Pro or PN, it would generate '*dog' in '*Dog followed boy'. Curly brackets '{Art (Adj) N, Pro, PN}' enforce choosing exactly one valid NP pathway."
      },
      {
        q: "What English verb types are NOT covered by the simplified rule 'VP → V NP (PP) (Adv)'?",
        a: "Because 'NP' is not in round brackets in 'VP → V NP (PP) (Adv)', every verb generated by this small fragment must take a direct object (like 'followed', 'helped', or 'saw'). A complete English phrase structure grammar would expand the VP rule with curly or round brackets to cover intransitive verbs like 'sleep' (which take no NP), ditransitive verbs like 'give' (which take two NPs), and linking verbs like 'be' or 'seem' (which take an adjective phrase)."
      },
      {
        q: "How do phrase structure rules enforce English word order?",
        a: "Phrase structure rules specify both immediate constituency (what elements belong to a phrase) and linear precedence (the exact left-to-right order in which those elements appear). For example, 'S → NP VP' and 'VP → V NP' enforce English Subject–Verb–Object (SVO) order, automatically ruling out SOV strings like '*Mary George helped' or VSO strings like '*Helped Mary George'."
      }
    ],
    vocab: [
      { en: "phrase structure rules (PS rules)", hu: "frázisstruktúra-szabályok", note: "Megadják, hogy egy adott frázistípus milyen összetevőkből és milyen sorrendben épül fel." },
      { en: "rewrites as (→)", hu: "átíródik mint / ebből áll", note: "A nyíl szimbólum jelentése a generatív szabályokban (pl. S → NP VP)." },
      { en: "mutually exclusive alternatives", hu: "egymást kizáró alternatívák", note: "A kapcsos zárójelben { } szereplő elemek közül pontosan egyet szabad és kell választani." },
      { en: "simplified fragment", hu: "leegyszerűsített nyelvtani töredék", note: "Az angol nyelvtan kicsinyített modellje, amely szemlélteti a generatív módszert." },
      { en: "abstract structural pattern", hu: "absztrakt szerkezeti minta / váz", note: "A PS-szabályok még konkrét szavak nélküli szófaji helyeket (slotokat) hoznak létre." },
      { en: "prepositional phrase (PP)", hu: "elöljárószós szerkezet", note: "Elöljárószóból és egy teljes főnévi csoportból áll: PP → Prep NP." },
      { en: "proper noun (PN)", hu: "tulajdonnév", note: "Önállóan is teljes főnévi frázist (NP) alkothat névelő nélkül (pl. Mary, George, London)." },
      { en: "recursion", hu: "rekurzió (önmagába ágyazódás)", note: "Amikor egy szabály kimenete újra tartalmazhatja ugyanazt a kategóriát (pl. NP a PP-ben, PP az NP-ben)." },
      { en: "fixed declarative word order", hu: "rögzített kijelentő szórend", note: "Az angol PS-szabályok alapértelmezett SVO (Alany–Állítmány–Tárgy) sorrendet generálnak." }
    ]
  },

  // ========================================================================
  // 3A.4 — LEXICAL RULES
  // ========================================================================
  {
    id: "t3a-q4",
    topicId: "topic-3a",
    topicBadge: "Topic 3 (Part 1)",
    topicTitle: "Topic 3 (Part 1): Syntax — Phrases and Sentences",
    topicHuTitle: "3. Témakör (1. rész): Szintaxis — Frázisok és mondatok szerkezete",
    qNum: "3A.4",
    title: "4. Lexical Rules",
    huTitle: "Lexikális behelyettesítési szabályok (a szókincs és a szintaxis kapcsolata)",
    source: "Lectures 4-6.pdf • Theme 4",
    summary:
      "Ez a felelet bemutatja, hogyan kapcsolják össze a lexikális szabályok az absztrakt frázisstruktúra-szabályokat az angol szókinccsel (lexikonnal). Tartalmazza az előadás összes lexikális szabályát (Mary, George, girl, dog, boy, followed, helped, saw), a belőlük generálható helyes mondatokat, valamint részletesen elemzi, miért zárja ki a rendszer a *Dog followed boy, *The helped you boy és *Mary George helped típusú hibás mondatokat.",
    keyPoints: [
      "Definition & function of lexical rules: bridging abstract syntactic slots and concrete vocabulary items",
      "The complete Lecture 4 minimal lexical rule set (PN, Art, N, Pro, V — plus Aux for movement)",
      "Step-by-step derivation of the professor's grammatical sentences ('A dog followed the boy', 'Mary helped George', etc.)",
      "Proving the 'all and only' criterion: why '*Dog followed boy', '*The helped you boy', and '*Mary George helped' are blocked",
      "Connections to morphology & word classes: open lexical classes vs. closed functional classes & subcategorization"
    ],
    notesHtml: `
      <h4>1. Why Do We Need Lexical Rules Alongside Phrase Structure Rules?</h4>
      <div class="def-box">
        <div class="def-box-label">📘 Key Definition: Lexical Rules</div>
        <p>
          While phrase structure rules alone only generate <strong>abstract structural patterns <span class="hu">(absztrakt szerkezeti mintákat)</span></strong> (like <code>Art + N + V + Art + N</code>), <strong>lexical rules <span class="hu">(lexikális behelyettesítési szabályok)</span></strong> specify <strong>which actual words <span class="hu">(mely tényleges szavak)</span></strong> from the language's vocabulary can rewrite (fill) each grammatical category slot <span class="hu">(nyelvtani kategóriahely)</span>.
        </p>
      </div>

      <p>
        In generative grammar, syntax and the mental dictionary (the <strong>lexicon <span class="hu">[mentális szótár / lexikon]</span></strong>) must work hand in hand:
      </p>
      <ul>
        <li><strong>Phrase Structure Rules</strong> build the branching tree down to word-class labels (pre-terminal nodes <span class="hu">[terminális előtti csomópontok]</span> like <code>PN</code>, <code>Art</code>, <code>N</code>, <code>Pro</code>, <code>V</code>).</li>
        <li><strong>Lexical Rules</strong> use curly brackets <code>{ }</code> to select concrete vocabulary items (terminal nodes <span class="hu">[terminális / végső szóelemek]</span>) for each label.</li>
      </ul>

      <h4>2. The Professor's Complete Minimal Lexical Rule Set (Lecture 4)</h4>
      <div class="ex-box">
        <div class="ex-box-label">💡 Exact Lexical Rules from Theme 4 (Section 7 & Section 8)</div>
        <ul>
          <li><code>PN → {Mary, George}</code> <em>(a proper noun rewrites as Mary or George)</em></li>
          <li><code>Art → {a, the}</code> <em>(an article rewrites as a or the)</em></li>
          <li><code>N → {girl, dog, boy}</code> <em>(a noun rewrites as girl, dog, or boy)</em></li>
          <li><code>Pro → {it, you}</code> <em>(a pronoun rewrites as it or you)</em></li>
          <li><code>V → {followed, helped, saw}</code> <em>(a verb rewrites as followed, helped, or saw)</em></li>
          <li><em>(Plus in Section 8 for modals: <code>Aux → {can, could, should, will, would}</code>)</em></li>
        </ul>
      </div>

      <h4>3. Grammatical Sentences Generated vs. Ungrammatical Strings Excluded</h4>
      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Professor's Examples</th>
              <th>Exact Rule Pathway / Reason Why Blocked</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>✅ Grammatical <span class="hu">(Helyes mondatok)</span></strong></td>
              <td>
                1. <span class="ling-ex">A dog followed the boy.</span><br/>
                2. <span class="ling-ex">Mary helped George.</span><br/>
                3. <span class="ling-ex">George saw the dog.</span><br/>
                4. <span class="ling-ex">The boy helped you.</span><br/>
                5. <span class="ling-ex">It followed Mary.</span><br/>
                6. <span class="ling-ex">You saw it.</span>
              </td>
              <td>
                • <code>[Art N]<sub>NP</sub> + [V [Art N]<sub>NP</sub>]<sub>VP</sub></code><br/>
                • <code>[PN]<sub>NP</sub> + [V [PN]<sub>NP</sub>]<sub>VP</sub></code><br/>
                • <code>[PN]<sub>NP</sub> + [V [Art N]<sub>NP</sub>]<sub>VP</sub></code><br/>
                • <code>[Art N]<sub>NP</sub> + [V [Pro]<sub>NP</sub>]<sub>VP</sub></code><br/>
                • <code>[Pro]<sub>NP</sub> + [V [PN]<sub>NP</sub>]<sub>VP</sub></code><br/>
                • <code>[Pro]<sub>NP</sub> + [V [Pro]<sub>NP</sub>]<sub>VP</sub></code>
              </td>
            </tr>
            <tr>
              <td><strong>❌ Ungrammatical #1 <span class="hu">(Helytelen #1)</span></strong></td>
              <td><span class="ling-ex">*Dog followed boy</span></td>
              <td>
                <code>dog</code> and <code>boy</code> belong to category <code>N</code> (common countable nouns), NOT <code>PN</code> or <code>Pro</code>. Under <code>NP → {Art (Adj) N, Pro, PN}</code>, choosing <code>N</code> <strong>obligatorily requires <span class="hu">(kötelezően megköveteli)</span></strong> an <code>Art</code>!
              </td>
            </tr>
            <tr>
              <td><strong>❌ Ungrammatical #2 <span class="hu">(Helytelen #2)</span></strong></td>
              <td><span class="ling-ex">*The helped you boy</span></td>
              <td>
                Violates category membership & slot order: <code>the</code> (<code>Art</code>) cannot stand alone as Subject <code>NP</code> before <code>helped</code> (<code>V</code>), and <code>boy</code> (<code>N</code>) cannot appear after an object <code>Pro</code> (<code>you</code>).
              </td>
            </tr>
            <tr>
              <td><strong>❌ Ungrammatical #3 <span class="hu">(Helytelen #3)</span></strong></td>
              <td><span class="ling-ex">*Mary George helped</span></td>
              <td>
                Even though every word is valid in the lexical rules (<code>PN + PN + V</code>), <code>VP → V NP</code> forces the verb <code>V</code> to precede its object <code>NP</code> (English is <strong>SVO</strong>, not SOV!).
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>4. Deeper Connections: Word Classes, Subcategorization & Selectional Restrictions</h4>
      <div class="tip-box">
        <div class="tip-box-label">🎓 Exam Tip — Connecting Lexical Rules to Morphology & Semantics</div>
        <p>
          • <strong>Open vs. Closed Classes (Lectures 2–3):</strong> Notice how lexical rules for <strong>functional categories <span class="hu">(funkciószók)</span></strong> like <code>Art → {a, the}</code> or <code>Pro → {it, you}</code> represent tiny, closed sets in real English, whereas rules for <strong>lexical categories <span class="hu">(tartalmas szófajok)</span></strong> like <code>N</code> and <code>V</code> represent open classes containing tens of thousands of words!<br/>
          • <strong>Refining Lexical Subcategories:</strong> Notice how smartly the professor chose <code>followed, helped, saw</code>—all three are past-tense <strong>transitive verbs <span class="hu">(tárgyas igék)</span></strong>, avoiding subject-verb agreement clashes (like <span class="ling-ex">*You helps Mary</span>) and matching <code>VP → V NP</code>. In a full grammar, lexical rules also specify <strong>subcategorization <span class="hu">(szubkategorizáció)</span></strong> (e.g., countable singular vs. plural/mass nouns; nominative <em>I/he/she</em> vs. objective <em>me/him/her</em>; notice <em>you</em> and <em>it</em> keep the same form in both subject and object position!).
        </p>
      </div>
    `,
    oralScript: [
      {
        time: "0:00 – 1:15",
        title: "1. Definition & Purpose of Lexical Rules in Generative Syntax",
        speech: `
          <p>In a generative grammar <span class="hu">(generatív nyelvtan)</span>, building well-formed sentences is a two-stage partnership <span class="hu">(kétszintű együttműködés)</span> between abstract sentence architecture and concrete vocabulary. As we saw with phrase structure rules <span class="hu">(frázisstruktúra-szabályok)</span>, formulas like <code>S → NP VP</code> and <code>VP → V NP</code> only generate <strong>abstract structural patterns</strong> <span class="hu">(absztrakt szerkezeti minták)</span>—empty grammatical slots waiting to be filled. To turn those abstract skeletons into actual spoken or written English sentences, we need a second type of rule called <strong>lexical rules</strong> <span class="hu">(lexikális szabályok)</span>.</p>
          <p>By definition, <strong>lexical rules specify which actual words <span class="hu">(mely tényleges szavak)</span> from the vocabulary of a language can rewrite, or fill, each grammatical category slot <span class="hu">(kategóriahely)</span></strong>. Formally, they use the rewrite arrow (<code>→</code>) and curly brackets (<code>{ }</code>) just like phrase structure rules, except that the right-hand side lists real dictionary items—often called terminal elements <span class="hu">(terminális elemek)</span>—at the very bottom of a syntactic tree diagram.</p>
        `
      },
      {
        time: "1:15 – 2:45",
        title: "2. The Professor's Minimal Lexical Rule Set & Grammatical Derivations",
        speech: `
          <p>Let us look at the exact minimal set <span class="hu">(minimális szabálykészlet)</span> of English lexical rules presented in Lecture 4. It consists of five compact rules: first, a proper noun rewrites as <em>Mary</em> or <em>George</em> (<code>PN → {Mary, George}</code>); second, an article rewrites as <em>a</em> or <em>the</em> (<code>Art → {a, the}</code>); third, a common noun rewrites as <em>girl</em>, <em>dog</em>, or <em>boy</em> (<code>N → {girl, dog, boy}</code>); fourth, a pronoun rewrites as <em>it</em> or <em>you</em> (<code>Pro → {it, you}</code>); and fifth, a verb rewrites as <em>followed</em>, <em>helped</em>, or <em>saw</em> (<code>V → {followed, helped, saw}</code>).</p>
          <p>When we combine our phrase structure rules with just these twelve vocabulary words, the system immediately generates dozens of natural, grammatical sentences! Depending on which branch of <code>NP → {Art (Adj) N, Pro, PN}</code> we pick for the subject and object positions, we derive <span class="hu">(levezetjük)</span> all six of the professor's benchmark examples: <em>A dog followed the boy</em>, <em>Mary helped George</em>, <em>George saw the dog</em>, <em>The boy helped you</em>, <em>It followed Mary</em>, and <em>You saw it</em>.</p>
        `
      },
      {
        time: "2:45 – 4:00",
        title: "3. Testing the 'All and Only' Criterion on Ungrammatical Strings",
        speech: `
          <p>Crucially, combining phrase structure rules with lexical rules does not merely generate good sentences; it also satisfies the <strong>“all and only” criterion</strong> <span class="hu">(„mindent és csakis azt” kritérium)</span> by excluding ungrammatical strings <span class="hu">(helytelen sorok kizárása)</span>. Let us examine the three ungrammatical strings highlighted in the lecture and prove why none of them can ever be produced.</p>
          <p>First, take <em>*Dog followed boy</em>. Why is it blocked? Because our lexical rules classify <em>dog</em> and <em>boy</em> strictly as common nouns (<code>N</code>), not as proper nouns (<code>PN</code>). Under the noun phrase rule, selecting <code>N</code> obligatorily requires <span class="hu">(kötelezően megköveteli)</span> an article (<code>Art</code>) in front of it. Second, take <em>*The helped you boy</em>. Here, words are inserted into the wrong category slots: <em>the</em> is an article, so it cannot stand alone before the verb <em>helped</em> without a noun, while <em>boy</em> is stranded <span class="hu">(elszakítva marad)</span> after the pronoun <em>you</em>. Third, consider <em>*Mary George helped</em>. Every individual word is lexically valid, yet the string fails because <code>VP → V NP</code> requires the verb <em>helped</em> to precede its object <em>George</em>, enforcing English Subject–Verb–Object word order rather than Subject–Object–Verb.</p>
        `
      },
      {
        time: "4:00 – 5:00",
        title: "4. Deeper Linguistic Insights: Word Classes & Subcategorization",
        speech: `
          <p>Looking deeper into this toy grammar <span class="hu">(modellnyelvtan)</span> reveals why the professor chose these specific words so carefully. Notice that <em>followed</em>, <em>helped</em>, and <em>saw</em> are all past-tense transitive verbs <span class="hu">(múlt idejű tárgyas igék)</span>, which avoids present-tense agreement clashes <span class="hu">(egyeztetési ütközések)</span> like <em>*You helps Mary</em> and guarantees every verb fits <code>VP → V NP</code>. Likewise, choosing the pronouns <em>it</em> and <em>you</em> avoids case mismatches <span class="hu">(esetbeli eltérések)</span>, since unlike <em>I/me</em> or <em>she/her</em>, both <em>you</em> and <em>it</em> have identical nominative and objective forms <span class="hu">(alany- és tárgyesetű alakok)</span>!</p>
          <p>Finally, connecting syntax back to morphology <span class="hu">(alaktan)</span>, lexical rules reflect the divide between <strong>closed functional classes</strong> <span class="hu">(zárt funkciószók)</span> like articles, pronouns, and modal auxiliaries (<code>Aux → {can, could, should, will, would}</code>), and <strong>open lexical classes</strong> <span class="hu">(nyílt szófajok)</span> like nouns and verbs, where speakers constantly add new words. Together, lexical rules provide the vital bridge between the mental lexicon and syntactic structure.</p>
        `
      }
    ],
    followUpQuestions: [
      {
        q: "What happens if we add the pronoun 'she' or the present-tense verb 'helps' to our minimal lexical rules without refining the grammar?",
        a: "If we simply added 'she' to 'Pro → {it, you, she}', the rule 'VP → V NP' would allow 'she' in object position, generating ungrammatical sentences like '*Mary helped she' instead of 'her'. Similarly, adding 'helps' without person/number agreement features would generate '*You helps Mary'. Therefore, a complete English grammar refines categories with features like grammatical case (nominative vs. objective) and subject–verb concord."
      },
      {
        q: "Can grammatically well-formed sentences generated by PS and lexical rules still be semantically odd?",
        a: "Yes! For example, using our exact Lecture 4 rules, we can generate 'It helped the boy' or, if 'cheese' were a noun, 'The cheese ate the mouse'. Noam Chomsky famously demonstrated this with 'Colorless green ideas sleep furiously', proving that syntactic well-formedness (obeying PS and lexical category rules) is distinct from semantic plausibility."
      },
      {
        q: "Why are 'Mary' and 'George' allowed to stand without an article while 'dog' and 'boy' cannot?",
        a: "Because the lexical rules assign 'Mary' and 'George' to the category Proper Noun (PN), whereas 'dog' and 'boy' are assigned to Singular Countable Common Noun (N). In the phrase structure rule 'NP → {Art (Adj) N, Pro, PN}', PN forms a complete Noun Phrase on its own, whereas N only forms a Noun Phrase when preceded by an Article."
      }
    ],
    vocab: [
      { en: "lexical rules", hu: "lexikális (szókincsi) szabályok", note: "Megadják, hogy mely konkrét szavak írhatják át az egyes szófaji kategóriákat." },
      { en: "mental lexicon", hu: "mentális lexikon / szótár", note: "A beszélő fejében tárolt szókincs a szavak szófaji és jelentéstani tulajdonságaival." },
      { en: "grammatical slot", hu: "nyelvtani pozíció / hely", note: "A frázisstruktúra-szabályok által létrehozott üres kategóriahely (pl. Art, N, V)." },
      { en: "terminal node", hu: "terminális csomópont (konkrét szó)", note: "Az ágrajz legalsó szintjén álló tényleges szóalak (pl. dog, followed)." },
      { en: "countable common noun", hu: "megszámlálható köznév", note: "Egyes számban az angolban nem állhat determináns/névelő nélkül (*Dog followed boy)." },
      { en: "transitive verb", hu: "tárgyas (tranzitív) ige", note: "Kötelezően tárgyi NP bővítményt vonzó ige (followed, helped, saw)." },
      { en: "nominative vs. objective case", hu: "alanyeset vs. tárgyeset", note: "Az 'it' és 'you' névmások mindkét esetben azonos alakúak, így alanyként és tárgyként is működnek." },
      { en: "open vs. closed word classes", hu: "nyílt vs. zárt szófajok", note: "A főnevek/igék nyílt osztályok, a névelők (a, the) és névmások (it, you) zárt funkciószók." },
      { en: "subcategorization", hu: "szubkategorizáció (alosztályozás)", note: "A szófajok finomabb nyelvtani bontása (pl. tárgyas vs. tárgyatlan ige; megszámlálható vs. anyagnév)." }
    ]
  },

  // ========================================================================
  // 3A.5 — MOVEMENT RULES
  // ========================================================================
  {
    id: "t3a-q5",
    topicId: "topic-3a",
    topicBadge: "Topic 3 (Part 1)",
    topicTitle: "Topic 3 (Part 1): Syntax — Phrases and Sentences",
    topicHuTitle: "3. Témakör (1. rész): Szintaxis — Frázisok és mondatok szerkezete",
    qNum: "3A.5",
    title: "5. Movement Rules",
    huTitle: "Mozgatási (transzformációs) szabályok (eldöntendő kérdések, Wh-kérdések és kiemelés)",
    source: "Lectures 4-6.pdf • Theme 4",
    summary:
      "Ez a felelet elmagyarázza, miért nem elegendőek a rögzített szórendű frázisstruktúra-szabályok a kérdések és kiemelések leírásához. Bemutatja az Aux kategória bevezetését (S → NP Aux VP), az eldöntendő kérdések mozgatási szabályát (NP Aux VP → Aux NP VP), a kétlépcsős Wh-kérdésképzést (What can you see?), valamint a kontrasztív/fókuszáló előrehozást (That book, I have never read).",
    keyPoints: [
      "Why PS rules need movement rules: fixed declarative order ('You can see it') vs. rearranged order ('Can you see it?')",
      "Expanding PS & lexical rules with Aux: S → NP Aux VP and Aux → {can, could, should, will, would}",
      "Yes/No question movement rule (Aux-inversion): NP Aux VP → Aux NP VP with all 6 lecture examples",
      "Wh-questions ('who, what, where, when, why, how'): two-step movement deriving 'What can you see?' from 'You can see the dog'",
      "Movement beyond questions: fronting constituents for emphasis/contrast ('That book, I have never read') & Deep vs. Surface link"
    ],
    notesHtml: `
      <h4>1. Why Do We Need Movement Rules?</h4>
      <div class="def-box">
        <div class="def-box-label">📘 Key Definition: Movement Rules</div>
        <p>
          Phrase structure rules generate sentences in a single, basic, <strong>fixed word order <span class="hu">(rögzített szórend)</span></strong>, which works well for declarative statements <span class="hu">(kijelentő mondatok)</span> (<span class="ling-ex">You can see it</span>), but not for questions (<span class="ling-ex">Can you see it?</span>). A <strong>movement rule <span class="hu">(mozgatási / transzformációs szabály)</span></strong> takes an underlying structure generated by PS rules and <strong>moves a constituent to a new syntactic position <span class="hu">(új szintaktikai pozícióba mozgat egy összetevőt)</span></strong> to derive a different surface word order.
        </p>
      </div>

      <h4>2. Step 1: Expanding the Grammar with Auxiliary Verbs (<code>Aux</code>)</h4>
      <p>
        To state an English question-formation rule cleanly, we first expand our sentence phrase structure rule to include an <strong>auxiliary verb <span class="hu">(segédige)</span></strong> (<code>Aux</code>) as an immediate constituent of <code>S</code>:
      </p>
      <ul>
        <li><strong>Expanded PS Rule:</strong> <code>S → NP Aux VP</code></li>
        <li><strong>New Lexical Rule:</strong> <code>Aux → {can, could, should, will, would}</code><br/>
          <em>Note:</em> Each of these <strong>modal auxiliaries <span class="hu">(módbeli segédigék)</span></strong> combines smoothly with the <strong>bare form <span class="hu">(szótári / ragozatlan alapalak)</span></strong> of the main verb (e.g., <em>see, help, follow</em>)!</li>
      </ul>

      <h4>3. Yes/No Questions: The <code>Aux</code>-Movement Rule</h4>
      <div class="def-box">
        <div class="def-box-label">📘 Key Formula: Yes/No Question Movement Rule</div>
        <p>
          <code>NP Aux VP ⇒ Aux NP VP</code><br/>
          <em>Mechanism:</em> Take an underlying declarative structure <code>NP + Aux + VP</code> and move <code>Aux</code> across the Subject <code>NP</code> to the front of the sentence!
        </p>
      </div>

      <div class="ex-box">
        <div class="ex-box-label">💡 Professor's Examples — Deriving Yes/No Questions via Aux-Movement</div>
        <ul>
          <li><span class="ling-ex">[You]<sub>NP</sub> [can]<sub>Aux</sub> [see it]<sub>VP</sub></span> ⇒ <span class="ling-ex"><strong>Can</strong> you see it?</span></li>
          <li><span class="ling-ex">[You]<sub>NP</sub> [will]<sub>Aux</sub> [help Mary]<sub>VP</sub></span> ⇒ <span class="ling-ex"><strong>Will</strong> you help Mary?</span></li>
          <li><strong>Generalizes freely <span class="hu">(szabadon általánosítható)</span> to produce:</strong>
            <ul>
              <li><span class="ling-ex">Can you see the dog?</span></li>
              <li><span class="ling-ex">Could the boy see it?</span></li>
              <li><span class="ling-ex">Should Mary follow you?</span></li>
              <li><span class="ling-ex">Would George help Mary?</span></li>
            </ul>
          </li>
        </ul>
        <p>
          All of these questions are <strong>surface variants <span class="hu">(felszíni változatai)</span></strong> of a single underlying declarative pattern, related by this one movement rule!
        </p>
      </div>

      <h4>4. Beyond Yes/No Questions: Wh-Movement & Fronting for Emphasis</h4>
      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>Construction Type</th>
              <th>Movement Operations Required</th>
              <th>Step-by-Step Derivation from Lecture 4</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Wh-Questions <span class="hu">(Kiegészítendő / Wh-kérdések)</span></strong><br/>(<em>who, what, where, when, why, how</em>)</td>
              <td><strong>Two steps of movement:</strong><br/>1. <code>Aux</code>-movement to the front.<br/>2. Replace the target constituent (corresponding to the answer) with a <strong>wh-word</strong> and move it <strong>all the way to the front</strong>, <em>past</em> the fronted <code>Aux</code>!</td>
              <td>
                • Underlying declarative: <span class="ling-ex">You can see <strong>the dog</strong>.</span><br/>
                • Compare Yes/No (Aux only): <span class="ling-ex"><strong>Can</strong> you see the dog?</span><br/>
                • Replace object NP (<em>the dog</em>) with <em>what</em> + apply Aux-movement & Wh-fronting:<br/>
                ⇒ <span class="ling-ex"><strong>What</strong> <strong>can</strong> you see ___?</span>
              </td>
            </tr>
            <tr>
              <td><strong>Fronting for Emphasis / Contrast <span class="hu">(Kiemelés / fókuszálás / topikalizáció)</span></strong></td>
              <td><strong>Object Fronting:</strong> Move a constituent (such as the direct object NP) to the very front of the clause to express <strong>emphasis, focus, or contrast <span class="hu">(nyomaték, fókusz vagy szembeállítás)</span></strong>.</td>
              <td>
                • Neutral declarative order:<br/>
                <span class="ling-ex">I have never read <strong>that book</strong>.</span><br/>
                • Fronted / emphatic surface variant:<br/>
                ⇒ <span class="ling-ex"><strong>That book</strong>, I have never read ___.</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="tip-box">
        <div class="tip-box-label">🎓 Exam Tip — How Movement Completes the Generative Architecture</div>
        <p>
          Always tie Question 5 back to <strong>Deep Structure vs. Surface Structure</strong> (Question 2) and forward to <strong>Functional Sentence Perspective</strong> (Theme 5)! English word order is <strong>not fixed once and for all <span class="hu">(nem egyszer s mindenkorra rögzített)</span></strong>:
          <br/>• <strong>PS + Lexical Rules</strong> generate the basic underlying <strong>Deep Structure</strong>.
          <br/>• <strong>Movement Rules</strong> derive the family of <strong>Surface Structures</strong> (yes/no questions, wh-questions, fronted objects, passives) that speakers actually use in real communication!
        </p>
      </div>
    `,
    oralScript: [
      {
        time: "0:00 – 1:15",
        title: "1. Why Fixed Phrase Structure Rules Are Not Enough",
        speech: `
          <p>Up to this point in generative grammar <span class="hu">(generatív nyelvtan)</span>, we have seen how phrase structure rules create abstract sentence patterns and how lexical rules fill them with vocabulary. However, phrase structure rules alone generate sentences with a <strong>fixed word order</strong> <span class="hu">(rögzített szórend)</span>—specifically Subject followed by Predicate. That fixed order works perfectly for declarative statements <span class="hu">(kijelentő mondatok)</span> such as <em>You can see it</em>, <em>but</em> it cannot directly generate the corresponding question, <em>Can you see it?</em>.</p>
          <p>Turning a declarative statement into a question requires taking part of the underlying syntactic structure and shifting it to a new position. A syntactic operation that accomplishes this reordering <span class="hu">(átrendezés)</span> is called a <strong>movement rule</strong> <span class="hu">(mozgatási szabály)</span>—historically also known as a transformational rule <span class="hu">(transzformációs szabály)</span>. Movement rules provide the crucial link explaining how one single abstract <strong>deep structure</strong> <span class="hu">(mélyszerkezet)</span> can surface in several different word orders.</p>
        `
      },
      {
        time: "1:15 – 2:45",
        title: "2. Introducing 'Aux' & Deriving Yes/No Questions",
        speech: `
          <p>To formulate <span class="hu">(megfogalmazni)</span> our first movement rule cleanly, we must first expand our phrase structure grammar to include an <strong>auxiliary verb</strong> <span class="hu">(segédige)</span>, abbreviated as <code>Aux</code>, as a direct constituent of the sentence: <code>S → NP Aux VP</code>. Next, we add a lexical rule supplying modal auxiliaries <span class="hu">(módbeli segédigék)</span>: <code>Aux → {can, could, should, will, would}</code>, each of which combines naturally with the bare form <span class="hu">(ragozatlan alapalak)</span> of the main verb inside <code>VP</code>.</p>
          <p>With <code>Aux</code> in place, the movement rule for English yes/no questions <span class="hu">(eldöntendő kérdések)</span> is remarkably simple and elegant: <code>NP Aux VP → Aux NP VP</code>. In plain English, we take an underlying structure such as <em>You</em> (<code>NP</code>) + <em>can</em> (<code>Aux</code>) + <em>see it</em> (<code>VP</code>), and move the auxiliary to the front of the sentence across the subject to derive <em>Can you see it?</em>. The exact same rule transforms <em>You will help Mary</em> into <em>Will you help Mary?</em>, and generalizes freely <span class="hu">(szabadon általánosítható)</span> to produce <em>Can you see the dog?</em>, <em>Could the boy see it?</em>, <em>Should Mary follow you?</em>, and <em>Would George help Mary?</em>.</p>
        `
      },
      {
        time: "2:45 – 4:00",
        title: "3. Beyond Yes/No Questions: Two-Step Movement in Wh-Questions",
        speech: `
          <p>Of course, auxiliary movement alone only handles questions that can be answered with <em>yes</em> or <em>no</em>. English also builds <strong>wh-questions</strong> <span class="hu">(kiegészítendő kérdések)</span> around question words <span class="hu">(kérdőszavak)</span> like <em>who</em>, <em>what</em>, <em>where</em>, <em>when</em>, <em>why</em>, and <em>how</em>, and these require an additional step of movement on top of <code>Aux</code>-movement.</p>
          <p>Let us compare both processes starting from the declarative sentence <em>You can see the dog</em>. If we only want a yes/no question, moving <em>can</em> gives us <em>Can you see the dog?</em>. However, to derive the wh-question <em>What can you see?</em>, two operations must occur: besides moving the auxiliary <em>can</em> in front of <em>you</em>, the object noun phrase corresponding to the answer—namely <em>the dog</em>—must be replaced by the wh-word <em>what</em> and moved all the way to the very front of the sentence, <em>past</em> the fronted position of <em>can</em>! Facts like these show why our small rule set is a scaled-down illustration <span class="hu">(lekicsinyített szemléltetés)</span> of generative methodology rather than a finished grammar of English.</p>
        `
      },
      {
        time: "4:00 – 5:00",
        title: "4. Fronting for Emphasis & Conclusion on the Generative Toolkit",
        speech: `
          <p>Importantly, syntactic movement in English is not restricted <span class="hu">(nem korlátozódik)</span> to questions. Speakers regularly move constituents in declarative sentences as well to express <strong>emphasis, focus, or contrast</strong> <span class="hu">(nyomaték, fókusz vagy kontraszt)</span>. Consider the professor's example: compared with the neutral sentence <em>I have never read that book</em>, a speaker can front the direct object <span class="hu">(előrehozhatja a tárgyat)</span> and say, <em>That book, I have never read</em>, placing strong contrastive focus on <em>that book</em>.</p>
          <p>As we also see later in Theme 5 with adverbials like <em>On the way to the college I met a friend of mine</em>, English word order is not frozen once and for all by phrase structure rules. Instead, our generative toolkit divides the task into three clear layers: <strong>phrase structure rules</strong> generate the basic underlying order, <strong>lexical rules</strong> supply the vocabulary, and <strong>movement rules</strong> derive the rich variety of surface word-order variants—questions, fronted objects, and emphatic reorderings—that speakers effortlessly produce and understand.</p>
        `
      }
    ],
    followUpQuestions: [
      {
        q: "What happens in English yes/no questions when the declarative sentence has NO modal or overt auxiliary verb, as in 'You saw the dog'?",
        a: "In Modern English, main lexical verbs like 'saw' cannot move directly across the subject—we cannot say '*Saw you the dog?'. Instead, English applies a rule called 'do-support' (do-insertion), supplying the dummy auxiliary 'do/does/did' in the Aux slot to carry tense and move to the front, producing 'Did you see the dog?'."
      },
      {
        q: "How do we know that 'What' in 'What can you see?' originated in the direct object position after 'see'?",
        a: "We know 'What' moved from the object slot after 'see' because 'see' is a transitive verb that normally requires a direct object NP ('VP → V NP'), and in 'What can you see?' we cannot insert another object there—'*What can you see the dog?' is completely ungrammatical! The gap after 'see' proves that 'What' occupies the underlying object role in deep structure."
      },
      {
        q: "Why did the lecture introduce modal auxiliaries ('can, could, should, will, would') rather than 'be' or 'have' for the introductory movement rule?",
        a: "Modal auxiliaries are ideal for illustrating 'S → NP Aux VP' cleanly because they never change form for person or number (no '-s' ending) and they always take the bare infinitive form of the main verb ('see', 'help', 'follow'), whereas 'have' requires a past participle ('seen') and 'be' requires a progressive '-ing' or passive participle."
      }
    ],
    vocab: [
      { en: "movement rule", hu: "mozgatási (transzformációs) szabály", note: "Egy mögöttes összetevőt új pozícióba áthelyező szabály (pl. kérdésképzés vagy kiemelés)." },
      { en: "auxiliary verb (Aux)", hu: "segédige", note: "Az S → NP Aux VP szabályban szereplő segédigei összetevő, amely kérdésben az alany elé mozog." },
      { en: "modal auxiliary", hu: "módbeli segédige", note: "can, could, should, will, would — utánuk a főige szótári alapalakban (bare form) áll." },
      { en: "bare form of the verb", hu: "az ige ragozatlan alapalakja", note: "Infinitive 'to' és személyrag nélküli igealak (pl. see, help, follow)." },
      { en: "declarative sentence", hu: "kijelentő mondat", note: "Az alapértelmezett NP + Aux + VP szórendű kijelentés (pl. You can see it)." },
      { en: "yes/no question", hu: "eldöntendő kérdés", note: "Csak Aux-mozgatást igénylő kérdéstípus (NP Aux VP → Aux NP VP)." },
      { en: "wh-question", hu: "kiegészítendő (kérdőszavas) kérdés", note: "Kétlépcsős mozgatást igényel: Aux-inversion + a Wh-kérdőszó mondat élére mozgatása." },
      { en: "fronting (topicalization)", hu: "előrehozás / kiemelés", note: "Egy mondatrész (pl. tárgy) mondat elejére mozgatása kontraszt vagy nyomaték céljából (That book, I have never read)." },
      { en: "surface variant", hu: "felszíni változat", note: "Ugyanannak a mélyszerkezetnek mozgatási szabályokkal létrehozott eltérő szórendű formája." },
      { en: "scaled-down illustration", hu: "lekicsinyített szemléltető modell", note: "A bemutatott kis szabálykészlet a generatív módszer működését példázza." }
    ]
  }
);
