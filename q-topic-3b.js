/* ==========================================================================
   Topic 3 (Part 2): Syntactic Structure of the Sentence & Word-Groups
   Questions 3B.1 – 3B.5 (Lectures 4-6.pdf • Themes 5 & 6 + Lecture 7 enrichment)
   ========================================================================== */

window.EXAM_QUESTIONS = window.EXAM_QUESTIONS || [];

window.EXAM_QUESTIONS.push(
  /* ========================================================================
     QUESTION 3B.1
     ======================================================================== */
  {
    id: "t3b-q1",
    topicId: "topic-3b",
    topicBadge: "Topic 3 (Part 2)",
    topicTitle: "Topic 3 (Part 2): Sentence Structure & Word-Groups",
    topicHuTitle: "3. Témakör (2. rész): Mondatszerkezet, szószerkezetek és mondattípusok",
    qNum: "3B.1",
    title: "1. Syntactic Structure of the Sentence. Primary and Secondary Parts of the Sentence",
    huTitle: "A mondat szintaktikai felépítése: fő mondatrészek (alany, állítmány, dummy it) és bővítmények (tárgy, jelző, határozó)",
    source: "Lectures 4-6.pdf • Theme 5 (Sections 1 & 2)",
    summary: "A mondat mint nyelvi jel nem puszta szóhalmaz, hanem egy valós vagy elképzelt szituációt tükröző szintaktikai struktúra. Ebben a feleletben bemutatjuk a mondat magját alkotó fő mondatrészeket (alany, állítmány, egyeztetés és a formális 'dummy it'), valamint az elhagyható bővítményeket (tárgy, jelző, határozó), a tárgy és a határozó megkülönböztetésének két tesztjét, végül a mondat elemi alapmondatra való redukcióját.",
    keyPoints: [
      "The sentence as a structured linguistic sign reflecting a situation (process, agent, objects, circumstances)",
      "Primary parts: Subject (nominative NP/pronoun) & Predicate (finite verb — the structural anchor) in concord",
      "Formal / dummy 'it' filling empty subject slots (time, atmospheric conditions, distance)",
      "Secondary parts (optional modifiers): Object, Attribute, and Adverbial Modifiers (external vs. inner)",
      "Two diagnostic tests distinguishing external adverbials from objects (sentence scope vs. verb tie; free mobility vs. fixed post-verbal slot)",
      "Sentence reduction: stripping optional modifiers down to an elementary basic sentence"
    ],
    notesHtml: `
      <h4>1. The Sentence as a Linguistic Sign</h4>
      <div class="def-box">
        <div class="def-box-label">📘 Key Definition</div>
        <p>A <strong>sentence</strong> is never a random <mark>jumble of words</mark> <span class="hu">(szóhalmaz / szavak zűrzavara)</span> placed one after another. As a <strong>linguistic sign</strong> <span class="hu">(nyelvi jel)</span>, it designates <span class="hu">(megjelöl)</span> a real or imagined situation built around a central <strong>process</strong> <span class="hu">(folyamat)</span>, an <strong>agent</strong> <span class="hu">(cselekvő / ágens)</span> performing it, <strong>objects</strong> affected by it, and surrounding <strong>circumstances</strong> <span class="hu">(körülmények)</span>.</p>
      </div>

      <h4>2. Primary Parts of the Sentence: Subject &amp; Predicate</h4>
      <p>The structural core of the sentence consists of the <strong>subject</strong> <span class="hu">(alany)</span> and the <strong>predicate</strong> <span class="hu">(állítmány)</span>. They stand in grammatical <strong>concord</strong> <span class="hu">(egyeztetés)</span> with one another, and sentences containing both are called <strong>two-member sentences</strong> <span class="hu">(kéttagú mondatok)</span>.</p>
      <ul>
        <li><strong>The Predicate (Structural Anchor):</strong> Always realized by a <strong>finite verb</strong> <span class="hu">(ragozott igealak)</span> or verb phrase. It is present in virtually every clause—even in imperative <span class="hu">(felszólító)</span> sentences where the subject is left unexpressed <span class="hu">(ki nem fejezett)</span>. Because the verb's lexical meaning determines what other elements the clause requires, the predicate is the <mark>structural anchor</mark> <span class="hu">(szerkezeti horgony)</span> of the sentence.</li>
        <li><strong>The Subject:</strong> Typically a noun phrase or pronoun in the <strong>nominative case</strong> <span class="hu">(alanyeset)</span>.
          <ul>
            <li><em>Word order:</em> Precedes the verb in declaratives (<span class="ling-ex">My brother bought a new car on Sunday</span>), and follows the auxiliary <span class="hu">(segédige)</span> in yes-no questions (<span class="ling-ex">Do you speak English?</span>).</li>
            <li><em>Concord:</em> Determines person and number marking <span class="hu">(személy- és számjelölés)</span> on the verb—clearest with <code>be</code> (<span class="ling-ex">I am, you are, he/she/it is, we/you/they are</span>) and 3rd-person singular present (<span class="ling-ex">My father works at this factory</span>).</li>
          </ul>
        </li>
      </ul>

      <div class="ex-box">
        <div class="ex-box-label">💡 Professor's Examples — Formal / Dummy <code>it</code></div>
        <p>When a situation has no real participant—no agent and no experiencer <span class="hu">(átélő)</span>—English fills the mandatory subject slot with the <strong>formal (dummy) <code>it</code></strong> <span class="hu">(formális / álszubjektum)</span>, which carries <strong>no lexical meaning</strong> of its own:</p>
        <ul>
          <li><strong>Time:</strong> <span class="ling-ex">It's morning.</span> / <span class="ling-ex">It's ten o'clock precisely.</span></li>
          <li><strong>Atmospheric conditions (weather):</strong> <span class="ling-ex">It's getting dark.</span> / <span class="ling-ex">It's raining.</span></li>
          <li><strong>Distance:</strong> <span class="ling-ex">It's not very far to New York.</span> / <span class="ling-ex">It's just one more stop to Toronto.</span></li>
        </ul>
      </div>

      <h4>3. Secondary Parts of the Sentence</h4>
      <p>The <strong>secondary parts</strong> <span class="hu">(bővítmények / másodlagos mondatrészek)</span> modify the primary parts, other secondary parts, or the sentence as a whole. Unlike primary parts, <strong>none of them can form a sentence on its own</strong>, and they can be removed without destroying grammatical sentencehood: removing <span class="ling-ex">at the library</span> from <span class="ling-ex">He often studies at the library</span> leaves a complete sentence (<span class="ling-ex">He often studies</span>), whereas removing the subject leaves only a fragment/word-group (<span class="ling-ex">studies at the library</span>). They are classified by combined grammatical and semantic criteria <span class="hu">(nyelvtani és jelentéstani szempontok)</span>:</p>

      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>Secondary Part</th>
              <th>Grammatical &amp; Semantic Role</th>
              <th>Professor's Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Object</strong> <span class="hu">(tárgy)</span></td>
              <td>NP or pronoun in the <strong>objective case</strong> <span class="hu">(tárgyeset)</span> grammatically tied to the verb; usually post-verbal. Indirect object precedes direct object; can generally become the subject of a <strong>passive</strong> sentence.</td>
              <td><span class="ling-ex">Justin poured David some whisky.</span><br>→ Passive: <span class="ling-ex">David was poured some whisky by Justin.</span></td>
            </tr>
            <tr>
              <td><strong>Attribute</strong> <span class="hu">(jelző)</span></td>
              <td>Modifies an entity expressed by a <strong>head noun</strong> <span class="hu">(alaptag főnév)</span>.</td>
              <td><span class="ling-ex">a beautiful girl</span>, <span class="ling-ex">a deep river</span></td>
            </tr>
            <tr>
              <td><strong>Adverbial Modifier</strong> <span class="hu">(határozó)</span></td>
              <td>Modifies the verbal predicate, expressing either <strong>external relations</strong> <span class="hu">(külső viszonyok)</span> (time, place, reason, purpose) or <strong>inner qualities</strong> <span class="hu">(belső minőségek)</span> of the action (manner, degree).</td>
              <td><span class="ling-ex">He often studies at the library.</span><br><span class="ling-ex">On the way to the college I met a friend of mine.</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>4. Distinguishing External Adverbials from Objects &amp; Sentence Reduction</h4>
      <div class="tip-box">
        <div class="tip-box-label">⚠️ Exam Tip / Two Diagnostic Tests (Adverbials vs. Objects)</div>
        <p><strong>Test 1 — Scope &amp; Structural Role:</strong> External adverbials can modify the <em>whole sentence</em> and complete its meaning, whereas objects are tied grammatically <em>only to the verb</em> and complete the sentence's grammatical structure.<br>
        <strong>Test 2 — Positional Mobility:</strong> An object's position is fixed immediately after the verb, while external adverbials move freely <span class="hu">(szabadon mozgathatók)</span> without losing grammaticality: <span class="ling-ex">I met a friend of mine on the way to the college</span> ↔ <span class="ling-ex">On the way to the college I met a friend of mine</span>.</p>
      </div>
      <ul>
        <li><strong>Reduction to an Elementary (Basic) Sentence:</strong> Because secondary parts are optional <span class="hu">(elhagyhatóak)</span>, stripping them away reduces any elaborate <span class="hu">(bonyolult / bővített)</span> sentence to an underlying <strong>basic (elementary) sentence</strong> <span class="hu">(elemi alapmondat)</span>:
          <br><span class="ling-ex">From this moment Soames began almost unconsciously to read the book</span> → <span class="ling-ex">Soames began to read the book</span>.
          <br>English possesses only a relatively small inventory <span class="hu">(készlet)</span> of basic sentence types beneath infinite surface variations.</li>
      </ul>
    `,
    oralScript: [
      {
        time: "0:00 – 1:15",
        title: "1. Introduction: The Sentence as a Structured Linguistic Sign",
        speech: `<p>In syntax, we never treat a sentence as a random jumble <span class="hu">(zűrzavar)</span> of words placed one after another. As a linguistic sign <span class="hu">(nyelvi jel)</span>, a sentence is an organized syntactic structure reflecting a real or imagined situation built around a central process <span class="hu">(folyamat)</span>, an agent <span class="hu">(cselekvő)</span> carrying it out, objects affected by it, and surrounding circumstances <span class="hu">(körülmények)</span>.</p>
        <p>This situational content motivates dividing the sentence into primary and secondary parts. The structural core consists of the two primary parts: the subject <span class="hu">(alany)</span> and the predicate <span class="hu">(állítmány)</span>. They stand in grammatical concord <span class="hu">(egyeztetés)</span>, and sentences containing both are called two-member sentences <span class="hu">(kéttagú mondatok)</span>.</p>`
      },
      {
        time: "1:15 – 2:45",
        title: "2. Primary Parts: Predicate, Subject & Formal Dummy 'it'",
        speech: `<p>Looking closely at the primary parts, the predicate is always realized by a finite verb <span class="hu">(ragozott ige)</span> or verb phrase. It appears in virtually every clause, including imperative <span class="hu">(felszólító)</span> sentences where the subject is left unexpressed <span class="hu">(ki nem fejezett)</span>. Because the verb's own lexical meaning determines what other elements a clause requires, we call the predicate the structural anchor <span class="hu">(szerkezeti horgony)</span> of the sentence.</p>
        <p>The subject, meanwhile, is typically a noun phrase or a pronoun in the nominative case <span class="hu">(alanyeset)</span>. In declarative sentences it normally precedes <span class="hu">(megelőzi)</span> the verb, as in <em>My brother bought a new car on Sunday</em>, whereas in yes-no questions it follows the auxiliary <span class="hu">(segédige)</span>, as in <em>Do you speak English?</em>. Furthermore, the subject governs person and number concord on the verb, which is clearest with the verb <em>be</em>—<em>I am, you are, he or she is, they are</em>—and in the third-person singular present, such as <em>My father works at this factory</em>.</p>
        <p>Interestingly, some situations involve no real participant at all—neither an agent nor an experiencer <span class="hu">(átélő)</span>. Because English syntax still demands a structural subject, it fills this gap with the formal, or dummy, <em>it</em> <span class="hu">(formális álszubjektum)</span>, which has zero lexical meaning. We see dummy <em>it</em> in sentences expressing time, like <em>It's morning</em> or <em>It's ten o'clock precisely</em>; atmospheric conditions, like <em>It's getting dark</em> or <em>It's raining</em>; and distance, such as <em>It's not very far to New York</em> or <em>It's just one more stop to Toronto</em>.</p>`
      },
      {
        time: "2:45 – 4:00",
        title: "3. Secondary Parts: Object, Attribute & Adverbials",
        speech: `<p>Moving on to the secondary parts of the sentence—the object <span class="hu">(tárgy)</span>, the attribute <span class="hu">(jelző)</span>, and the adverbial modifiers <span class="hu">(határozók)</span>—these modify either the primary parts, other secondary parts, or the entire sentence. Their defining feature is that none of them can form a sentence alone, and removing them does not destroy sentencehood. For example, <em>He often studies at the library</em> remains complete if reduced to <em>He often studies</em>, whereas removing the subject leaves <em>studies at the library</em>, which is merely a word-group, not a sentence.</p>
        <p>Because secondary parts lack a single uniform marker, we classify them using both grammatical and semantic criteria <span class="hu">(szempontok)</span>. First, the object is a noun phrase or objective-case <span class="hu">(tárgyesetű)</span> pronoun grammatically tied to the verb. It normally follows the verb, with an indirect object preceding a direct object, as in <em>Justin poured David some whisky</em>, and it can typically become the subject of a passive transformation: <em>David was poured some whisky by Justin</em>. Second, the attribute modifies a head noun, as in <em>a beautiful girl</em> or <em>a deep river</em>. Third, adverbials modify the verbal predicate, expressing either external relations <span class="hu">(külső viszonyok)</span>—time, place, reason, or purpose—or inner qualities <span class="hu">(belső minőségek)</span> of the action, namely manner or degree.</p>`
      },
      {
        time: "4:00 – 5:00",
        title: "4. Two Diagnostic Tests & Reduction to Elementary Sentences",
        speech: `<p>We can distinguish adverbials of external relations from objects using two reliable tests. First, external adverbials can modify the whole sentence and complete its meaning, whereas objects are tied strictly to the verb to complete grammatical structure. Second, an object's position is fixed immediately after the verb, while external adverbials move quite freely <span class="hu">(szabadon mozognak)</span>: <em>I met a friend of mine on the way to the college</em> can easily become <em>On the way to the college I met a friend of mine</em>.</p>
        <p>Finally, because secondary parts are optional <span class="hu">(elhagyhatóak)</span>, stripping them all away reduces any elaborate sentence to an underlying basic, or elementary, sentence <span class="hu">(elemi alapmondat)</span>. Thus, <em>From this moment Soames began almost unconsciously to read the book</em> reduces cleanly to <em>Soames began to read the book</em>, proving that English builds infinite surface variety from a small inventory <span class="hu">(készlet)</span> of basic sentence cores.</p>`
      }
    ],
    followUpQuestions: [
      {
        q: "Why do linguists call the predicate the 'structural anchor' of the sentence?",
        a: "The predicate is realized by a finite verb whose valency and lexical meaning determine which other participants are obligatory in the clause—for example, whether a direct or indirect object is required. Moreover, the predicate is present in essentially every standard clause, even in imperatives like 'Give me the book!' where the subject is omitted."
      },
      {
        q: "What is the difference between referential 'it' and dummy 'it'?",
        a: "Referential 'it' is an anaphoric pronoun with genuine meaning pointing back to a previously mentioned thing, as in 'I bought a book and read it.' Dummy (formal) 'it', by contrast, has no lexical meaning or referent at all; its sole job is to occupy the mandatory pre-verbal subject position in impersonal sentences about weather ('It's raining'), time ('It's morning'), or distance ('It's not very far to New York')."
      },
      {
        q: "Why didn't sentence reduction delete 'to read the book' from 'Soames began to read the book'?",
        a: "Because 'began' is a phrasal/aspectual verb that remains structurally and semantically incomplete without its infinitival complement, and 'to read' requires its object 'the book'. Reduction only strips optional secondary modifiers like 'From this moment' and 'almost unconsciously', preserving the obligatory core."
      }
    ],
    vocab: [
      { en: "primary / secondary parts", hu: "fő mondatrészek / bővítmények", note: "Alany és állítmány vs. tárgy, jelző és határozók." },
      { en: "concord (agreement)", hu: "egyeztetés", note: "Az alany és az állítmány szám- és személybeli egyezése (My father works)." },
      { en: "structural anchor", hu: "szerkezeti horgony", note: "Az állítmány (ragozott ige), amely meghatározza a mondat kötelező vonzatait." },
      { en: "formal / dummy 'it'", hu: "formális / álszubjektum 'it'", note: "Lexikai jelentés nélküli alany idő, időjárás és távolság kifejezésére." },
      { en: "nominative / objective case", hu: "alanyeset / tárgyeset", note: "Az alany (I, he) és a tárgy (me, him) nyelvtani esete." },
      { en: "indirect / direct object", hu: "részeshatározói (közvetett) / közvetlen tárgy", note: "Justin poured David (IO) some whisky (DO)." },
      { en: "attribute", hu: "jelző", note: "Főnévi alaptagot módosító bővítmény (a beautiful girl, a deep river)." },
      { en: "external relations vs. inner qualities", hu: "külső viszonyok vs. belső minőségek", note: "Határozók: idő/hely/ok/cél vs. mód/fok." },
      { en: "positional mobility", hu: "szórendi mozgathatóság", note: "A külső határozók szabadon előrehozhatók, a tárgy helye kötött." },
      { en: "elementary (basic) sentence", hu: "elemi alapmondat", note: "A bővítmények lehántása után maradó szerkezeti mag." }
    ]
  },

  /* ========================================================================
     QUESTION 3B.2
     ======================================================================== */
  {
    id: "t3b-q2",
    topicId: "topic-3b",
    topicBadge: "Topic 3 (Part 2)",
    topicTitle: "Topic 3 (Part 2): Sentence Structure & Word-Groups",
    topicHuTitle: "3. Témakör (2. rész): Mondatszerkezet, szószerkezetek és mondattípusok",
    qNum: "3B.2",
    title: "2. Word-Groups",
    huTitle: "Szószerkezetek és szintaktikai kapcsolatok (alárendelő, mellérendelő és predikatív szószerkezetek)",
    source: "Lectures 4-6.pdf • Theme 5 (Section 3)",
    summary: "A mondat szintje alatt fogalmi szavak kombinációiból álló szószerkezetek (word-groups) épülnek fel, amelyek nem rendelkeznek önálló mondathanglejtéssel és kommunikációs funkcióval. A felelet elkülöníti a nyelvtan tárgyát képező szabad szószerkezeteket az állandósult szókapcsolatoktól, majd részletesen elemzi a három szintaktikai kötéstípust: az alárendelő (dominational), a mellérendelő (equipotent) és a másodlagos predikációt kifejező predikatív szószerkezeteket.",
    keyPoints: [
      "Definition of a word-group vs. a sentence (two+ notional words, no communicative act, no sentence intonation)",
      "Free word-groups (grammar: 'an interesting book') vs. set / phraseological phrases (lexicon: 'first aid, to take the floor')",
      "Subordinate ('dominational') word-groups: unequal Head + Adjunct; 5 head-class types & simple vs. extended structure",
      "Coordinate ('equipotent') word-groups: syntactically equal elements ('Nick and John, tired but happy')",
      "Predicative word-groups: NP/objective pronoun + non-finite verb mirroring subject-predicate in miniature (Complex Object & Nominative Absolute)"
    ],
    notesHtml: `
      <h4>1. What Is a Word-Group? (Word-Group vs. Sentence &amp; Set Phrases)</h4>
      <div class="def-box">
        <div class="def-box-label">📘 Key Definition</div>
        <p>A <strong>word-group</strong> <span class="hu">(szószerkezet)</span> is a combination of <strong>two or more notional words</strong> <span class="hu">(fogalmi szavak)</span> below the level of the sentence. It differs from a sentence above all because it <mark>performs no act of communication</mark> <span class="hu">(nem hajt végre kommunikációs aktust)</span> and carries <mark>no sentence intonation</mark> <span class="hu">(nincs mondathanglejtése)</span> of its own.</p>
      </div>
      <ul>
        <li><strong>Identifying word-groups inside a sentence:</strong> In <span class="ling-ex">A week of heavy reading had passed since that evening</span>, we identify a <strong>noun group</strong> (<span class="ling-ex">a week of heavy reading</span>) and a <strong>verb group</strong> (<span class="ling-ex">had passed since that evening</span>), each a coherent unit smaller than the sentence.</li>
        <li><strong>Free Word-Groups vs. Set (Phraseological) Phrases:</strong>
          <ul>
            <li><strong>Free word-groups</strong> <span class="hu">(szabad szószerkezetek)</span> are assembled afresh <span class="hu">(újonnan összerakva)</span> each time in speech (e.g., <span class="ling-ex">an interesting book</span>, <span class="ling-ex">to run quickly</span>) — <strong>studied by syntax/grammar</strong>.</li>
            <li><strong>Set / phraseological phrases</strong> <span class="hu">(állandósult szókapcsolatok / frazeologizmusok)</span> are ready-made idioms (e.g., <span class="ling-ex">first aid</span> <span class="hu">('elsősegély')</span>, <span class="ling-ex">to take the floor</span> <span class="hu">('szót kér / felszólal')</span>) — they belong to the <strong>vocabulary / lexicon</strong> much like single words.</li>
          </ul>
        </li>
      </ul>

      <h4>2. Three Types of Syntactic Bonds</h4>
      <p>Three syntactic bonds <span class="hu">(szintaktikai kötések)</span> hold free word-groups together: <strong>subordination</strong> <span class="hu">(alárendelés)</span>, <strong>coordination</strong> <span class="hu">(mellérendelés)</span>, and <strong>predication</strong> <span class="hu">(predikáció)</span>.</p>

      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>Word-Group Type</th>
              <th>Syntactic Relation &amp; Alternative Name</th>
              <th>Professor's Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Subordinate</strong><br><span class="hu">(alárendelő)</span></td>
              <td><strong>“Dominational”</strong> <span class="hu">(uralmi / alárendelő)</span>: syntactically unequal constituents. A modified <strong>head</strong> <span class="hu">(alaptag)</span> governs a dependent <strong>adjunct</strong> <span class="hu">(bővítmény)</span>. Only the head can substitute for the whole group!</td>
              <td><span class="ling-ex">a pretty girl</span> (head: <code>girl</code>, adjunct: <code>pretty</code>)<br><span class="ling-ex">a book of stories</span> (head: <code>book</code>, prepositional adjunct: <code>of stories</code>)</td>
            </tr>
            <tr>
              <td><strong>2. Coordinate</strong><br><span class="hu">(mellérendelő)</span></td>
              <td><strong>“Equipotent”</strong> <span class="hu">(egyenrangú)</span>: joins elements of equal syntactic rank <span class="hu">(rang)</span> and function; neither element depends on the other.</td>
              <td><span class="ling-ex">Nick and John</span>, <span class="ling-ex">day and night</span>,<br><span class="ling-ex">came and went</span>, <span class="ling-ex">tired but happy</span></td>
            </tr>
            <tr>
              <td><strong>3. Predicative</strong><br><span class="hu">(predikatív)</span></td>
              <td>Combines an NP or objective-case pronoun with a <strong>non-finite verb form</strong> <span class="hu">(igenév: infinitive, gerund, participle)</span>, mirroring a logical subject and predicate in miniature.</td>
              <td><span class="ling-ex">I saw <u>him crossing the street</u>.</span> (Complex Object)<br><span class="ling-ex">They got into the car and drove away, <u>the dog running after them barking</u>.</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>3. Subclassifications of Subordinate Word-Groups</h4>
      <div class="ex-box">
        <div class="ex-box-label">💡 Professor's Examples — Classification by Head Word Class &amp; Structure</div>
        <p><strong>A) By the Word Class of the Head (5 Types):</strong></p>
        <ol>
          <li><strong>Noun-groups</strong> <em>(most common!)</em>: <span class="ling-ex">a sleepless night</span></li>
          <li><strong>Verb-groups</strong> <em>(most common!)</em>: <span class="ling-ex">to work hard</span></li>
          <li><strong>Adjective-groups:</strong> <span class="ling-ex">extremely clever</span></li>
          <li><strong>Adverb-groups:</strong> <span class="ling-ex">quite near</span>, <span class="ling-ex">very quickly</span></li>
          <li><strong>Pronoun-groups:</strong> <span class="ling-ex">some of the students</span></li>
        </ol>
        <p><strong>B) By Structural Complexity:</strong></p>
        <ul>
          <li><strong>Simple (unextended) word-groups</strong> <span class="hu">(egyszerű / bővítetlen)</span> — built from just <em>two</em> notional words: <span class="ling-ex">an interesting book</span>.</li>
          <li><strong>Complex (extended) word-groups</strong> <span class="hu">(összetett / bővített)</span> — built from <em>more than two</em> notional words: <span class="ling-ex">a very interesting book</span>.</li>
        </ul>
      </div>

      <h4>4. Special Focus: Predicative Constructions</h4>
      <div class="tip-box">
        <div class="tip-box-label">⚠️ Exam Tip / Nominative Absolute Participial Construction</div>
        <p>Examiners love asking about the two predicative examples! In <span class="ling-ex">I saw him crossing the street</span>, <code>him crossing the street</code> functions as a <strong>complex object</strong> <span class="hu">(összetett tárgy)</span>. In <span class="ling-ex">They got into the car and drove away, the dog running after them barking</span>, the group <code>the dog running after them barking</code> has its own independent nominal subject (<code>the dog</code>) + participle (<code>running</code>): this is the <strong>Nominative Absolute Participial Construction</strong> <span class="hu">(önálló alanyesetű melléknévi igeneves szerkezet)</span>, functioning as an <strong>adverbial modifier of attending circumstances</strong> <span class="hu">(kísérő körülmény határozója)</span>.</p>
      </div>
    `,
    oralScript: [
      {
        time: "0:00 – 1:15",
        title: "1. Definition of Word-Groups & Free vs. Set Phrases",
        speech: `<p>Below the level of the sentence, English syntax is assembled from intermediate building blocks called word-groups <span class="hu">(szószerkezetek)</span>. A word-group is defined as a combination of two or more notional words <span class="hu">(fogalmi szavak)</span> that do not themselves form a sentence. What separates a word-group from a sentence is that a word-group performs no act of communication <span class="hu">(kommunikációs aktus)</span> and carries no sentence intonation <span class="hu">(mondathanglejtés)</span> of its own. For instance, in the sentence <em>A week of heavy reading had passed since that evening</em>, we can isolate a coherent noun group, <em>a week of heavy reading</em>, and a verb group, <em>had passed since that evening</em>.</p>
        <p>At the outset, we must distinguish free word-groups from set, or phraseological, phrases <span class="hu">(állandósult szókapcsolatok)</span>. Grammar studies free word-groups—combinations assembled afresh <span class="hu">(újonnan összerakva)</span> each time we speak, such as <em>an interesting book</em> or <em>to run quickly</em>. By contrast, set phrases like <em>first aid</em> <span class="hu">(elsősegély)</span> or <em>to take the floor</em> <span class="hu">(felszólalni)</span> are ready-made idioms belonging to the lexicon, functioning much like single words.</p>`
      },
      {
        time: "1:15 – 2:45",
        title: "2. Subordinate ('Dominational') Word-Groups",
        speech: `<p>Free word-groups are held together by three types of syntactic bond <span class="hu">(szintaktikai kötés)</span>: subordination <span class="hu">(alárendelés)</span>, coordination <span class="hu">(mellérendelés)</span>, and predication <span class="hu">(predikáció)</span>, producing subordinate, coordinate, and predicative word-groups respectively.</p>
        <p>First, in a subordinate word-group, the constituents <span class="hu">(alkotóelemek)</span> are syntactically unequal, which is why they are also termed dominational <span class="hu">(uralmi)</span> groups. One element, the head <span class="hu">(alaptag)</span>, is modified by a dependent element called the adjunct <span class="hu">(bővítmény)</span>. Crucially, the head could replace the entire group in a sentence without breaking grammatical structure, whereas the adjunct cannot. In <em>a pretty girl</em>, <em>girl</em> is the head and <em>pretty</em> is the adjunct; in <em>a book of stories</em>, <em>book</em> is the head and <em>of stories</em> is a prepositional adjunct.</p>
        <p>We classify subordinate word-groups in two ways. Sorted by the word class of their head, there are five types: noun-groups like <em>a sleepless night</em>, verb-groups like <em>to work hard</em>, adjective-groups like <em>extremely clever</em>, adverb-groups like <em>quite near</em> or <em>very quickly</em>, and pronoun-groups like <em>some of the students</em>—with noun-groups and verb-groups being by far the most frequent in Modern English. Sorted by structure, they are either simple, or unextended <span class="hu">(bővítetlen)</span>, containing just two notional words like <em>an interesting book</em>, or complex, meaning extended <span class="hu">(bővített)</span>, containing more than two notional words, like <em>a very interesting book</em>.</p>`
      },
      {
        time: "2:45 – 4:00",
        title: "3. Coordinate ('Equipotent') & Predicative Word-Groups",
        speech: `<p>Second, a coordinate word-group joins elements of equal syntactic rank <span class="hu">(rang)</span> and identical function, which is why linguists call them equipotent <span class="hu">(egyenrangú)</span> groups. Examples include <em>Nick and John</em>, <em>day and night</em>, <em>came and went</em>, and <em>tired but happy</em>. In every case, neither element depends syntactically on the other.</p>
        <p>Third, predicative word-groups represent a uniquely English construction. They combine a noun phrase or objective-case <span class="hu">(tárgyesetű)</span> pronoun with a non-finite verb form <span class="hu">(igenév)</span>—an infinitive, gerund, or participle—mirroring, in miniature, the relationship between a logical subject and a logical predicate. For example, in <em>I saw him crossing the street</em>, the sequence <em>him crossing the street</em> is a predicative word-group functioning as a complex object <span class="hu">(összetett tárgy)</span>, where <em>him</em> acts as the logical doer of <em>crossing</em>.</p>`
      },
      {
        time: "4:00 – 5:00",
        title: "4. The Nominative Absolute & Summary",
        speech: `<p>Another striking subtype of predicative word-group appears in the professor's example: <em>They got into the car and drove away, the dog running after them barking</em>. Here, <em>the dog running after them barking</em> has its own nominative noun phrase alongside a participle, detached from the main subject. This special structure is called a Nominative Absolute Participial Construction <span class="hu">(önálló alanyesetű melléknévi igeneves szerkezet)</span>, and it functions syntactically as an adverbial modifier of attending circumstances <span class="hu">(kísérő körülmény határozója)</span>.</p>
        <p>To sum up, word-groups bridge the gap between individual lexemes and full clauses. Through subordination, coordination, and secondary predication, English builds rich phrasal hierarchies before a finite predicate even enters the picture.</p>`
      }
    ],
    followUpQuestions: [
      {
        q: "How can you prove which word is the 'head' in a subordinate word-group?",
        a: "We use the syntactic substitution (distribution) test: the head is the element that can replace the entire word-group in a sentence without making it ungrammatical. For instance, in 'I bought a book of stories', we can substitute 'book' ('I bought a book'), whereas substituting 'of stories' (*'I bought of stories') fails."
      },
      {
        q: "Why don't predicative word-groups count as full clauses if they express predication?",
        a: "Because a true clause requires primary predication anchored by a finite verb marked for tense, mood, and concord. Predicative word-groups like 'him crossing the street' or 'the dog running after them' use non-finite forms (participles, infinitives, gerunds), so they express only secondary predication and cannot stand alone as independent sentences."
      },
      {
        q: "Why isn't 'a book' considered a word-group on its own?",
        a: "By definition, a word-group must combine at least two notional (lexical) words. In 'a book', the indefinite article 'a' is a functional grammatical word rather than a notional word; however, 'an interesting book' contains two notional words ('interesting' and 'book'), forming a simple unextended noun-group."
      }
    ],
    vocab: [
      { en: "notional words", hu: "fogalmi (önálló jelentésű) szavak", note: "Főnév, ige, melléknév, határozószó – szemben a viszonyszavakkal." },
      { en: "free word-group vs. set phrase", hu: "szabad szószerkezet vs. állandósult szókapcsolat", note: "an interesting book (szintaxis) vs. first aid, to take the floor (szókincs)." },
      { en: "dominational (subordinate) group", hu: "alárendelő szószerkezet", note: "Szintaktikailag egyenlőtlen tagok: alaptag (head) + bővítmény (adjunct)." },
      { en: "head & adjunct", hu: "alaptag és bővítmény", note: "a pretty girl -> girl (head), pretty (adjunct)." },
      { en: "unextended vs. extended group", hu: "egyszerű (bővítetlen) vs. összetett (bővített) szószerkezet", note: "an interesting book (2 fogalmi szó) vs. a very interesting book (2+)." },
      { en: "equipotent (coordinate) group", hu: "mellérendelő (egyenrangú) szószerkezet", note: "Azonos szintaktikai rangú tagok (Nick and John, tired but happy)." },
      { en: "predicative word-group", hu: "predikatív szószerkezet", note: "Főnév/tárgyesetű névmás + igenév (másodlagos predikáció)." },
      { en: "complex object", hu: "összetett tárgy", note: "I saw him crossing the street (him + crossing)." },
      { en: "Nominative Absolute Participial Construction", hu: "önálló alanyesetű melléknévi igeneves szerkezet", note: "...the dog running after them barking." },
      { en: "attending circumstances", hu: "kísérő körülmények (határozója)", note: "A Nominative Absolute mondatrészi szerepe." }
    ]
  },

  /* ========================================================================
     QUESTION 3B.3
     ======================================================================== */
  {
    id: "t3b-q3",
    topicId: "topic-3b",
    topicBadge: "Topic 3 (Part 2)",
    topicTitle: "Topic 3 (Part 2): Sentence Structure & Word-Groups",
    topicHuTitle: "3. Témakör (2. rész): Mondatszerkezet, szószerkezetek és mondattípusok",
    qNum: "3B.3",
    title: "3. Communicative Structure of the Sentence (Functional Sentence Perspective)",
    huTitle: "A mondat kommunikatív szerkezete (FSP: Téma és Réma, a Prágai Iskola és a 7 réma-kiemelő eszköz)",
    source: "Lectures 4-6.pdf • Theme 5 (Sections 4 & 5)",
    summary: "A nyelvtani szerkezet mellett minden megnyilatkozásnak van egy kommunikatív (információs) szerkezete is, amelyet a Prágai Nyelvészeti Iskola által kidolgozott funkcionális mondatperspektíva (FSP / aktuális tagolás) ír le. A felelet bemutatja a Téma (adott információ), az átmeneti elem és a Réma (új információs mag) fogalmát, az egyenes és fordított aktuális tagolást, a csak rémát tartalmazó mondatokat, valamint az angol nyelv mind a 7 réma-kiemelő nyelvi eszközét.",
    keyPoints: [
      "Prague Linguistic School & Functional Sentence Perspective (FSP / Actual Division of the Sentence)",
      "Informative dynamism: Theme (given starting point), Transitional stretch, and Rheme (new informative core)",
      "Direct actual division ('Max bounded forward') vs. Reverse actual division ('Through the open window came the purr...')",
      "Context dependency ('The box is empty', 'a girl -> The girl') & undivided rheme-only sentences ('It is raining', 'Shop and office windows were smashed')",
      "All 7 linguistic devices for marking the Rheme in English (indefinites, existential 'there', 'it'-clefts, agentive 'by'-passives, particles, inversion, logical stress)"
    ],
    notesHtml: `
      <h4>1. Functional Sentence Perspective (FSP) &amp; The Prague School</h4>
      <div class="def-box">
        <div class="def-box-label">📘 Key Definition</div>
        <p><strong>Functional Sentence Perspective (FSP)</strong> <span class="hu">(funkcionális mondatperspektíva)</span>—originally called the <strong>Actual Division of the Sentence</strong> <span class="hu">(a mondat aktuális tagolása)</span> and developed by scholars of the <strong>Prague Linguistic School</strong> <span class="hu">(Prágai Nyelvészeti Iskola)</span>—studies how a sentence organizes information in connected speech <span class="hu">(összefüggő beszéd)</span> according to its <strong>informative dynamism</strong> <span class="hu">(információs dinamizmus)</span>.</p>
      </div>
      <ul>
        <li><strong>Theme</strong> <span class="hu">(téma)</span>: The starting point of the utterance <span class="hu">(a megnyilatkozás kiindulópontja)</span>—what is being spoken about. Corresponds to <strong>known / “given” information</strong> <span class="hu">(adott / ismert információ)</span> recoverable from context.</li>
        <li><strong>Transitional Element</strong> <span class="hu">(átmeneti elem)</span>: An optional intermediate stretch linking theme and rheme.</li>
        <li><strong>Rheme</strong> <span class="hu">(réma)</span>: The <mark>informative core (communicative centre)</mark> <span class="hu">(információs mag / központ)</span>—what is actually said about the theme. Corresponds to <strong>genuinely “new” information</strong>.</li>
      </ul>

      <h4>2. Direct vs. Reverse Actual Division &amp; Context Dependency</h4>
      <div class="ex-box">
        <div class="ex-box-label">💡 Professor's Examples — Alignment with Syntax &amp; Context</div>
        <ul>
          <li><strong>Direct Actual Division</strong> <span class="hu">(egyenes aktuális tagolás)</span>: Because English has fixed word order, Theme usually aligns with Subject and Rheme with Predicate:
            <ul>
              <li><span class="ling-ex">Max bounded forward.</span> → Theme = <code>Max</code> (subject); Rheme = <code>bounded forward</code> (predicate group).</li>
              <li><span class="ling-ex">Again Charlie is being too clever!</span> → Theme = <code>Charlie</code>; Transitional = <code>again</code>; Rheme = <code>too clever</code>.</li>
            </ul>
          </li>
          <li><strong>Reverse Actual Division</strong> <span class="hu">(fordított aktuális tagolás)</span>: Rheme is carried by the Subject placed at the end, while Theme is carried by the fronted adverbial/predicate:
            <ul>
              <li><span class="ling-ex">Through the open window came <u>the purr of an approaching motor car</u>.</span> (Rheme = end subject phrase!)</li>
            </ul>
          </li>
          <li><strong>Role of Situational &amp; Discourse Context:</strong>
            <ul>
              <li>Shared situation: <span class="ling-ex">The box is empty.</span> (Both looking at the box → <code>The box</code> = Theme; <code>is empty</code> = Rheme.)</li>
              <li>Discourse progression: <span class="ling-ex">They saw <u>a girl</u> walking along the path. <u>The girl</u> had <u>a little basket</u> in her hand.</span> (<code>a girl</code> starts as new → becomes <code>The girl</code> [Theme] in sentence 2, while <code>a little basket</code> is the new Rheme.)</li>
            </ul>
          </li>
          <li><strong>Undivided (Rheme-Only) Sentences:</strong> Sentences conveying <em>only new information</em> resist a theme-rheme split because no “given” element exists:
            <ul>
              <li>Impersonal dummy-<code>it</code> sentences: <span class="ling-ex">It is raining.</span> / <span class="ling-ex">It is morning.</span></li>
              <li>Agentless event-reporting passives: <span class="ling-ex">Shop and office windows were smashed.</span></li>
            </ul>
          </li>
        </ul>
      </div>

      <h4>3. The 7 Linguistic Devices for Marking the Rheme in English</h4>
      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Rheme-Marking Device</th>
              <th>How It Works &amp; Professor's Exact Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1</strong></td>
              <td><strong>Indefinite article &amp; indefinite pronouns</strong></td>
              <td>Flags unfamiliar entities not yet known to the listener:<br><span class="ling-ex"><u>A man</u> walked into the room.</span> / <span class="ling-ex"><u>Any explanation</u> will suit me.</span></td>
            </tr>
            <tr>
              <td><strong>2</strong></td>
              <td><strong>Existential <code>there is / there are</code></strong></td>
              <td>Introduces brand-new rhematic entities into discourse:<br><span class="ling-ex">There was <u>a sound of footsteps</u>.</span> / <span class="ling-ex">There are <u>some books</u> on the table.</span></td>
            </tr>
            <tr>
              <td><strong>3</strong></td>
              <td><strong>Emphatic <code>it</code>-clefts</strong> <span class="hu">(hasított mondatok)</span></td>
              <td>Complex sentence placing focused Rheme right after <code>It was...</code>:<br><span class="ling-ex">It was <u>Laura</u> who had seen him.</span> / <span class="ling-ex">It was <u>at my mother's</u> that I met them.</span></td>
            </tr>
            <tr>
              <td><strong>4</strong></td>
              <td><strong>Agentive passive with <code>by</code>-phrase</strong></td>
              <td>Places informational peak <span class="hu">(csúcs)</span> on the agent after <code>by</code>:<br><span class="ling-ex">I was awoken <u>by a knock at the door</u>.</span> / <span class="ling-ex">Our house was built <u>by my grandfather</u>.</span><br><em>(Note: non-agentive <span class="ling-ex">The little boy was taken to hospital</span> has ordinary theme-rheme division!)</em></td>
            </tr>
            <tr>
              <td><strong>5</strong></td>
              <td><strong>Intensifying particles</strong> <span class="hu">(nyomatékosító partikulák)</span></td>
              <td>Adds emotionally coloured focus onto the rheme:<br><span class="ling-ex"><u>Even</u> Mr. Brown had a part in the general debate.</span> / <span class="ling-ex">We were <u>so</u> impressed to see him in this play.</span></td>
            </tr>
            <tr>
              <td><strong>6</strong></td>
              <td><strong>Inversion</strong> <span class="hu">(fordított szórend)</span></td>
              <td>Fronts the Rheme before the Theme for marked emphatic effect:<br><span class="ling-ex"><u>Magic words</u> you are speaking, Nancy.</span> / <span class="ling-ex"><u>How well</u> you look!</span></td>
            </tr>
            <tr>
              <td><strong>7</strong></td>
              <td><strong>Intonation &amp; Logical Stress</strong> <span class="hu">(logikai hangsúly)</span></td>
              <td>Universal spoken marker—strongest stress always falls on the Rheme:<br>• <span class="ling-ex">I have bought a <strong>DRESS</strong> for Mother.</span> (Rheme = <code>dress</code>)<br>• <span class="ling-ex"><strong>I</strong> have bought a dress for Mother.</span> (Rheme shifts onto Subject <code>I</code>!)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="tip-box">
        <div class="tip-box-label">⚠️ Exam Tip / Intonation Overrides Word Order</div>
        <p>Always conclude your FSP answer with the <code>dress</code> minimal pair! It proves that identical words and identical grammatical syntax can receive completely different communicative structures simply by shifting <strong>logical stress</strong> <span class="hu">(logikai hangsúly)</span> from <span class="ling-ex">DRESS</span> to <span class="ling-ex">I</span>.</p>
      </div>
    `,
    oralScript: [
      {
        time: "0:00 – 1:15",
        title: "1. Functional Sentence Perspective: Theme, Transition & Rheme",
        speech: `<p>Alongside its grammatical structure of subject and predicate, every sentence possesses a communicative structure <span class="hu">(kommunikatív szerkezet)</span> that organizes information for the listener. The framework that investigates this dimension is called Functional Sentence Perspective <span class="hu">(funkcionális mondatperspektíva)</span>, originally termed the Actual Division of the Sentence <span class="hu">(aktuális tagolás)</span> by scholars of the Prague Linguistic School <span class="hu">(Prágai Nyelvészeti Iskola)</span>. Its goal is to uncover the informative role each sentence part plays within connected speech <span class="hu">(összefüggő beszéd)</span>.</p>
        <p>According to FSP, utterances are organized around two core poles—the theme <span class="hu">(téma)</span> and the rheme <span class="hu">(réma)</span>—occasionally separated by an intermediate transitional stretch <span class="hu">(átmeneti szakasz)</span>. The theme is the starting point of the utterance, representing known or given information <span class="hu">(adott információ)</span> already shared in context. The rheme is the informative core, conveying genuinely new information about the theme. Together they reflect the informative dynamism <span class="hu">(információs dinamizmus)</span> of speech.</p>`
      },
      {
        time: "1:15 – 2:30",
        title: "2. Direct vs. Reverse Division, Context & Rheme-Only Sentences",
        speech: `<p>Because English has a relatively fixed word order, the communicative split usually aligns with grammatical syntax: the theme coincides <span class="hu">(egybeesik)</span> with the subject, and the rheme coincides with the predicate group. This is called direct actual division <span class="hu">(egyenes aktuális tagolás)</span>. For example, in <em>Max bounded forward</em>, <em>Max</em> is the theme and <em>bounded forward</em> is the rheme; in <em>Again Charlie is being too clever!</em>, <em>Charlie</em> is the theme, <em>again</em> acts as a transitional element, and <em>too clever</em> is the rheme. Conversely, when the rheme is carried by an end-positioned subject and the theme by the predicate or adverbial, we get reverse actual division <span class="hu">(fordított tagolás)</span>, as in <em>Through the open window came the purr of an approaching motor car</em>.</p>
        <p>Context heavily governs FSP. If two people are looking at a box and one says <em>The box is empty</em>, <em>the box</em> is the shared theme and <em>is empty</em> is the rheme. Similarly, in <em>They saw a girl walking along the path. The girl had a little basket in her hand</em>, <em>a girl</em> enters as new information, then becomes the given theme <em>The girl</em> in sentence two, where <em>a little basket</em> is the new rheme. Notably, sentences conveying exclusively new information resist division altogether <span class="hu">(nem tagolhatók)</span>, including dummy-<em>it</em> sentences like <em>It is raining</em> or <em>It is morning</em>, and agentless passives like <em>Shop and office windows were smashed</em>.</p>`
      },
      {
        time: "2:30 – 4:10",
        title: "3. Seven Linguistic Devices for Marking the Rheme (1–6)",
        speech: `<p>English possesses seven dedicated structural devices to signal where the rheme falls. First, the indefinite article and indefinite pronouns flag unfamiliar rhematic entities, as in <em>A man walked into the room</em> or <em>Any explanation will suit me</em>. Second, existential <em>there is</em> and <em>there are</em> constructions introduce new participants into discourse, such as <em>There was a sound of footsteps</em> or <em>There are some books on the table</em>.</p>
        <p>Third, complex sentences built with emphatic <em>it</em>—known as <em>it</em>-clefts <span class="hu">(hasított mondatok)</span>—explicitly isolate the rheme right after <em>it was</em>, as in <em>It was Laura who had seen him</em> and <em>It was at my mother's that I met them</em>. Fourth, passive constructions with an explicit <em>by</em>-phrase place the informational peak <span class="hu">(csúcs)</span> on the agent, like <em>I was awoken by a knock at the door</em> or <em>Our house was built by my grandfather</em>—though an ordinary agentless passive like <em>The little boy was taken to hospital</em> simply keeps a standard theme-rheme split.</p>
        <p>Fifth, intensifying particles <span class="hu">(nyomatékosító partikulák)</span> highlight the rheme emotionally, as in <em>Even Mr. Brown had a part in the general debate</em> or <em>We were so impressed to see him in this play</em>. Sixth, inversion <span class="hu">(fordított szórend)</span> reverses normal word order so that an emphatic rheme precedes the theme, as in <em>Magic words you are speaking, Nancy</em> or <em>How well you look!</em>.</p>`
      },
      {
        time: "4:10 – 5:00",
        title: "4. Intonation as Universal Marker & Conclusion",
        speech: `<p>Seventh and finally, intonation <span class="hu">(hanglejtés)</span> serves as the universal marker across spoken English, because the rheme always attracts the strongest logical stress <span class="hu">(logikai hangsúly)</span>. If I say <em>I have bought a DRESS for Mother</em>, stressing <em>dress</em> marks the object as the rheme. Yet if I say <em>I have bought a dress for Mother</em>, placing heavy stress on <em>I</em>, the rheme shifts straight onto the subject itself.</p>
        <p>In conclusion, Functional Sentence Perspective shows that grammatical syntax and communicative structure work hand in hand, enabling speakers to repackage identical grammar to fit any conversational context.</p>`
      }
    ],
    followUpQuestions: [
      {
        q: "Why does 'A man walked into the room' illustrate tension between English syntax and FSP?",
        a: "In English, the subject normally occupies the initial position, which FSP typically reserves for the known Theme. However, 'A man' carries the indefinite article, signalling brand-new Rhematic information right at the start of the sentence—demonstrating that indefinite articles can override initial position to mark a subject as Rheme."
      },
      {
        q: "Why can't 'It is raining' or 'Shop and office windows were smashed' be divided into Theme and Rheme?",
        a: "Because neither sentence contains an established, contextually 'given' entity to serve as a starting Theme. Dummy 'it' has zero referential meaning, and 'Shop and office windows were smashed' announces an entire unexpected event out of the blue, making the whole utterance purely rhematic."
      },
      {
        q: "Does every passive sentence use the passive voice to mark an emphatic Rheme at the end?",
        a: "No! Only agentive passives with a 'by'-phrase—such as 'Our house was built by my grandfather'—place special rhematic focus on the end agent. Non-agentive passives like 'The little boy was taken to hospital' simply make 'the little boy' the given Theme and 'was taken to hospital' the ordinary Rheme."
      }
    ],
    vocab: [
      { en: "Functional Sentence Perspective (FSP)", hu: "funkcionális mondatperspektíva", note: "A Prágai Iskola elmélete a mondat információs tagolásáról." },
      { en: "Actual Division of the Sentence", hu: "a mondat aktuális tagolása", note: "Az FSP eredeti elnevezése (Mathesius / Firbas)." },
      { en: "Theme vs. Rheme", hu: "téma (adott alap) vs. réma (új információs mag)", note: "Miről beszélünk vs. mit állítunk róla." },
      { en: "informative dynamism", hu: "információs dinamizmus", note: "Az ismert (given) információtól az új (new) felé haladó közlési ív." },
      { en: "direct / reverse actual division", hu: "egyenes / fordított aktuális tagolás", note: "Téma=Alany, Réma=Állítmány vs. fordítva (Through the open window came...)." },
      { en: "it-cleft construction", hu: "hasított mondat (kiemelő 'it' szerkezet)", note: "It was Laura who had seen him." },
      { en: "existential construction", hu: "egzisztenciális (létezést kifejező) szerkezet", note: "There was a sound of footsteps (új réma bevezetése)." },
      { en: "intensifying particles", hu: "nyomatékosító partikulák", note: "even, only, so, just (Even Mr. Brown...)." },
      { en: "logical stress", hu: "logikai (értelmi) hangsúly", note: "Élőbeszédben mindig a rémára eső legerősebb hangsúly." }
    ]
  },

  /* ========================================================================
     QUESTION 3B.4
     ======================================================================== */
  {
    id: "t3b-q4",
    topicId: "topic-3b",
    topicBadge: "Topic 3 (Part 2)",
    topicTitle: "Topic 3 (Part 2): Sentence Structure & Word-Groups",
    topicHuTitle: "3. Témakör (2. rész): Mondatszerkezet, szószerkezetek és mondattípusok",
    qNum: "3B.4",
    title: "4. Structural Types of Sentences (and Communicative Types & Subordinate Clauses)",
    huTitle: "A mondatok szerkezeti (és kommunikációs) típusai: egyszerű és összetett mondatok, mellékmondatok",
    source: "Lectures 4-6.pdf • Theme 6 (Sections 1, 2 & 3)",
    summary: "A mondatok osztályozhatók kommunikációs céljuk szerint (kijelentő, kérdő – 4 altípussal –, felszólító és felkiáltó), valamint szerkezeti felépítésük, vagyis a predikációs viszonyok száma szerint. Ez a felelet áttekinti az egyszerű (monopredikatív: egy- és kéttagú, bővítetlen és bővített) és az összetett (polipredikatív: mellérendelő compound és alárendelő complex) mondatokat, a tagmondatok kapcsolódási módjait (syndetic, polysyndetic, asyndetic, inverzió), valamint a mellékmondatok összes funkcionális típusát.",
    keyPoints: [
      "Communicative taxonomy: Declarative, Imperative, Exclamatory, and Interrogative (Yes-No, Wh-, Alternative, Tag questions)",
      "Simple ('monopredicative') sentences: Two-member (unexpanded vs. expanded) and One-member (substantival vs. verbal)",
      "Composite ('polypredicative') sentences: Compound vs. Complex, main-clause properties, and 3 linking modes (syndetic/polysyndetic, asyndetic, inversion)",
      "Nominal clauses (subject, anticipatory-'it', predicative, object) & 4 Relative clause types (restrictive, descriptive, continuative, appositive)",
      "4 Adverbial clause groups: Time/Place, Manner/Comparison, 6 Circumstantial types (incl. 3 conditionals & concession), and Parenthetical clauses"
    ],
    notesHtml: `
      <h4>1. Communicative Types of Sentences (Quick Overview)</h4>
      <p>Classified by <strong>communicative purpose</strong> <span class="hu">(közlési cél)</span> and the listener response invited, sentences divide into:</p>
      <ul>
        <li><strong>Declarative</strong> <span class="hu">(kijelentő)</span> — conveys information; prompts a signal of attention: <span class="ling-ex">The book is interesting.</span></li>
        <li><strong>Imperative</strong> <span class="hu">(felszólító)</span> — expresses <strong>inducement</strong> <span class="hu">(rábírás / felszólítás)</span>; prompts compliance or refusal <span class="hu">(teljesítés vagy elutasítás)</span>: <span class="ling-ex">Give me the book!</span> / <span class="ling-ex">“Shut the piano and let's go.” – Diana closed the piano without noise and rose.</span></li>
        <li><strong>Interrogative</strong> <span class="hu">(kérdő)</span> — requests information in a question-answer pair (<strong>4 subtypes</strong>):
          <ol>
            <li><em>Yes-no questions:</em> <span class="ling-ex">Have you brought my book? – Yes / No.</span></li>
            <li><em>Wh-questions</em> (open range): <span class="ling-ex">What's your name? – Nick / Ann / David.</span></li>
            <li><em>Alternative questions:</em> <span class="ling-ex">Would you like to go for a walk or stay at home? – I'd rather stay at home.</span></li>
            <li><em>Tag questions</em> <span class="hu">(utókérdések)</span> — most heavily induced <span class="hu">(leginkább rávezető)</span>, seeking confirmation: <span class="ling-ex">Joan recognized you, didn't she?</span></li>
          </ol>
        </li>
        <li><strong>Exclamatory</strong> <span class="hu">(felkiáltó)</span> (4th type added by some grammarians; <code>what/how</code> + S-V order): <span class="ling-ex">What a fine watch he received for his birthday!</span> / <span class="ling-ex">How nice to see you again!</span></li>
      </ul>

      <h4>2. Structural Types: Simple (“Monopredicative”) vs. Composite (“Polypredicative”)</h4>
      <div class="def-box">
        <div class="def-box-label">📘 Key Definition</div>
        <p>Structural classification counts how many subject-predicate relationships a sentence contains. <strong>Simple sentences</strong> are <mark>monopredicative</mark> <span class="hu">(egyetlen predikációjú)</span>, whereas <strong>composite sentences</strong> <span class="hu">(összetett mondatok)</span> are <mark>polypredicative</mark> <span class="hu">(több predikációjú)</span>, containing two or more clauses.</p>
      </div>

      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>Structural Category</th>
              <th>Subtypes &amp; Defining Features</th>
              <th>Professor's Exact Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Simple: Two-Member</strong><br><span class="hu">(kéttagú egyszerű)</span></td>
              <td>• <strong>Unexpanded</strong> <span class="hu">(bővítetlen)</span>: obligatory core only.<br>• <strong>Expanded</strong> <span class="hu">(bővített)</span>: adds optional secondary modifiers.</td>
              <td>• <span class="ling-ex">The boy is sleeping.</span> / <span class="ling-ex">Tom wrote a letter.</span><br>• <span class="ling-ex">The tall trees by the island shore were shaking violently in the wind.</span> (core: <code>the trees were shaking</code> + attr. <code>tall</code>, place <code>by the island shore</code>, manner <code>violently</code>, prep. obj. <code>in the wind</code>)</td>
            </tr>
            <tr>
              <td><strong>Simple: One-Member</strong><br><span class="hu">(egytagú egyszerű)</span></td>
              <td>• <strong>Substantival</strong> <span class="hu">(névszói)</span>: NP only, no verb.<br>• <strong>Verbal</strong> <span class="hu">(igei)</span>: impersonal dummy-<code>it</code> sentences.</td>
              <td>• <span class="ling-ex">Morning.</span> / <span class="ling-ex">Autumn.</span> / <span class="ling-ex">Another day of fog.</span><br>• <span class="ling-ex">It's getting dark.</span> / <span class="ling-ex">It's raining.</span> / <span class="ling-ex">It's ten o'clock.</span> / <span class="ling-ex">It's not very far from here.</span></td>
            </tr>
            <tr>
              <td><strong>Composite: Compound</strong><br><span class="hu">(mellérendelő összetett)</span></td>
              <td>Two or more independent/coordinate clauses of equal syntactic status.</td>
              <td><span class="ling-ex">The wind blew and the rain poured.</span></td>
            </tr>
            <tr>
              <td><strong>Composite: Complex</strong><br><span class="hu">(alárendelő összetett)</span></td>
              <td>Exactly <strong>one main clause</strong> <span class="hu">(főmondat)</span> + one or more embedded <strong>subordinate clauses</strong> <span class="hu">(mellékmondatok)</span>.</td>
              <td><span class="ling-ex">I didn't know where he had gone.</span><br><span class="ling-ex">If you compare Lee with Kim, you'll find Kim is taller.</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul>
        <li><strong>Main Clause Properties:</strong> A main clause may not stand alone if a subordinate clause fills its obligatory subject slot (<strong>clausal subject</strong>: <span class="ling-ex"><u>That Chris liked Lee so much</u> didn't surprise me</span> → replaceable by <code>It</code>) or complement slot (<strong>clausal predicative</strong>: <span class="ling-ex">The problem is <u>that she doesn't love him at all</u></span> → replaceable by <code>difficult</code>). Only the main clause can undergo subject-auxiliary inversion for a yes-no question or take a tag question!</li>
        <li><strong>3 Ways of Linking Clauses:</strong>
          <ol>
            <li><strong>Syndetic</strong> <span class="hu">(kötőszós)</span>: uses conjunctions/connectives (<span class="ling-ex">It was very cold, and the children stayed at home</span>; <span class="ling-ex">I know where he lives</span>). Repeating <code>and/or</code> before every clause for rhetorical effect is <strong>polysyndetic coordination</strong> <span class="hu">(többszörös kötőszós)</span>: <span class="ling-ex">The wind roared, and the lightning flashed, and the clouds raced across the sky.</span></li>
            <li><strong>Asyndetic</strong> <span class="hu">(kötőszó nélküli)</span>: no conjunction, linked by comma/semicolon/colon or intonation alone.</li>
            <li><strong>Inverted word order</strong> signalling subordination without <code>if</code>: <span class="ling-ex">Had she been near him, she would have told him everything.</span></li>
          </ol>
        </li>
      </ul>

      <h4>3. Functional Types of Subordinate Clauses</h4>
      <div class="ex-box">
        <div class="ex-box-label">💡 Professor's Complete Inventory of Subordinate Clauses</div>
        <p><strong>A) Nominal Clauses</strong> <span class="hu">(főnévi értékű mellékmondatok — refer to abstract events/facts/ideas)</span>:</p>
        <ul>
          <li><em>Subject clause:</em> <span class="ling-ex"><u>That we need a larger computer</u> is obvious.</span> OR extraposed after anticipatory placeholder <code>it</code> (forming a compound subject): <span class="ling-ex"><u>It</u> was evident <u>that he did not understand anything</u>.</span></li>
          <li><em>Predicative clause</em> (after copula <code>be, seem, look</code>): <span class="ling-ex">The trouble is <u>that I don't know him at all</u>.</span></li>
          <li><em>Object clause:</em> non-prepositional (<span class="ling-ex">I noticed <u>that he spoke English well enough</u></span>) or prepositional with detached end-preposition (<span class="ling-ex">I don't understand <u>what they are talking about</u></span>).</li>
        </ul>

        <p><strong>B) Relative (Attributive) Clauses — 4 Subtypes</strong> <span class="hu">(jelzői / vonatkozó mellékmondatok)</span>:</p>
        <ol>
          <li><em>Restrictive</em> <span class="hu">(szűkítő)</span> (<code>the</code> + specific subset): <span class="ling-ex">I met the students <u>who had not read the book</u>.</span></li>
          <li><em>Descriptive / non-restrictive</em> <span class="hu">(leíró)</span> (<code>a</code> + characteristic): <span class="ling-ex">At last we found a place <u>where we could make a fire</u>.</span></li>
          <li><em>Continuative</em> <span class="hu">(folytatólagos)</span> (proper name; <code>≈ and + pronoun</code>): <span class="ling-ex">I phoned Mr. Smith, <u>who recognized me at once</u>.</span></li>
          <li><em>Appositive</em> <span class="hu">(értelmező)</span> (clarifies abstract noun or pronoun): <span class="ling-ex">The news <u>that John had married Helen</u> made a stir among their friends.</span> / <span class="ling-ex">I remember the time <u>when we went to school together</u>.</span> / <span class="ling-ex">I can't agree with all <u>that you are telling me</u>.</span></li>
        </ol>

        <p><strong>C) Adverbial Clauses — 4 Functional Groups</strong> <span class="hu">(határozói mellékmondatok)</span>:</p>
        <ol>
          <li><strong>Localization (Time &amp; Place):</strong> Time (<span class="ling-ex">We lived in London <u>when the war ended</u></span>); Place (<span class="ling-ex">The swimmers gathered <u>where the beach formed a small mound</u></span>).</li>
          <li><strong>Action Qualification (Manner &amp; Comparison — answer <em>how?</em>):</strong> Manner (<span class="ling-ex">You talk to him <u>as if he were your boss</u></span>); Comparison (<span class="ling-ex">That summer he took a longer holiday <u>than he had done before</u></span>).</li>
          <li><strong>Circumstantial Relations (6 types):</strong>
            <ul>
              <li><em>Attendant circumstances</em> <span class="hu">(kísérő körülmény)</span>: <span class="ling-ex"><u>As the reception was going on</u>, Mr. Brown talked to his business partners.</span></li>
              <li><em>Condition (3 subtypes + inversion):</em> Real/open (<span class="ling-ex">Read the paper <u>if you don't believe me</u></span>); Unreal at present (<span class="ling-ex"><u>If you drove carefully</u>, you would not have so many accidents</span>); Unreal in the past (<span class="ling-ex"><u>If you had brushed your teeth carefully</u>, you would have had fewer cavities</span>); Inverted (<span class="ling-ex"><u>Had you driven more carefully</u>, you would not have had so many accidents</span>).</li>
              <li><em>Cause:</em> <span class="ling-ex">I opened my umbrella <u>because it was raining</u>.</span></li>
              <li><em>Purpose</em> (with <code>may/might/should</code>): <span class="ling-ex">He stepped back <u>so that she might see everything well</u>.</span></li>
              <li><em>Result</em> (unintended outcome): <span class="ling-ex">He was so tired <u>that he could hardly move</u>.</span></li>
              <li><em>Concession</em> <span class="hu">(megengedő)</span>: <span class="ling-ex"><u>Though she disapproved of their endless discussions</u>, she had to put up with them.</span> + inverted predicative pattern: <span class="ling-ex"><u>Clever as he was</u>, he failed to grasp the idea.</span></li>
            </ul>
          </li>
          <li><strong>Parenthetical (Insertive) Clauses</strong> <span class="hu">(közbevetett tagmondatok)</span>: Hedge or modify what the sentence asserts (<span class="ling-ex">Jack has called here twice this morning, <u>if I am not mistaken</u></span>); may be coordinate (<span class="ling-ex">Jim said, <u>and I quite agree with him</u>, that Helen is very stubborn</span>) or subordinate (<span class="ling-ex">Jim said, <u>though I don't quite agree with him</u>, that Helen is very stubborn</span>).</li>
        </ol>
      </div>

      <div class="tip-box">
        <div class="tip-box-label">⚠️ Exam Tip / Appositive vs. Restrictive Relative Clauses</div>
        <p>Notice that in the appositive clause <span class="ling-ex">The news that John had married Helen...</span>, <code>that</code> is a conjunction spelling out the exact content of the abstract noun <code>news</code> (you cannot replace <code>that</code> with <code>which</code>!), whereas in <span class="ling-ex">the students who had not read the book</span>, <code>who</code> is a relative pronoun functioning as subject inside the clause.</p>
      </div>
    `,
    oralScript: [
      {
        time: "0:00 – 1:10",
        title: "1. Communicative & Simple ('Monopredicative') Sentences",
        speech: `<p>Sentences are classified along communicative and structural dimensions. Communicatively, sentences convey information as declaratives <span class="hu">(kijelentő)</span> (<em>The book is interesting</em>), express inducement <span class="hu">(felszólítás)</span> as imperatives (<em>Give me the book!</em>; <em>Shut the piano and let's go</em>), request information as interrogatives—yes-no, wh-, alternative, and confirmation-seeking tag questions <span class="hu">(utókérdések)</span> (<em>Joan recognized you, didn't she?</em>)—or voice strong emotion as exclamatories (<em>What a fine watch he received for his birthday!</em>; <em>How nice to see you again!</em>).</p>
        <p>Structurally, we count subject-predicate relationships. Simple sentences are monopredicative <span class="hu">(egyetlen predikációjú)</span>. Two-member sentences are unexpanded <span class="hu">(bővítetlen)</span> (<em>The boy is sleeping</em>; <em>Tom wrote a letter</em>) or expanded <span class="hu">(bővített)</span>, like <em>The tall trees by the island shore were shaking violently in the wind</em>, expanding <em>the trees were shaking</em> with an attribute, place and manner adverbials, and a prepositional object. One-member sentences are substantival <span class="hu">(névszói)</span> (<em>Morning. Autumn. Another day of fog.</em>) or verbal with dummy <em>it</em> (<em>It's raining</em>; <em>It's ten o'clock</em>).</p>`
      },
      {
        time: "1:10 – 2:25",
        title: "2. Composite ('Polypredicative') Sentences & Clause Linking",
        speech: `<p>Composite sentences <span class="hu">(összetett mondatok)</span> are polypredicative <span class="hu">(több predikációjú)</span>. Compound sentences <span class="hu">(mellérendelő összetettek)</span> join equal independent clauses (<em>The wind blew and the rain poured</em>), whereas complex sentences <span class="hu">(alárendelő összetettek)</span> embed subordinate clauses inside one main clause (<em>I didn't know where he had gone</em>). A main clause cannot stand alone when containing a clausal subject (<em>That Chris liked Lee so much didn't surprise me</em>) or clausal predicative (<em>The problem is that she doesn't love him at all</em>), yet only the main clause undergoes yes-no inversion or takes a tag question.</p>
        <p>Clauses link syndetically <span class="hu">(kötőszóval)</span> via conjunctions—including rhetorical polysyndetic coordination <span class="hu">(többszörös kötőszós)</span> (<em>The wind roared, and the lightning flashed, and the clouds raced across the sky</em>)—asyndetically <span class="hu">(kötőszó nélkül)</span> via punctuation and intonation, or through inversion signalling subordination (<em>Had she been near him, she would have told him everything</em>).</p>`
      },
      {
        time: "2:25 – 3:45",
        title: "3. Subordinate Clauses: Nominal & Four Relative Types",
        speech: `<p>Functionally, nominal clauses <span class="hu">(főnévi mellékmondatok)</span> denote abstract facts or ideas. They serve as subject clauses—initial (<em>That we need a larger computer is obvious</em>) or after anticipatory <em>it</em> (<em>It was evident that he did not understand anything</em>)—as predicative clauses after a copula (<em>The trouble is that I don't know him at all</em>), or as object clauses (<em>I noticed that he spoke English well enough</em>; prepositional <em>I don't understand what they are talking about</em>).</p>
        <p>Relative, or attributive, clauses <span class="hu">(jelzői mellékmondatok)</span> have four subtypes: restrictive after <em>the</em> (<em>I met the students who had not read the book</em>), descriptive after <em>a</em> (<em>At last we found a place where we could make a fire</em>), continuative with proper names meaning <em>and he</em> (<em>I phoned Mr. Smith, who recognized me at once</em>), and appositive <span class="hu">(értelmező)</span> unpacking abstract nouns or pronouns (<em>The news that John had married Helen made a stir among their friends</em>).</p>`
      },
      {
        time: "3:45 – 5:00",
        title: "4. The Four Groups of Adverbial Clauses",
        speech: `<p>Adverbial clauses <span class="hu">(határozói mellékmondatok)</span> form four groups. Group one marks time and place localization (<em>We lived in London when the war ended</em>; <em>The swimmers gathered where the beach formed a small mound</em>). Group two qualifies manner (<em>You talk to him as if he were your boss</em>) and comparison (<em>That summer he took a longer holiday than he had done before</em>).</p>
        <p>Group three covers six circumstantial relations: attendant circumstances <span class="hu">(kísérő körülmény)</span> (<em>As the reception was going on, Mr. Brown talked to his business partners</em>); three conditionals—real open (<em>Read the paper if you don't believe me</em>), unreal present (<em>If you drove carefully, you would not have so many accidents</em>), and unreal past (<em>If you had brushed your teeth carefully, you would have had fewer cavities</em>)—plus cause (<em>because it was raining</em>), purpose (<em>so that she might see everything well</em>), result (<em>so tired that he could hardly move</em>), and concession <span class="hu">(megengedő)</span> (<em>Clever as he was, he failed to grasp the idea</em>). Group four comprises parenthetical clauses <span class="hu">(közbevetett tagmondatok)</span> hedging assertions, like <em>Jack has called here twice this morning, if I am not mistaken</em>, or <em>Jim said, though I don't quite agree with him, that Helen is very stubborn</em>.</p>`
      }
    ],
    followUpQuestions: [
      {
        q: "How can we reliably identify the main clause in a complex sentence when it cannot stand alone?",
        a: "Even when a main clause depends on a clausal subject ('That Chris liked Lee so much didn't surprise me'), only the main clause's finite verb ('didn't surprise') can undergo subject-auxiliary inversion to form a yes-no question ('Did that Chris liked Lee so much surprise you?') or accept a tag question ('...did it?')."
      },
      {
        q: "Why does the professor classify 'It's raining' as a verbal one-member simple sentence?",
        a: "Although 'It's raining' has two surface grammatical slots, dummy 'it' is purely a formal placeholder with zero lexical meaning and no real participant behind it. Semantically and structurally, there is no true two-member subject-predicate correlation, leaving the verbal predicate as the sole notional principal part."
      },
      {
        q: "What is the difference between a clause of purpose and a clause of result?",
        a: "A clause of purpose states an intended goal behind the action and typically contains modal 'may/might' or 'should' ('He stepped back so that she might see everything well'). A clause of result describes an actual factual consequence without implying intention, often correlating with 'so' or 'such' ('He was so tired that he could hardly move')."
      }
    ],
    vocab: [
      { en: "monopredicative vs. polypredicative", hu: "egyetlen vs. több predikációt tartalmazó", note: "Egyszerű mondat (simple) vs. összetett mondat (composite)." },
      { en: "substantival one-member sentence", hu: "névszói egytagú mondat", note: "Ige nélküli főnévi mondat: Morning. Autumn. Another day of fog." },
      { en: "compound vs. complex sentence", hu: "mellérendelő vs. alárendelő összetett mondat", note: "Egyenrangú tagmondatok vs. 1 főmondat + mellékmondat(ok)." },
      { en: "syndetic / polysyndetic / asyndetic", hu: "kötőszós / többszörös kötőszós / kötőszó nélküli", note: "A tagmondatok összekapcsolásának három fő típusa." },
      { en: "anticipatory (placeholder) 'it'", hu: "utaló / előreutaló 'it'", note: "It was evident that he did not understand anything (összetett alany)." },
      { en: "restrictive vs. continuative relative clause", hu: "szűkítő vs. folytatólagos vonatkozó mellékmondat", note: "the students who... vs. Mr. Smith, who (= and he)..." },
      { en: "appositive clause", hu: "értelmező mellékmondat", note: "Elvont főnév tartalmát kifejtő tagmondat (The news that John had married Helen...)." },
      { en: "clause of concession", hu: "megengedő mellékmondat", note: "Though she disapproved... / Clever as he was, he failed to grasp the idea." },
      { en: "parenthetical (insertive) clause", hu: "közbevetett tagmondat", note: "Állítást árnyaló beszúrás (..., if I am not mistaken)." },
      { en: "inducement", hu: "rábírás / cselekvésre ösztönzés", note: "A felszólító mondatok (imperatives) kommunikációs célja." }
    ]
  },

  /* ========================================================================
     QUESTION 3B.5
     ======================================================================== */
  {
    id: "t3b-q5",
    topicId: "topic-3b",
    topicBadge: "Topic 3 (Part 2)",
    topicTitle: "Topic 3 (Part 2): Sentence Structure & Word-Groups",
    topicHuTitle: "3. Témakör (2. rész): Mondatszerkezet, szószerkezetek és mondattípusok",
    qNum: "3B.5",
    title: "5. Pragmatic Classification of Sentences",
    huTitle: "A mondatok pragmatikai osztályozása (Austin & Searle 5 beszédaktus-típusa)",
    source: "Lectures 4-6.pdf • Theme 6 (Section 4) & Lecture 7.pdf (Sections 4 & 5)",
    summary: "A pragmatikai osztályozás túllép a puszta nyelvtani formán, és azt vizsgálja, milyen cselekvést hajt végre egy megnyilatkozás adott kontextusban (J. L. Austin és John Searle beszédaktus-elmélete). A felelet bemutatja a nyelvtani forma és az illokúciós erő szétválását ('I'll come'), Austin hármas felosztását (lokúció, illokúció, perlokúció), Searle 5 beszédaktus-kategóriáját a szó–világ illeszkedési irányokkal, valamint a közvetlen és közvetett beszédaktusok és az udvariasság (face) kapcsolatát.",
    keyPoints: [
      "Pragmatic perspective ('saying as doing'): grammatical form vs. context-dependent illocutionary force ('I'll come')",
      "J. L. Austin's three simultaneous dimensions: Locutionary, Illocutionary (performative core), and Perlocutionary acts",
      "John Searle's 5 Speech Act categories: Declarations, Representatives, Expressives, Directives, and Commissives",
      "Direction of fit between words and the world (changing reality, words-to-world, emotional state, world-to-words via hearer vs. speaker)",
      "Direct vs. Indirect speech acts ('Could you lend me a pen?') & politeness / face-saving motivation",
      "Synthesizing the 3 complementary taxonomies (communicative, structural, pragmatic) on a single sentence"
    ],
    notesHtml: `
      <h4>1. Pragmatic Perspective: Sentences as Speech Acts (“Saying as Doing”)</h4>
      <div class="def-box">
        <div class="def-box-label">📘 Key Definition</div>
        <p>The <strong>pragmatic classification of sentences</strong>—pioneered by philosophers <strong>J. L. Austin</strong> and <strong>John Searle</strong>—looks past grammatical structure and asks what an utterance <span class="hu">(megnyilatkozás)</span> actually <em>does</em> in real social context: its <mark>illocutionary force</mark> <span class="hu">(illokúciós erő / beszédszándék)</span>.</p>
      </div>
      <ul>
        <li><strong>One Form, Multiple Pragmatic Forces:</strong> Identical grammatical form can carry radically different communicative intentions depending on situational context. As the professor notes, <span class="ling-ex">I'll come</span> can function as a <strong>plain statement</strong> <span class="hu">(egyszerű kijelentés)</span>, a <strong>promise</strong> <span class="hu">(ígéret)</span>, a <strong>warning</strong> <span class="hu">(figyelmeztetés)</span>, or a <strong>threat</strong> <span class="hu">(fenyegetés)</span>!</li>
        <li><strong>Austin's Three Simultaneous Dimensions of an Utterance (Lecture 7 connection):</strong>
          <ol>
            <li><strong>Locutionary act</strong> <span class="hu">(lokúciós aktus)</span>: producing a well-formed utterance with literal meaning (<span class="ling-ex">It is raining outside</span>).</li>
            <li><strong>Illocutionary act</strong> <span class="hu">(illokúciós aktus — the core speech act!)</span>: the intended communicative function (asserting, requesting, promising), sometimes made explicit by <strong>performative verbs</strong> <span class="hu">(performatív igék)</span> like <span class="ling-ex">I name this ship the Rainbow</span>.</li>
            <li><strong>Perlocutionary act</strong> <span class="hu">(perlokúciós aktus)</span>: the actual psychological or behavioural effect on the hearer (<span class="ling-ex">You look great today!</span> boosting the listener's confidence).</li>
          </ol>
        </li>
      </ul>

      <h4>2. John Searle's Five Pragmatic Types of Speech Acts</h4>
      <div class="table-wrap">
        <table class="study-table">
          <thead>
            <tr>
              <th>Speech Act Type</th>
              <th>Pragmatic Function &amp; Direction of Fit <span class="hu">(illeszkedési irány)</span></th>
              <th>Professor's Exact Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Declarations</strong><br><span class="hu">(deklarációk)</span></td>
              <td>Performative acts that <strong>change external institutional reality</strong> simply by being uttered, provided the speaker holds the proper <strong>institutional role</strong> <span class="hu">(intézményes szerep / felhatalmazás)</span>.</td>
              <td>• Priest: <span class="ling-ex">I now pronounce you husband and wife.</span><br>• Jury foreman: <span class="ling-ex">We find the defendant guilty.</span><br>• Referee: <span class="ling-ex">You're out!</span></td>
            </tr>
            <tr>
              <td><strong>2. Representatives</strong><br><span class="hu">(reprezentatívok / állítások)</span></td>
              <td>State what the speaker believes to be true or false (statements, assertions, conclusions, descriptions).<br><em>Fit:</em> <strong>Words → World</strong> (speaker's beliefs about reality).</td>
              <td><span class="ling-ex">The earth moves round the sun.</span></td>
            </tr>
            <tr>
              <td><strong>3. Expressives</strong><br><span class="hu">(expresszívek)</span></td>
              <td>Express what the speaker <strong>feels</strong> (pleasure, pain, likes, dislikes, gratitude, apology).<br><em>Fit:</em> <strong>Words → Speaker's emotional state</strong>.</td>
              <td><span class="ling-ex">I'm really sorry!</span><br><span class="ling-ex">Congratulations!</span></td>
            </tr>
            <tr>
              <td><strong>4. Directives</strong><br><span class="hu">(direktívák / felszólítások)</span></td>
              <td>Speaker tries to <strong>get someone else to do something</strong> (commands, requests, suggestions).<br><em>Fit:</em> <strong>World → Words</strong> <em>(via the addressee/hearer)</em>.</td>
              <td><span class="ling-ex">Could you lend me a pen, please?</span><br><span class="ling-ex">Can you pass the salt?</span></td>
            </tr>
            <tr>
              <td><strong>5. Commissives</strong><br><span class="hu">(komisszívák / elköteleződések)</span></td>
              <td><strong>Commit the speaker</strong> to some future course of action (promises, threats, refusals, pledges <span class="hu">(fogadalmak)</span>).<br><em>Fit:</em> <strong>World → Words</strong> <em>(via the speaker's own future behaviour)</em>.</td>
              <td><span class="ling-ex">I'll be back in five minutes.</span><br><span class="ling-ex">I'll be there at six.</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <h4>3. Direct vs. Indirect Speech Acts &amp; The Three Complementary Lenses</h4>
      <div class="ex-box">
        <div class="ex-box-label">💡 Professor's Examples — Indirectness &amp; Politeness (Lecture 7 Bridge)</div>
        <ul>
          <li><strong>Direct speech act:</strong> Grammatical form matches illocutionary function (e.g., an interrogative asking a genuine question, or bare imperative <span class="ling-ex">Open that door for me!</span> issuing a directive).</li>
          <li><strong>Indirect speech act:</strong> Grammatical form does <em>not</em> match function! Notice Searle's directive example <span class="ling-ex">Could you lend me a pen, please?</span> (or <span class="ling-ex">Can you pass the salt?</span>, or declarative <span class="ling-ex">You left the door open</span>): syntactically/communicatively it is an <strong>interrogative</strong> (or declarative), yet pragmatically it functions as a polite <strong>directive request</strong>!</li>
          <li><strong>Why use indirect speech acts? Face &amp; Politeness:</strong> Blunt imperatives like <span class="ling-ex">Give me that paper!</span> act as <strong>face-threatening acts (FTAs)</strong> <span class="hu">(arcfenyegető aktusok)</span> imposing authority, whereas <span class="ling-ex">Could you pass me that paper?</span> is a <strong>face-saving act</strong> <span class="hu">(arcmentő aktus)</span> respecting the hearer's negative face <span class="hu">(cselekvési szabadság igénye)</span>. Misreading indirect acts literally creates humour (<span class="ling-ex">Do you know where the Ambassador Hotel is? – Oh sure, I know where it is</span> [and walks away]).</li>
        </ul>
      </div>

      <div class="tip-box">
        <div class="tip-box-label">⚠️ Exam Tip / How to Impress the Examiner at the End</div>
        <p>Point out that Theme 6's three taxonomies are <strong>complementary lenses</strong> <span class="hu">(egymást kiegészítő nézőpontok)</span>, not rivals! Take <span class="ling-ex">Could you lend me a pen, please?</span>: (1) <strong>Structurally</strong>, it is a simple, two-member expanded monopredicative sentence; (2) <strong>Communicatively</strong>, its surface form is a yes-no interrogative; (3) <strong>Pragmatically</strong>, it is an indirect <strong>directive</strong> speech act performing a polite request.</p>
      </div>
    `,
    oralScript: [
      {
        time: "0:00 – 1:15",
        title: "1. Beyond Grammar: Austin, Searle & Illocutionary Force",
        speech: `<p>While structural syntax counts clauses and traditional communicative grammar sorts sentences into declaratives, interrogatives, and imperatives, a third taxonomy looks past grammatical form altogether and asks what a sentence actually accomplishes <span class="hu">(végrehajt)</span> when spoken in real life. Developed by the philosophers J. L. Austin and John Searle, this pragmatic classification treats the utterance <span class="hu">(megnyilatkozás)</span> as an action—"saying as doing"—governed by its illocutionary force <span class="hu">(illokúciós erő / beszédszándék)</span>.</p>
        <p>The key insight here is that a single grammatical string can perform entirely different actions depending on situational context. Take the professor's example <em>I'll come</em>: in one context it is a neutral factual statement, in another a reassuring promise <span class="hu">(ígéret)</span>, in a third a friendly warning, and in a fourth a serious threat <span class="hu">(fenyegetés)</span>. As Austin demonstrated, every utterance simultaneously involves three layers: the locutionary act <span class="hu">(lokúciós aktus)</span>, which is uttering literal words like <em>It is raining outside</em>; the illocutionary act, which is the speaker's intended function, sometimes made explicit by performative verbs <span class="hu">(performatív igék)</span> like <em>I name this ship the Rainbow</em>; and the perlocutionary act <span class="hu">(perlokúciós aktus)</span>, the actual effect on the listener, such as <em>You look great today!</em> boosting someone's confidence.</p>`
      },
      {
        time: "1:15 – 3:00",
        title: "2. Searle's Five Speech Act Types & Direction of Fit",
        speech: `<p>Building on Austin's work, John Searle classified utterances into five universal pragmatic types, neatly distinguished by how words relate to reality—the so-called direction of fit <span class="hu">(illeszkedési irány)</span>.</p>
        <p>First, declarations <span class="hu">(deklarációk)</span> are institutional performative acts that immediately alter external reality merely by being spoken, provided the speaker holds the proper institutional authority <span class="hu">(intézményes felhatalmazás)</span>. When a priest says <em>I now pronounce you husband and wife</em>, when a jury foreman announces <em>We find the defendant guilty</em>, or when a referee shouts <em>You're out!</em>, words literally reshape the social world on the spot.</p>
        <p>Second, representatives <span class="hu">(reprezentatívok)</span> state what the speaker believes to be true or false about external reality, encompassing assertions, conclusions, and descriptions like <em>The earth moves round the sun</em>. Here, the speaker fits their words to their beliefs about the world. Third, expressives <span class="hu">(expresszívek)</span> articulate what the speaker feels internally—covering pleasure, pain, gratitude, likes, or apologies such as <em>I'm really sorry!</em> or <em>Congratulations!</em>—fitting words to the speaker's psychological state.</p>
        <p>Fourth, directives <span class="hu">(direktívák)</span> are speech acts by which a speaker attempts to get the listener to perform an action, including commands, suggestions, and requests like <em>Could you lend me a pen, please?</em>. Fifth, commissives <span class="hu">(komisszívák)</span> commit the speaker themselves to a future course of action—promises, threats, refusals, and pledges <span class="hu">(fogadalmak)</span> like <em>I'll be back in five minutes</em>. Notice the elegant contrast: both directives and commissives try to make the world fit the words, one through the hearer's actions and the other through the speaker's own future behaviour.</p>`
      },
      {
        time: "3:00 – 4:10",
        title: "3. Direct vs. Indirect Speech Acts & Politeness",
        speech: `<p>Notice something fascinating about Searle's directive example, <em>Could you lend me a pen, please?</em>, or everyday utterances like <em>Can you pass the salt?</em> and <em>You left the door open</em>. Grammatically, <em>Could you lend me a pen?</em> is an interrogative yes-no question, yet nobody intends it as a literal inquiry into physical ability; it is an indirect speech act <span class="hu">(közvetett beszédaktus)</span> functioning as a request. If someone misreads an indirect request literally—like answering <em>Do you know where the Ambassador Hotel is?</em> with <em>Oh sure, I know where it is</em> and walking away—communication breaks down.</p>
        <p>Speakers overwhelmingly prefer indirect directives because of politeness and face <span class="hu">(arc / társas önkép)</span>: a bare imperative like <em>Give me that paper!</em> is a face-threatening act <span class="hu">(arcfenyegető aktus)</span> that claims authority, whereas <em>Could you pass me that paper?</em> acts as a polite face-saving act <span class="hu">(arcmentő aktus)</span> respecting the hearer's negative face, meaning freedom from imposition <span class="hu">(tehermentesség igénye)</span>.</p>`
      },
      {
        time: "4:10 – 5:00",
        title: "4. Conclusion: Three Complementary Taxonomies",
        speech: `<p>To conclude, the communicative, structural, and pragmatic classifications of sentences are never competing rivals, but three complementary lenses <span class="hu">(egymást kiegészítő lencsék)</span>. Any single utterance—such as <em>Could you lend me a pen, please?</em>—can be described simultaneously as an expanded two-member simple sentence structurally, an interrogative sentence in surface form, and an indirect directive speech act pragmatically. Only by combining grammar with pragmatics can we capture both how a sentence is built and what it truly does in human interaction.</p>`
      }
    ],
    followUpQuestions: [
      {
        q: "What happens if someone without institutional authority utters a Declaration like 'I now pronounce you husband and wife'?",
        a: "The declaration misfires—in Austin's terms, it fails its 'felicity conditions' (boldogulási feltételek). Declarations only change external reality when spoken by an authorized person (a priest, judge, jury foreman, or referee) within the recognized institutional setting."
      },
      {
        q: "How do Directives and Commissives share the same 'direction of fit' yet remain distinct categories?",
        a: "Both have a 'world-to-words' direction of fit because neither describes an existing fact; instead, both aim to make future reality match what is said. The difference lies in agency: Directives ('Could you lend me a pen?') make the world fit the words via the addressee, whereas Commissives ('I'll be back in five minutes') commit the speaker's own future actions."
      },
      {
        q: "Can a declarative sentence ever function as a Directive speech act?",
        a: "Yes, very frequently as an indirect speech act! For example, saying 'You left the door open' or 'It's cold in here' uses declarative grammatical form, yet in a shared room its illocutionary force is an indirect directive requesting the listener to close the door or window."
      }
    ],
    vocab: [
      { en: "illocutionary force", hu: "illokúciós erő (beszédszándék / cselekvési érték)", note: "Amit a beszélő a megnyilatkozással ténylegesen tesz (pl. ígér, kér, figyelmeztet)." },
      { en: "locutionary / illocutionary / perlocutionary act", hu: "lokúciós / illokúciós / perlokúciós aktus", note: "Kimondás (szó szerinti forma) / szándékolt funkció / hallgatóra gyakorolt hatás." },
      { en: "Declarations", hu: "deklarációk", note: "Intézményes szerepben a világot megváltoztató aktusok (You're out!)." },
      { en: "Representatives", hu: "reprezentatívok (állítások)", note: "A beszélő igaznak vélt állításai a világról (The earth moves round the sun)." },
      { en: "Expressives", hu: "expresszívek (érzelemkifejezések)", note: "Belső lelkiállapot kifejezése (I'm really sorry!, Congratulations!)." },
      { en: "Directives", hu: "direktívák (irányító aktusok)", note: "A hallgató cselekvésre bírása (Could you lend me a pen, please?)." },
      { en: "Commissives", hu: "komisszívák (elkötelező aktusok)", note: "A beszélő saját jövőbeli cselekvésére irányuló vállalás (I'll be back in five minutes)." },
      { en: "direction of fit", hu: "illeszkedési irány (szavak és világ között)", note: "Szavak igazodnak a világhoz (Representatives) vs. világ a szavakhoz (Directives/Commissives)." },
      { en: "direct vs. indirect speech act", hu: "közvetlen vs. közvetett beszédaktus", note: "A mondatfajta egyezik-e a pragmatikai funkcióval (Open it! vs. Could you open it?)." },
      { en: "face-threatening / face-saving act", hu: "arcfenyegető / arcmentő aktus", note: "Az udvariasság pragmatikai motivációja a közvetett kérések mögött." }
    ]
  }
);
