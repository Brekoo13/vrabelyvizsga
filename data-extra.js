/* ==========================================================================
   DATA MODULE 4: EXTRA UPLOADED PDF LECTURES (Lecture 3 & Lectures 8-10)
   ========================================================================== */

window.EXAM_TOPICS = window.EXAM_TOPICS || [];

window.EXAM_TOPICS.push(
  // ========================================================================
  // EXTRA 1: LECTURE 3 — PARTS OF SPEECH & MAJOR FAMILIES OF WORDS
  // ========================================================================
  {
    id: "extra-lecture-3",
    group: "extra",
    badge: "Lecture 3",
    shortTitle: "Parts of Speech",
    title: "Bonus (Lecture 3): Major Families of Words & Parts of Speech",
    huTitle: "Kiegészítő (Lecture 3): Szócsaládok, szófajok és az ige központi szerepe",
    source: "Lecture 3.pdf (Extra PDF in folder)",
    summary:
      "Ez az előadás (Lecture 3.pdf) a Morfológia és a Szintaxis közötti hidat adja: a szófajok 3 kritériumát (jelentés, alak, mondatbeli szerep), a 3 nagy szócsaládot (lexikális szavak, funkciószavak, beszúrások/inserts), a névszói szófajokat és az angol ige teljes funkcionális/alaktani rendszerét.",
    outline: [
      "1. The Problem of Parts of Speech (Meaning, Form, Function)",
      "2. Three Families of Words: Lexical, Function and Insert Words",
      "3. Nominal Parts of Speech: Noun, Adjective, Numeral, Pronoun",
      "4. The Verb: Functional, Semantic & Morphological Classification"
    ],
    sections: [
      {
        num: "1",
        title: "The Problem of Parts of Speech (Three Criteria)",
        huTitle: "A szófaji besorolás problémája és három kritériuma",
        html: `
          <p>
            Unlike traditional school grammar, modern linguistics recognizes that word class boundaries are often <mark>fuzzy</mark> <span class="hu">(elmosódottak)</span>: one word can belong to different syntactic categories depending on sentence behaviour! For example, <span class="ling-ex">light</span> is a noun (<span class="ling-ex">turn on the light</span>), adjective (<span class="ling-ex">a light bag</span>), or verb (<span class="ling-ex">light the candle</span>); <span class="ling-ex">run</span> and <span class="ling-ex">fast</span> shift similarly.
          </p>
          <div class="def-box">
            <div class="def-box-label">📘 The 3 Interacting Criteria of Parts of Speech</div>
            <p>
              <strong>1. Semantic criterion (Meaning):</strong> Generalized categorical meaning (substance for nouns, quality for adjectives, action/state for verbs).<br/>
              <strong>2. Morphological criterion (Form):</strong> Typical inflectional and derivational endings (plural <code>-s</code>, comparative <code>-er</code>, tense <code>-ed</code>).<br/>
              <strong>3. Syntactic criterion (Function):</strong> Typical role in a sentence (subject, attribute, predicate).
            </p>
          </div>
        `
      },
      {
        num: "2",
        title: "Three Families of Words: Lexical, Function and Insert Words",
        huTitle: "A szavak három nagy családja",
        html: `
          <ul>
            <li><strong>1. Lexical (Content) Words <span class="hu">(fogalmi szavak — open class)</span>:</strong> Nouns, full verbs, adjectives, adverbs. Carry core information, carry stress, serve as phrase heads, and survive in newspaper headlines (<span class="ling-ex">Elderly Care Crisis Warning</span>).</li>
            <li><strong>2. Function Words <span class="hu">(funkciószavak — closed class)</span>:</strong> Determiners, prepositions, conjunctions, pronouns. Express grammatical relations (<span class="ling-ex">the boy vs. a boy</span>) and occur with very high frequency.</li>
            <li><strong>3. Inserts <span class="hu">(beszúrások / társalgási elemek)</span>:</strong> Mainly in spoken discourse, set off by intonation/commas (<span class="ling-ex">Well, we made it</span>): interjections (<span class="ling-ex">oh, wow</span>), attitude markers (<span class="ling-ex">fortunately</span>), response signals (<span class="ling-ex">yeah, OK</span>). (Note: classes aren't 100% rigid — quotative <span class="ling-ex">I was like, wow!</span> emerged recently, and verbs like <span class="ling-ex">make a call</span> undergo <mark>semantic bleaching</mark> <span class="hu">[jelentéselhalványulás]</span>.)</li>
          </ul>
        `
      },
      {
        num: "3–4",
        title: "Nominal Parts of Speech & The Centrality of the Verb",
        huTitle: "Névszók (főnév, melléknév, számnév, névmás) és az Ige rendszere",
        html: `
          <p><strong>Nominal Classes:</strong></p>
          <ul>
            <li><strong>Noun:</strong> Meaning = substance/"thingness" (<span class="ling-ex">book, freedom</span>); inflects for number & possessive case; acts as subject, object, predicative, attribute (<span class="ling-ex">a stone wall</span>), or adverbial.</li>
            <li><strong>Adjective:</strong> Meaning = quality; takes <code>-er/-est</code>; attribute (<span class="ling-ex">a beautiful girl</span>) or predicative (<span class="ling-ex">warm</span>).</li>
            <li><strong>Numeral (disputed class!):</strong> Cardinals (<span class="ling-ex">two, sixteen</span>) vs. ordinals (<span class="ling-ex">first, fifth</span>).</li>
            <li><strong>Pronoun (disputed class — 8 types!):</strong> Indication/reference — <em>personal, demonstrative, reflexive, reciprocal (<span class="ling-ex">each other</span>), possessive (<span class="ling-ex">my / yours</span>), indefinite, relative, interrogative</em>.</li>
          </ul>
          <p><strong>The Verb ("Engine of the Clause"):</strong> Establishes predication and carries 6 categories on <strong>finite verbs</strong> (<em>tense, person, number, aspect, voice, mood</em>), whereas <strong>non-finite verbs</strong> (<em>infinitive, participle, gerund</em>) only carry aspect and voice (gerund lacks voice) and cannot act alone as a simple predicate!</p>
          <ul>
            <li><strong>Functional classes:</strong> (1) <em>Full/lexical verbs</em> (<span class="ling-ex">goes, download</span>); (2) <em>Primary verbs</em> (<span class="ling-ex">be, have, do</span> — can be main OR auxiliary!); (3) <em>Modal auxiliaries</em> (<span class="ling-ex">can, must, might, will</span>); plus intermediate <em>light/causative verbs</em> (<span class="ling-ex">She made him cry, got his hair cut</span>) and <em>semi-auxiliaries</em> (<span class="ling-ex">be going to, used to, dare</span>).</li>
          </ul>
        `
      }
    ],
    oralScript: [
      {
        time: "0:00 – 2:30",
        title: "Three Criteria of Word Classes & Three Families of Words",
        speech: `
          <p>In Lecture 3, we examine how words are grouped into <strong>parts of speech</strong>, or syntactic categories. Because English words like <span class="ling-ex">light, run</span>, or <span class="ling-ex">fast</span> easily shift categories depending on sentence context, modern linguistics defines parts of speech using <strong>three interacting criteria</strong>: <em>semantic meaning, morphological form, and syntactic function</em>.</p>
          <p>Broadly, words fall into three families: open-class <strong>lexical words</strong> (nouns, verbs, adjectives, adverbs) that carry the core content and survive in headlines like <span class="ling-ex">Elderly Care Crisis Warning</span>; closed-class <strong>function words</strong> (determiners, prepositions, conjunctions, pronouns); and spoken <strong>inserts</strong> like <span class="ling-ex">Well, wow</span>, or <span class="ling-ex">OK</span>.</p>
        `
      },
      {
        time: "2:30 – 5:00",
        title: "Nominal Classes & Why the Verb Is the Engine of the Sentence",
        speech: `
          <p>Among content words, the nominal classes include nouns (denoting substance), adjectives (denoting quality), and two debated classes: numerals (cardinals and ordinals) and the eight subclasses of pronouns.</p>
          <p>Standing apart is the <strong>verb</strong>, the grammatical engine of the clause. Functionally, verbs divide into <strong>full lexical verbs</strong>, the versatile <strong>primary verbs</strong> (<span class="ling-ex">be, have, do</span>), and <strong>modal auxiliaries</strong>, alongside causative light verbs (<span class="ling-ex">She made him cry</span>) and semi-auxiliaries (<span class="ling-ex">used to</span>). Morphologically, only <strong>finite verbs</strong> carry tense, person, number, aspect, voice, and mood to stand alone as a simple predicate, while <strong>non-finite forms</strong> — infinitives, participles, and gerunds (<span class="ling-ex">Dancing is my favourite pastime</span>) — fill secondary or compound roles. Thank you!</p>
        `
      }
    ],
    questions: [
      {
        q: "What are the three criteria used to classify parts of speech in modern linguistics?",
        a: "Semantic (generalized categorical meaning: substance, quality, action), Morphological (inflectional/derivational forms), and Syntactic (typical sentence role: subject, predicate, attribute)."
      },
      {
        q: "How do finite verb forms differ from non-finite verb forms in English?",
        a: "Finite verbs express tense, person/number agreement, mood, aspect, and voice, enabling them to stand alone as a simple predicate ('Nick speaks five languages'). Non-finite forms (infinitive, participle, gerund) lack tense, agreement, and mood, serving inside compound predicates or as subjects, objects, attributes, or adverbials."
      }
    ],
    vocab: [
      { en: "semantic bleaching", hu: "jelentéselhalványulás", note: "Amikor egy ige elveszíti konkrét jelentését (pl. make a call, have gone)." },
      { en: "finite vs. non-finite verbs", hu: "ragozott (igei) vs. igenévi alakok", note: "Állítmányképző ragozott ige vs. infinitive, participle, gerund." }
    ]
  },

  // ========================================================================
  // EXTRA 2: LECTURE 8 — REGIONAL VARIATION IN LANGUAGE
  // ========================================================================
  {
    id: "extra-lecture-8",
    group: "extra",
    badge: "Lecture 8",
    shortTitle: "Regional Variation",
    title: "Bonus (Lecture 8): Regional Variation in Language",
    huTitle: "Kiegészítő (Lecture 8): Területi nyelvváltozatok, dialektusok, pidzsin és kreol",
    source: "Lectures 8-10.pdf (Theme 8)",
    summary:
      "Ez az előadás a sztenderd nyelv, az akcentus és a dialektus különbségét, a dialektológia eszközeit (NORMS, izoglossza, dialektuskontinuum), a kétnyelvűséget és diglossziát, a nyelvtervezés 5 lépését, valamint a pidzsin és kreol nyelveket dolgozza fel.",
    outline: [
      "1. Standard Language, Accent and Dialect",
      "2. Regional Dialects, NORMS, Isoglosses & Dialect Continuum",
      "3. Bilingualism and Diglossia",
      "4. Language Planning (5 Stages)",
      "5. Pidgins, Creoles & Post-Creole Continuum"
    ],
    sections: [
      {
        num: "1–2",
        title: "Standard Language, Accent vs. Dialect, NORMS & Isoglosses",
        huTitle: "Sztenderd, akcentus vs. dialektus, izoglosszák és kontinuum",
        html: `
          <div class="def-box">
            <div class="def-box-label">📘 Key Definitions: Standard Language, Accent vs. Dialect</div>
            <p>
              <strong>Standard Language <span class="hu">(sztenderd nyelv)</span>:</strong> An idealized <span class="hu">(idealizált)</span> variety not tied to one region, used in education, print media, broadcasting, and administration.<br/>
              <strong>Accent <span class="hu">(akcentus)</span>:</strong> Refers strictly to <strong>pronunciation</strong> <span class="hu">(kiejtés)</span> — everyone speaks with an accent!<br/>
              <strong>Dialect <span class="hu">(nyelvjárás / dialektus)</span>:</strong> Covers <strong>grammar + vocabulary + pronunciation</strong> together.
            </p>
          </div>
          <div class="ex-box">
            <div class="ex-box-label">💡 Professor's Examples — Dialectology, NORMS & Isoglosses</div>
            <ul>
              <li><strong>Scottish dialect:</strong> <span class="ling-ex">“Ye dinnae ken whit yer haverin' aboot”</span> ("You don't know what you're talking about" — distinct grammar <span class="ling-ex">dinnae</span>, vocabulary <span class="ling-ex">ken, haverin'</span>, and pronunciation).</li>
              <li><strong>Donegal Irish dialect:</strong> <span class="ling-ex">“How long are youse here?”</span> uses present tense to ask about elapsed past time ("How long have you been here?"), confusing a British visitor who replied <span class="ling-ex">“Till after Easter”</span>!</li>
              <li><strong>NORMS & Isoglosses:</strong> Surveys tested <em>mutual intelligibility</em> <span class="hu">(kölcsönös érthetőség)</span> using <strong>NORMS</strong> (<em>Non-mobile, Older, Rural, Male Speakers</em> <span class="hu">[nem költöző, idősebb, vidéki férfi beszélők]</span>) and drew <strong>isoglosses</strong> <span class="hu">(nyelvi határvonalak: paper bag vs. paper sack; pail vs. bucket)</span>, shading into a gradual <strong>dialect continuum</strong> <span class="hu">(dialektuskontinuum, pl. a holland–német határon)</span>.</li>
            </ul>
          </div>
        `
      },
      {
        num: "3–5",
        title: "Bilingualism, Diglossia, Language Planning, Pidgins & Creoles",
        huTitle: "Kétnyelvűség, diglosszia, nyelvtervezés, pidzsin és kreol",
        html: `
          <ul>
            <li><strong>Bilingualism vs. Diglossia:</strong> Bilingualism = mastery of two distinct languages (e.g. Canada French/English, Wales). <mark>Diglossia</mark> = one community uses a formal <strong>“High” variety</strong> (Classical Arabic; medieval Latin) and an everyday <strong>“Low” variety</strong> (Egyptian Arabic; early French/Italian).</li>
            <li><strong>5 Stages of Language Planning</strong> (e.g. Swahili in Tanzania): 1. <em>Selection</em> → 2. <em>Codification</em> (dictionaries/grammars) → 3. <em>Elaboration</em> → 4. <em>Implementation</em> → 5. <em>Acceptance</em>.</li>
            <li><strong>Pidgin vs. Creole:</strong> A <mark>pidgin</mark> is a contact trade language with <strong>no native speakers</strong>, simplified grammar, and vocabulary from a <em>lexifier</em> language — e.g. <strong>Tok Pisin</strong> in Papua New Guinea (<span class="ling-ex">tu buk, buk bilong yu, mausgras = moustache, gras bilong fes = beard</span>). When children acquire a pidgin as their <strong>native first language</strong>, it becomes a <mark>creole</mark> (e.g. Hawai'i Creole, Haitian Creole, Jamaican Creole; <span class="ling-ex">baimbai yu go → yu bigo</span>). Contact with Standard English can trigger <strong>decreolization</strong> along a <strong>post-creole continuum</strong> (<span class="ling-ex">a fi mi buk dat → iz mi buk → it's my book</span>).</li>
          </ul>
        `
      }
    ],
    oralScript: [
      {
        time: "0:00 – 2:30",
        title: "Standard Language, Accent vs. Dialect & Isoglosses",
        speech: `
          <p>Theme 8 explores <strong>regional variation in language</strong>. While a <strong>standard language</strong> is an idealized variety used in print, schools, and broadcasting, every speaker actually speaks with an <mark>accent</mark> (pronunciation), whereas a <mark>dialect</mark> includes distinctive grammar and vocabulary as well — such as Scottish <span class="ling-ex">Ye dinnae ken whit yer haverin' aboot</span>.</p>
          <p>Dialectologists historically surveyed <strong>NORMS</strong> (non-mobile, older, rural, male speakers) to draw <mark>isoglosses</mark> mapping word boundaries like <span class="ling-ex">pail</span> versus <span class="ling-ex">bucket</span>, though across borders dialects usually blend gradually in a <strong>dialect continuum</strong>.</p>
        `
      },
      {
        time: "2:30 – 5:00",
        title: "Diglossia, Language Planning, Pidgins & Creoles",
        speech: `
          <p>In multilingual contact, we find <strong>bilingualism</strong> as well as <mark>diglossia</mark>, where a formal "High" variety like Classical Arabic coexists with an everyday "Low" local variety. Governments manage multilingualism via five stages of <strong>language planning</strong>: selection, codification, elaboration, implementation, and acceptance, as with Swahili in Tanzania.</p>
          <p>Finally, trade contact without a shared language creates a <mark>pidgin</mark> — a contact variety with no native speakers and minimal inflection, like Papua New Guinea's <strong>Tok Pisin</strong> (<span class="ling-ex">buk bilong yu, mausgras</span>). Once children learn a pidgin as their native mother tongue, it expands into a full <mark>creole</mark>, which may later shift toward the standard along a <strong>post-creole continuum</strong>. Thank you!</p>
        `
      }
    ],
    questions: [
      {
        q: "What is the difference between accent and dialect, and between a pidgin and a creole?",
        a: "Accent refers strictly to pronunciation, while dialect includes grammar, vocabulary, and pronunciation. A pidgin is a simplified contact language developed for trade with NO native speakers (e.g. early Tok Pisin); a creole develops when children acquire a pidgin as their first (native) language."
      }
    ],
    vocab: [
      { en: "isogloss", hu: "izoglossza (nyelvjárási határvonal)", note: "Térképi vonal két területi nyelvi jelenség (pl. pail vs. bucket) között." },
      { en: "diglossia", hu: "diglosszia (kétnyelvűség egy nyelven belül: High/Low)", note: "Magas (hivatalos) és alacsony (hétköznapi) nyelvváltozat funkcionális megosztása." },
      { en: "pidgin & creole", hu: "pidzsin (közvetítőnyelv) és kreol (anyanyelvvé vált pidzsin)", note: "Anyanyelvi beszélő nélküli kereskedelmi nyelv vs. gyerekek által anyanyelvként tanult nyelv." }
    ]
  },

  // ========================================================================
  // EXTRA 3: LECTURE 9 — SOCIAL VARIATION IN LANGUAGE
  // ========================================================================
  {
    id: "extra-lecture-9",
    group: "extra",
    badge: "Lecture 9",
    shortTitle: "Social Variation",
    title: "Bonus (Lecture 9): Social Variation in Language (Sociolinguistics)",
    huTitle: "Kiegészítő (Lecture 9): Társadalmi nyelvváltozatok, Labov, stílus és AAVE",
    source: "Lectures 8-10.pdf (Theme 9)",
    summary:
      "Ez az előadás a szociolingvisztika alapfogalmait, Labov híres New York-i áruház-kutatását, a stílusváltást és hiperkorrekciót, a nyílt és rejtett presztízst, a beszédalkalmazkodást (konvergencia/divergencia), a regiszter/zsargon/szleng különbségét és az AAVE szabályos nyelvtanát mutatja be.",
    outline: [
      "1. Sociolinguistics, Social Dialects & Idiolect",
      "2. Labov's NYC Study & Social Markers (Postvocalic /r/, -in', h-dropping)",
      "3. Style-Shifting, Hypercorrection, Overt & Covert Prestige",
      "4. Speech Accommodation: Convergence and Divergence",
      "5. Register, Jargon, Slang, Taboo & African American Vernacular English (AAVE)"
    ],
    sections: [
      {
        num: "1–3",
        title: "Social Markers, Labov's NYC Study, Style-Shifting & Prestige",
        huTitle: "Társadalmi markerek, Labov áruház-vizsgálata és a presztízs",
        html: `
          <div class="def-box">
            <div class="def-box-label">📘 Key Definitions: Social Markers, Style-Shifting, Hypercorrection & Prestige</div>
            <p>
              <strong>Idiolect <span class="hu">(idiolektus)</span>:</strong> An individual speaker's unique personal dialect.<br/>
              <strong>Social Marker <span class="hu">(társadalmi nyelvi jelző)</span>:</strong> A linguistic feature whose frequency identifies a speaker's social group (e.g. <span class="ling-ex">sittin'</span>, <strong>h-dropping</strong> <span class="ling-ex">'ungry / 'umble</span>, postvocalic <code>/r/</code>).<br/>
              <strong>Hypercorrection <span class="hu">(túlhelyesbítés)</span>:</strong> Overshooting <span class="hu">(túllőve a célon)</span> upper-class norms when consciously trying to "speak better" in formal style-shifting.<br/>
              <strong>Overt vs. Covert Prestige <span class="hu">(nyílt vs. rejtett presztízs)</span>:</strong> Publicly valued high-status standard vs. hidden solidarity value of working-class/vernacular speech (<span class="ling-ex">I ain't doin' nuttin'</span>).
            </p>
          </div>
          <div class="ex-box">
            <div class="ex-box-label">💡 Professor's Classic Example — William Labov's NYC Department Stores</div>
            <p>
              In the 1960s, Labov elicited <span class="ling-ex">“fourth floor”</span> from salespeople at <strong>Saks Fifth Avenue</strong> (upper-middle), <strong>Macy's</strong> (middle), and <strong>Klein's</strong> (working-class), then asked <span class="ling-ex">“Excuse me?”</span> to trigger careful speech. In NYC, higher status = <strong>more</strong> postvocalic <code>/r/</code>; in Reading, England, higher status = <strong>fewer</strong> <code>/r/</code> sounds!
            </p>
          </div>
        `
      },
      {
        num: "4–5",
        title: "Speech Accommodation, Register/Jargon/Slang & AAVE Grammar",
        huTitle: "Konvergencia/divergencia, zsargon vs. szleng és az AAVE rendszere",
        html: `
          <ul>
            <li><strong>Speech Accommodation:</strong> <mark>Convergence</mark> reduces social distance (<span class="ling-ex">“C'mon Tony, gizzalook”</span> to a friend vs. <span class="ling-ex">“Could I have a look at your photos too, Mrs. Hall?”</span>), while <mark>Divergence</mark> emphasizes social distance (Scottish teen telling teacher: <span class="ling-ex">“Look, I cannae dae it so...”</span>).</li>
            <li><strong>Register, Jargon, Slang & Taboo:</strong> <em>Register</em> = situational/occupational style (legal, religious, linguistics) marked by technical <em>jargon</em> (<span class="ling-ex">plaintiff, suffix</span>). <em>Slang</em> = informal youth/out-group vocabulary (<span class="ling-ex">bucks, benjamins, groovy → awesome → dope</span>). <em>Taboo</em> words differed in Detroit high schools between "Burnouts" and "Jocks".</li>
            <li><strong>African American Vernacular English (AAVE):</strong> Fully rule-governed, NOT "sloppy"! Features final consonant-cluster reduction (<span class="ling-ex">lef han, pass the tess</span>), <span class="ling-ex">tink/dat</span>, multiple negation (like French <span class="ling-ex">ne...rien</span> and Old English), copula absence for "right now" (<span class="ling-ex">She workin now</span> — like Russian/Arabic), AND a precise <strong>habitual <em>be</em></strong> distinction that Standard English lacks: <span class="ling-ex"><strong>She be workin</strong> downtown</span> (recurring habit) vs. stressed <span class="ling-ex"><strong>She bin workin</strong></span>!</li>
          </ul>
        `
      }
    ],
    oralScript: [
      {
        time: "0:00 – 2:30",
        title: "Sociolinguistics, Labov's Study, Hypercorrection & Prestige",
        speech: `
          <p>Theme 9 covers <strong>social variation in language</strong>, studied by <strong>sociolinguistics</strong>. While every individual has a personal <strong>idiolect</strong>, frequencies of linguistic variables act as <mark>social markers</mark>. In William Labov's famous 1960s New York department store study eliciting <span class="ling-ex">fourth floor</span>, higher social status correlated with pronouncing postvocalic <code>/r/</code> — the exact opposite of Reading, England!</p>
          <p>Speakers also engage in <strong>style-shifting</strong> between casual and careful speech. When lower-middle-class speakers consciously try so hard to sound prestigious that they exceed upper-class usage, we see <mark>hypercorrection</mark>. Status shifts reflect <strong>overt prestige</strong>, whereas keeping non-standard forms for group solidarity reflects <strong>covert prestige</strong>.</p>
        `
      },
      {
        time: "2:30 – 5:00",
        title: "Accommodation, Register/Jargon/Slang & Rule-Governed AAVE",
        speech: `
          <p>In interaction, <strong>speech accommodation</strong> works through <mark>convergence</mark> (matching the listener's style) or <mark>divergence</mark> (emphasizing social distance, like switching to <span class="ling-ex">I cannae dae it</span>). Context also shapes <strong>register</strong> and professional <strong>jargon</strong> (<span class="ling-ex">plaintiff</span>), contrasted with youth <strong>slang</strong> (<span class="ling-ex">bucks</span>) and <strong>taboo</strong> terms.</p>
          <p>Finally, <strong>African American Vernacular English (AAVE)</strong> proves that non-standard vernaculars are strictly rule-governed. Alongside systematic phonology (<span class="ling-ex">lef han</span>) and historical multiple negation, AAVE encodes an aspectual contrast Standard English lacks: <span class="ling-ex">She workin now</span> means right this moment, whereas uninflected habitual <span class="ling-ex">She be workin</span> expresses regular, recurring action. Variation reflects social identity, never linguistic deficiency. Thank you!</p>
        `
      }
    ],
    questions: [
      {
        q: "What did Labov's NYC department store study show, and what is hypercorrection?",
        a: "Labov elicited 'fourth floor' at Saks, Macy's, and Klein's, showing postvocalic /r/ frequency rose with socio-economic status and careful style. Hypercorrection occurs when lower-middle-class speakers overshoot upper-middle-class norms in formal tasks while trying to speak 'correctly'."
      },
      {
        q: "How does AAVE prove that vernacular dialects are rule-governed rather than 'sloppy'?",
        a: "AAVE follows strict grammatical rules: e.g. omitting 'is/are' only where Standard English contracts ('She workin now' = right now), while using uninflected 'be' ('She be workin', negated ONLY as 'She don't be workin') to mark habitual aspect — a precise distinction Standard English lacks."
      }
    ],
    vocab: [
      { en: "hypercorrection", hu: "hiperkorrekció (túlhelyesbítés)", note: "Amikor a beszélő a presztízsformát túlzásba viszi formális helyzetben." },
      { en: "overt vs. covert prestige", hu: "nyílt vs. rejtett presztízs", note: "Társadalmilag elismert sztenderd norma vs. csoportszolidaritást jelző szubkulturális érték." },
      { en: "convergence & divergence", hu: "konvergencia (közeledés) és divergencia (eltávolodás)", note: "Beszédstílusunk igazítása a partnerhez vs. a különbség szándékos hangsúlyozása." }
    ]
  },

  // ========================================================================
  // EXTRA 4: LECTURE 10 — LANGUAGE AND CULTURE
  // ========================================================================
  {
    id: "extra-lecture-10",
    group: "extra",
    badge: "Lecture 10",
    shortTitle: "Language & Culture",
    title: "Bonus (Lecture 10): Language and Culture",
    huTitle: "Kiegészítő (Lecture 10): Nyelv és kultúra, Sapir–Whorf hipotézis és társadalmi nem (Gender)",
    source: "Lectures 8-10.pdf (Theme 10)",
    summary:
      "Ez az előadás a kulturális kategorizációt és lexikalizációt (színek, rokonságnevek, idő), a Sapir–Whorf hipotézist (nyelvi relativizmus vs. determinizmus és cáfolatai: francia nemek, inuit hó-szavak), a klasszifikátorokat, a megszólításokat (T/V névmások) és a biológiai/nyelvtani/társadalmi nem (gender) nyelvhasználati eltéréseit tárgyalja.",
    outline: [
      "1. Culture, Categories & Lexicalization (Colours, Kinship, Time)",
      "2. Linguistic Relativity vs. Determinism (Sapir–Whorf Hypothesis & Critiques)",
      "3. Classifiers & Countable/Uncountable Nouns",
      "4. Social Categories, Address Terms & T/V Distinction",
      "5. Gender (Biological, Grammatical, Social) & Gendered Interaction"
    ],
    sections: [
      {
        num: "1–3",
        title: "Lexicalization, The Sapir–Whorf Hypothesis & Classifiers",
        huTitle: "Lexikalizáció, Sapir–Whorf hipotézis (relativizmus vs. determinizmus) és klasszifikátorok",
        html: `
          <div class="def-box">
            <div class="def-box-label">📘 Key Definitions: Lexicalization & Sapir–Whorf Hypothesis</div>
            <p>
              <strong>Lexicalized <span class="hu">(lexikalizált)</span>:</strong> Expressed as a single dedicated word in a language (e.g. Norwegian <span class="ling-ex">farmor</span> vs. <span class="ling-ex">mormor</span> for grandmother; Dani 2 colour terms vs. English 11).<br/>
              <strong>Linguistic Relativity <span class="hu">(nyelvi relativizmus — gyenge változat)</span>:</strong> Language categories gently shape our <em>habitual thought</em> <span class="hu">(megszokott gondolkodás)</span>.<br/>
              <strong>Linguistic Determinism <span class="hu">(nyelvi determinizmus — erős változat)</span>:</strong> Language strictly <em>determines and limits</em> what speakers are able to think.
            </p>
          </div>
          <div class="ex-box">
            <div class="ex-box-label">💡 Professor's 3 Critiques Refuting Strong Determinism + Classifiers</div>
            <ul>
              <li><strong>1. French grammatical gender:</strong> French marks <span class="ling-ex">la pierre</span> (stone) and <span class="ling-ex">la porte</span> (door) as feminine, yet French speakers don't believe doors are female! (Hopi marking clouds/stones "animate" is likewise grammatical, not biological.)</li>
              <li><strong>2. Inuit snow myth:</strong> West Greenlandic Inuktitut actually builds snow expressions from just <strong>two basic snow roots</strong> (<span class="ling-ex">qanik</span> = snow in air, <span class="ling-ex">aput</span> = snow on ground), and English freely builds non-lexicalized phrases (<span class="ling-ex">powdery snow</span>).</li>
              <li><strong>3. Hopi borrowing:</strong> Hopi borrowed <span class="ling-ex">Sunday → santi</span> to create the concept of "week".</li>
              <li><strong>Classifiers <span class="hu">(besoroló morfémák)</span>:</strong> Swahili prefixes (<span class="ling-ex">wa-</span> human, <span class="ling-ex">mi-</span> plant, <span class="ling-ex">vi-</span> artifact); Japanese shape classifiers (<span class="ling-ex">hon</span> = long/thin, <span class="ling-ex">mai</span> = flat, <span class="ling-ex">ko</span> = small/round); English <span class="ling-ex">two pieces of furniture</span>.</li>
            </ul>
          </div>
        `
      },
      {
        num: "4–5",
        title: "Address Terms, T/V Distinction & Gendered Language",
        huTitle: "Megszólítások (tegezés/magázás) és a Gender három jelentése",
        html: `
          <ul>
            <li><strong>Address Terms & T/V Pronouns:</strong> <span class="ling-ex">“Brother, can you spare a dollar?”</span> claims solidarity vs. <span class="ling-ex">“Sir”</span> (unequal status). Many languages mark closeness vs. distance via the <strong>T/V distinction</strong> (French <span class="ling-ex">tu/vous</span>, German <span class="ling-ex">du/Sie</span>, Spanish <span class="ling-ex">tú/usted</span>, older English <span class="ling-ex">thou/you</span>). English introduced <span class="ling-ex">Ms.</span> so women aren't defined by marital status (<span class="ling-ex">Mrs./Miss</span>) unlike <span class="ling-ex">Mr.</span>.</li>
            <li><strong>Three Senses of Gender:</strong> 1. <em>Biological gender</em> (male/female sex), 2. <em>Grammatical gender</em> (Spanish <span class="ling-ex">el sol / la luna</span>), 3. <em>Social gender</em> (cultural roles). Some languages have gender-exclusive words (Sidamo "milk": <span class="ling-ex">ado / gurda</span>; Portuguese <span class="ling-ex">obrigado / obrigada</span>); English is replacing marked pairs (<span class="ling-ex">fireman → firefighter</span>, singular <span class="ling-ex">they</span>).</li>
            <li><strong>Gendered Speech & Interaction:</strong> Women average higher prestige forms (only 1% double negation vs. 32% in men in one lower-middle-class study), higher pitch (120–400 Hz vs. 80–200 Hz), more hedges, tag questions, rising intonation, and active-listening <strong>back-channels</strong> (<span class="ling-ex">yeah, hmm</span> — which men often misread as agreement!), while in cross-gender student studies men accounted for up to 96% of interruptions — making cross-gender talk a form of cross-cultural communication!</li>
          </ul>
        `
      }
    ],
    oralScript: [
      {
        time: "0:00 – 2:30",
        title: "Cultural Categories, Lexicalization & Assessing Sapir–Whorf",
        speech: `
          <p>Theme 10 explores <strong>language and culture</strong>. Acquiring a first language gives us cultural categories, visible in what different languages <mark>lexicalize</mark> as single words — such as colour systems, kinship terms like Norwegian <span class="ling-ex">farmor</span> and <span class="ling-ex">mormor</span>, or Hopi time expressions.</p>
          <p>This inspired the <strong>Sapir–Whorf hypothesis</strong>. Its weak form, <mark>linguistic relativity</mark>, notes that language shapes habitual thought. However, its strong form, <mark>linguistic determinism</mark> — claiming language locks thought — fails on close inspection: French speakers don't view <span class="ling-ex">la porte</span> (door) as biologically female, Inuktitut actually builds snow expressions from just two basic roots (<span class="ling-ex">qanik</span> and <span class="ling-ex">aput</span>), and speakers freely coin non-lexicalized phrases.</p>
        `
      },
      {
        time: "2:30 – 5:00",
        title: "Address Terms, T/V Pronouns & Gendered Speech",
        speech: `
          <p>Languages also encode social relationships via <strong>address terms</strong> (<span class="ling-ex">Brother</span> vs. <span class="ling-ex">Professor</span>, or <span class="ling-ex">Ms.</span>) and the <strong>T/V pronoun distinction</strong> (<span class="ling-ex">tu/vous</span>). Finally, we must separate <strong>biological, grammatical, and social gender</strong>. Statistically, women favour higher-prestige standard forms, collaborative tag questions, hedges, and supportive <strong>back-channels</strong> (<span class="ling-ex">yeah, hmm</span>), whereas men socialize in more hierarchical peer groups and interrupt far more often in cross-gender talk. Recognizing these differences prevents cross-cultural miscommunication. Thank you!</p>
        `
      }
    ],
    questions: [
      {
        q: "Contrast linguistic relativity and linguistic determinism (Sapir–Whorf), and give two arguments against determinism!",
        a: "Linguistic relativity holds that language influences habitual thought; linguistic determinism claims language strictly determines what we can think. Against determinism: (1) grammatical gender ('la porte' in French) doesn't make speakers believe doors are female; (2) speakers freely invent non-lexicalized phrases ('powdery snow') and borrow new concepts (Hopi 'santi' for week)."
      }
    ],
    vocab: [
      { en: "lexicalized", hu: "lexikalizált (egyetlen önálló szóba sűrített)", note: "Pl. a norvég külön szóval jelöli az apai (farmor) és anyai (mormor) nagymamát." },
      { en: "linguistic relativity vs. determinism", hu: "nyelvi relativizmus vs. nyelvi determinizmus", note: "A nyelv befolyásolja a szokásos gondolkodást vs. teljesen meghatározza/korlátozza azt." },
      { en: "back-channels", hu: "visszacsatoló hallgatói jelzések", note: "Pl. yeah, really?, hmm — a figyelmet jelzik beszélgetés közben." }
    ]
  }
);
