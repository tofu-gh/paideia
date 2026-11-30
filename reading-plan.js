// Use chapter numbering or named selections across print and digital editions.
const PaideiaReading = (() => {
  // Video IDs are from the players on the corresponding Open Yale Courses pages.
  const yaleLectures = [
    ["Introduction", '4YY4CTSQ8nY'],
    ["Introduction (continued)", 'zS22f07a2MY'],
    ["Ways In and Out of the Hermeneutic Circle", 'iWnA7nZO4EY'],
    ["Configurative Reading", 'cbJW5nGnoGU'],
    ["The Idea of the Autonomous Artwork", 'mT7roDHocuc'],
    ["The New Criticism and Other Western Formalisms", '47YyqXdrIhU'],
    ["Russian Formalism", '11_oVlwfv2M'],
    ["Semiotics and Structuralism", 'VsMfaIOsT3M'],
    ["Linguistics and Literature", 'TxnqHukr-Oc'],
    ["Deconstruction I", 'Np72VPguqeI'],
    ["Deconstruction II", '51s-J_Jwr40'],
    ["Freud and Fiction", 'GnnWbVvnYIs'],
    ["Jacques Lacan in Theory", 'lkAXsR5WINc'],
    ["Influence", 'vui_MuI0HU0'],
    ["The Postmodern Psyche", 'P1M9-xk-BVg'],
    ["The Social Permeability of Reader and Text", 'YtK18ImMkp8'],
    ["The Frankfurt School of Critical Theory", 'FFpGf7aPXNA'],
    ["The Political Unconscious", 'GQvp5z0Zbvo'],
    ["The New Historicism", 'FZjHEk0FmLw'],
    ["The Classical Feminist Tradition", 'wxZDA3M2lOM'],
    ["African-American Criticism", 'wiCWji4cX8s'],
    ["Post-Colonial Criticism", 'UarXGSuyyrw'],
    ["Queer Theory and Gender Performativity", '7bkFlJfxyF0'],
    ["The Institutional Construction of Literary Study", 'RzTsbkX9AjE'],
    ["The End of Theory?; Neo-Pragmatism", 'rVOTdheq5eU'],
    ["Reflections; Who Doesn’t Hate Theory Now?", 'FH7wsG1hdKw']
  ].map(([title, video], index) => ({
    portion: 'Lecture ' + (index + 1) + ' — ' + title,
    url: 'https://www.youtube.com/watch?v=' + video
  }));

  const coursePlans = {
    ...(typeof paideiaLiteratureCourses === 'undefined' ? {} : paideiaLiteratureCourses),
    ...(typeof paideiaTrackCourses === 'undefined' ? {} : paideiaTrackCourses),
    'g00-1': [
      ['Introduction to Johannite Concepts and Theology', 'introduction-to-johannite-concepts-and-theology'],
      ['Introduction to Johannite Practice', 'introduction-to-johannite-practice'],
      ['Foundations of Gnostic Theology', 'foundations-of-gnostic-theology']
    ].map(([portion, slug]) => ({
      portion, url: 'https://www.johannite.org/learn/courses/' + slug + '/'
    })),
    'r05-1': yaleLectures,
    'p05-1': yaleLectures
  };

  const plans = {
    'r00-3': ['Chapters 1–2', 'Chapters 3–5', 'Chapters 6–8', 'Chapters 9–12', 'Chapters 13–16', 'Chapters 17–19', 'Chapters 20–21'],
    'r00-4': ['Introduction and Chapter 1', 'Chapters 2–3', 'Chapters 4–6', 'Chapters 7–9', 'Chapters 10–12', 'Chapters 13–14'],
    'r00-5': ['Introduction and Chapter 1', 'Chapters 2–3', 'Chapters 4–5', 'Chapters 6–7', 'Chapters 8–10'],
    'r00-6': ['Chapters 1–2', 'Chapters 3–4', 'Chapters 5–6', 'Chapters 7–9', 'Chapters 10–12', 'Chapters 13–14', 'Chapters 15–17'],
    'r01-2': ['Essays 1–10', 'Essays 11–20', 'Essays 21–30', 'Essays 31–40', 'Essays 41–50'],
    'r01-3': ['Introduction and The Story', 'People, both chapters', 'The Plot and Fantasy', 'Prophecy and Pattern and Rhythm'],
    'r01-4': ['Exercises 1–2', 'Exercises 3–4', 'Exercises 5–6', 'Exercises 7–8', 'Exercises 9–10'],
    'r01-5': ['Introduction and Chapters 1–3', 'Chapters 4–8', 'Chapters 9–13', 'Chapters 14–18', 'Chapters 19–23', 'Chapter 24 through the end'],
    'r01-6': ['Narrating', 'Flaubert and Modern Narrative; Flaubert and the Rise of the Flâneur', 'Detail and Character', 'A Brief History of Consciousness', 'Sympathy and Complexity; Language', 'Dialogue; Truth, Convention, Realism'],
    'r01-7': ['Chapter 1, Odysseus’ Scar', 'Chapter 8, Farinata and Cavalcante', 'Chapter 20, The Brown Stocking'],
    'r02-4': ['Books 1–3', 'Books 4–6', 'Books 7–9', 'Books 10–12', 'Books 13–15', 'Books 16–18', 'Books 19–21', 'Books 22–24'],
    'r02-5': ['Commentary on Books 1–6', 'Commentary on Books 7–12', 'Commentary on Books 13–18', 'Commentary on Books 19–24'],
    'r02-6': ['Anatomy of Criticism, Introduction', 'Anatomy of Criticism, First Essay', 'Anatomy of Criticism, Third Essay', 'The Great Code, introduction and the first chapter'],
    'r03-5': ['Opening through Perceval’s arrival at Arthur’s court', 'From Arthur’s court through the Grail procession', 'After the Grail procession through Perceval’s visit to the hermit', 'Gawain’s adventures after the hermit episode'],
    'r03-6': ['Books I–II', 'Books III–IV', 'Books V–VI', 'Books VII–VIII', 'Books IX–X', 'Books XI–XII', 'Books XIII–XIV', 'Books XV–XVI'],
    'r03-7': ['Cantos 1–5', 'Cantos 6–10', 'Cantos 11–15', 'Cantos 16–20', 'Cantos 21–25', 'Cantos 26–29', 'Cantos 30–33'],
    'r05e-3': ['Books 1–2', 'Books 3–4', 'Books 5–6', 'Books 7–8', 'Books 9–10', 'Books 11–12'],
    'r04-3': ['Chapters 1–10', 'Chapters 11–20', 'Chapters 21–30', 'Chapters 31–40', 'Chapters 41–50', 'Chapters 51–61'],
    'r04-4': ['Part I, Chapters 1–5', 'Part I, Chapters 6–9', 'Part II, Chapters 1–5', 'Part II, Chapters 6–10', 'Part II, Chapters 11–15', 'Part III, Chapters 1–5', 'Part III, Chapters 6–11'],
    'r04-5': ['Chapters 1–6', 'Chapters 7–12', 'Chapters 13–18', 'Chapters 19–24', 'Chapters 25–29', 'Chapters 30–34', 'Chapters 35–38'],
    'r04-6': ['Walton’s Letters 1–4 and Chapters 1–4', 'Chapters 5–9', 'Chapters 10–16', 'Chapters 17–20', 'Chapters 21–24 and Walton’s closing letters'],
    'r04-7': ['Songs of Innocence: Introduction, The Lamb, and The Chimney Sweeper', 'Songs of Experience: Introduction, The Tyger, The Chimney Sweeper, and London', 'The Marriage of Heaven and Hell, including Proverbs of Hell'],
    'r05-3': ['Introduction and the chapter on liberal humanism', 'Chapters on structuralism and post-structuralism', 'Chapters on feminist and Marxist criticism', 'Chapters on new historicism and postcolonial criticism'],
    'r05-4': ['Chapters 1–2', 'Chapters 3–4', 'Chapters 5–6'],
    'p07-1': ['Chapters 1–2', 'Chapters 3–4', 'Chapters 5–6'],
    'r05-5': ['The Precession of Simulacra', 'The Implosion of Meaning in the Media', 'Simulacra and Science Fiction'],
    'p05-2': ['The Precession of Simulacra', 'The Implosion of Meaning in the Media', 'Simulacra and Science Fiction'],
    'r05-6': ['Introduction and The Queen’s Looking Glass', 'Infection in the Sentence', 'The chapter on Jane Eyre'],
    'r06-3': ['Part I', 'Part II', 'Part III', 'Part IV', 'Part V', 'Part VI', 'Epilogue, Chapters 1–2'],
    'r06-4': ['Part I', 'Part II', 'Part III'],
    'r06-5': ['Chapters 1–7', 'Chapters 8–13', 'Chapters 14–19', 'Chapters 20–25'],
    'r06-6': ['Part I', 'Part II', 'Part III'],
    'r06-7': ['Opening through Peter’s visit to Clarissa', 'After Peter’s visit through Septimus and Rezia’s consultation with Bradshaw', 'After the consultation through Clarissa’s party'],
    'r06-8': ['April Seventh, 1928', 'June Second, 1910', 'April Sixth, 1928', 'April Eighth, 1928'],
    'r06-9': ['Problems of Dostoevsky’s Poetics, Chapter 1', 'Culture and Imperialism, Introduction', 'Culture and Imperialism, the section on Conrad'],
    'r08-3': ['Chapters 1–4', 'Chapters 5–8', 'Chapters 9–12', 'Chapters 13–16', 'Chapters 17–20'],
    'r08-4': ['Tlön, Uqbar, Orbis Tertius and Pierre Menard, Author of the Quixote', 'The Library of Babel and The Garden of Forking Paths', 'Funes the Memorious and Death and the Compass', 'The Secret Miracle and The South'],
    'r08-5': ['Chapters 1–3', 'Chapters 4–6', 'Chapters 7–9', 'Chapters 10–12', 'Chapter 13 through the end'],
    'r08-7': ['Chapters 1–5', 'Chapters 6–10', 'Chapters 11–15', 'Chapter 16 through the end'],
    'r08-8': ['Chapters 1–4', 'Chapters 5–8', 'Chapters 9–12', 'Chapter 13 through the end'],
    'r08-6': ['Myth and Archive, Introduction', 'Borges and the Kabbalah, Introduction', 'High Weirdness, Introduction and first section on Philip K. Dick'],
    'r10-1': ['Fearful Symmetry, opening chapter', 'The Holy Grail, opening chapter', 'The Alternative Trinity, opening chapter'],
    'g00-2': ['Sections on biblical citations and abbreviations', 'Sections on footnotes and bibliography; format one sample of each'],
    'g00-3': ['Introduction and Chapter 1', 'Chapters 2–3', 'Chapters 4–6', 'Chapters 7–9', 'Chapters 10–12', 'Chapters 13–14'],
    'g00-4': ['Chapters 1–2', 'Chapters 3–5', 'Chapters 6–8', 'Chapters 9–12', 'Chapters 13–16', 'Chapters 17–19', 'Chapters 20–21'],
    'g00-5': ['They Say / I Say, Introduction and Chapters 1–3', 'They Say / I Say, Chapters 4–7', 'The Craft of Research, Chapters 1–4', 'The Craft of Research, Chapters 5–8'],
    'g00-6': ['Introduction and Chapter 1', 'Chapters 2–3', 'Chapters 4–5', 'Chapters 6–7', 'Chapter 8 through the end'],
    'g00-7': ['Introduction and Chapter 1', 'Chapters 2–3', 'Chapter 4 through the end'],
    'g01-2': ['Genesis 1–11', 'Genesis 12–25', 'Genesis 26–50', 'Exodus 1–20', 'Job 1–3 and 38–42', 'Psalms 1, 2, 22, 23, 51, and 110; Ecclesiastes 1–3 and 12', 'Song of Songs 1–8', 'Isaiah 1–6, 40–42, and 52–53', 'Daniel 1–7', 'Wisdom of Solomon 1–5 and Sirach 1–6', 'Hebrews 1–4; James 1–5', '1 Peter 1–5; Jude; Revelation 1–5'],
    'g01-3': ['Chapters 1–16', 'Chapters 17–36', 'Chapters 37–54', 'Chapters 55–71', 'Chapters 72–82', 'Chapters 83–90', 'Chapters 91–108'],
    'g02-3': ['Introduction and first chapter', 'Second and third chapters', 'Fourth chapter through the end'],
    'g03-2': ['The Gospel of Thomas, Sayings 1–38', 'The Gospel of Thomas, Sayings 39–76', 'The Gospel of Thomas, Sayings 77–114', 'The Secret Book of John', 'The Gospel of Truth', 'The Gospel of Philip'],
    'g03-3': ['The Hypostasis of the Archons', 'On the Origin of the World', 'The Thunder, Perfect Mind'],
    'g03-4': ['The Apocryphon of John', 'The Gospel of Truth', 'Ptolemy’s Letter to Flora'],
    'g03-5': ['Compare the online Gospel of Thomas, Sayings 1–20, with your print translation', 'Compare the online Apocryphon of John creation account with your print translation'],
    'g04-2': ['Book V, sections on the Naassenes', 'Book VI, section on Simon Magus', 'Book VI, section on Valentinus'],
    'g04-3': ['Book I, Chapters 1–8', 'Book I, Chapters 9–21', 'Book I, Chapters 22–31', 'Book II, Chapters 1–10', 'Book II, Chapters 11–20', 'Book II, Chapters 21–35'],
    'g05-1': ['Chapters 1–10', 'Chapters 11–20', 'Chapters 21–30', 'Chapters 31–40', 'Chapters 41–50', 'Chapters 51–62', 'Chapters 63–72', 'Chapters 73–82', 'Chapters 83–92', 'Chapters 93–101', 'Chapters 102–113', 'Chapters 114–125', 'Chapters 126–135', 'Chapters 136–148'],
    'g05-2': ['Corpus Hermeticum I', 'Corpus Hermeticum II–V', 'Corpus Hermeticum VI–IX', 'Corpus Hermeticum X–XIII', 'Corpus Hermeticum XIV and XVI–XVIII', 'Asclepius, Sections 1–14', 'Asclepius, Sections 15–29', 'Asclepius, Sections 30–41'],
    'g05-3': ['Odes of Solomon 11 and 19', 'Odes of Solomon 22 and 42', 'The Egyptian Hermes, Introduction', 'Hermetic Spirituality, Introduction'],
    'g06-1': ['The Gnostic Religion, Introduction', 'Gnosis, Introduction', 'The Gnostic Gospels, Introduction and Chapter 1', 'The Gnostic Gospels, Chapters 2–3', 'The Gnostic Gospels, Chapters 4–6'],
    'g06-2': ['Rethinking “Gnosticism,” Introduction', 'What Is Gnosticism?, Introduction', 'The Gnostics, Introduction and Chapter 1'],
    'g08-1': ['First dated 1974 entry and the next two entries', 'Next three dated entries; trace one recurring idea', 'Next three dated entries; compare them with VALIS'],
    'g10-1': ['Review SBL formatting for one primary and one secondary citation', 'Check the manuscript’s bibliography and review the ORCID author identifier guidance'],
    'p00-4': [
      'William Paley, Natural Theology, Chapter 1',
      'William Paley, Natural Theology, Chapter 2',
      'J. L. Mackie, Evil and Omnipotence',
      'Session 2 — Roger White on cosmological fine-tuning',
      'Session 3 — George Schlesinger on evil and suffering',
      'Session 4 — Lara Buchak on the rationality of faith',
      'Session 5 — Plato, Euthyphro',
      'Session 6 — J. L. Mackie on the subjectivity of values',
      'Session 7 — Thomas Nagel on ethics',
      'Session 8 — Frank Jackson on qualia',
      'Session 9 — Patricia Churchland on irreducibility',
      'Session 10 — Hedda Hassel Mørch on panpsychism',
      'Session 11 — Peter van Inwagen on free will and determinism',
      'Session 12 — Harry Frankfurt on freedom of the will',
      'Session 13 — Galen Strawson on moral responsibility',
      'Session 14 — John Locke on identity and diversity',
      'Session 15 — Derek Parfit on personal identity',
      'Session 16 — Bernard Williams on personal identity',
      'Session 17 — Daniel Dennett, Where Am I?',
      'Session 18 — Susan Wolf on meaning in life',
      'Session 19 — Thomas Nagel on the absurd',
      'Session 20 — Samuel Scheffler on the afterlife',
      'Session 21 — Anthony Appiah and Quayshawn Spencer on race',
      'Session 22 — Sally Haslanger and Elizabeth Barnes on gender',
      'Session 23 — Charles W. Mills on white ignorance',
      'Session 24 — David Lewis on time travel',
      'Session 25 — Derek Parfit on the non-identity problem'
    ],
    'p00-b1': ["Introduction and Chapters 2–3","Chapters 4–5","Chapters 6–7","Chapters 8–10"],
    'p01-b1': ["Apology, 17a–28a","Apology, 28a–42a","Crito, 43a–54e","Phaedo, 57a–69e","Phaedo, 70a–84b","Phaedo, 84c–107b","Phaedo, 107c–118a"],
    'p01-b2': ["Book I, Chapters 1–7","Book I, Chapters 8–13","Book II, Chapters 1–6","Book II, Chapters 7–9","Book III, Chapters 1–5","Book V, Chapters 1–5","Book VI, Chapters 1–5","Book X, Chapters 6–9"],
    'p02-b1': ["I.6, On Beauty, Sections 1–5","I.6, On Beauty, Sections 6–9","II.9, Against the Gnostics, Sections 1–9","II.9, Against the Gnostics, Sections 10–18","V.1, On the Three Primary Hypostases"],
    'p02-b2': ["Book VII, Chapters 1–9","Book VII, Chapters 10–21","Book VIII, Chapters 1–6","Book VIII, Chapters 7–12","Book XI, Chapters 1–14","Book XI, Chapters 15–31"],
    'p03-b1': ["Meditations I–II","Meditation III","Meditations IV–V","Meditation VI"],
    'p03-b2': ["Preface and Section I","Section II, from duty to the formula of universal law","Section II, humanity, autonomy, and the kingdom of ends","Section III"],
    'p03-b3': ["Chapter 1","Chapter 2","Chapters 3–4","Chapter 5"],
    'p04-b1': ["Preface, Attunement, and Speech in Praise of Abraham","Preamble from the Heart","Problema I","Problema II","Problema III"],
    'p04-b2': ["Introduction, §§1–4","Introduction, §§5–8","Division I, §§9–13","Division I, §§14–18","Division I, §§25–27","Division I, §§39–41","Division II, §§46–53"],
    'p05-b1': ["Part I, The Body of the Condemned","Part I, The Spectacle of the Scaffold","Part II, Generalized Punishment","Part III, Docile Bodies","Part III, The Means of Correct Training","Part III, Panopticism","Part IV, The Carceral"],
    'p06-b1': ["On Violence, opening half","On Violence, remaining half","Grandeur and Weakness of Spontaneity","The Pitfalls of National Consciousness","On National Culture","Colonial War and Mental Disorders"],
    'p07-b1': ["Volume I, Introduction","Volume I, Biological Data","Volume I, The Point of View of Historical Materialism","Volume II, Introduction","Volume II, Childhood","Volume II, The Independent Woman","Volume II, Conclusion"],
    'p08-b1': ["Chapter I, §§1–4","Chapter I, §§5–9","Chapter II, §§10–14","Chapter II, §§15–19","Chapter III, §§20–26","Chapter III, §§27–30"],
    'p09-b1': ["Book I","Book II","Book III","Book IV","Book V","Book VI","Book VII","Book VIII","Book IX","Book X"],
    'p10-b1': ["Chapters 3–4, questions and problems","Chapters 5–7, argument and evidence","Chapters 8–9, warrants and objections","Chapters 10–12, drafting and revising","Chapters 14–15, introduction and style"],
    'f01-2': [
      'Chapters 0–1, Bienvenue and Bonjour', 'Chapter 2, Me voici',
      'Chapter 3, Les vacances en France', 'Chapter 4, Les gens',
      'Chapter 5, Bon appétit', 'Chapter 6, La ville', 'Chapter 7, Les fêtes',
      'Chapter 8, La maison', 'Chapter 9, Médias et communications',
      'Chapter 10, Mode, forme et santé', 'Chapter 11, Les études',
      'Chapter 12, La vie professionnelle', 'Chapter 13, L’amour et l’argent'
    ].map((portion, index) => ({
      portion,
      url: 'https://laits.utexas.edu/fi/toc/' + (index === 0 ? '00' : String(index + 1).padStart(2, '0')) + '/'
    })),
    'f02-2': ['Lessons on articles and noun gender', 'Lessons on adjective agreement', 'Lessons on present-tense regular verbs', 'Lessons on être, avoir, aller, and faire', 'Lessons on negation and questions', 'Lessons on the passé composé and imparfait'],
    'f02-3': ['A1 lessons on articles and noun gender', 'A1 lessons on adjective agreement', 'A1 lessons on the present tense and negation', 'Intermediate lessons on the passé composé and imparfait', 'Intermediate lessons on object pronouns and relative clauses'],
    'f03-1': ['Lessons 1–2 and exercises', 'Lessons 3–4 and exercises', 'Lessons 5–6 and exercises', 'Lessons 7–8 and exercises', 'Lessons 9–10 and exercises', 'Lessons 11–12 and exercises', 'Lessons 13–14 and exercises'],
    'f04-1': ['Read the linked article’s abstract and introduction', 'Read the first section after the introduction and summarize it in French'],
    'f04-2': ['Find one French-language article on Gnosticism; read its abstract and introduction', 'Read that article’s conclusion and compare it with the introduction'],
    'f05-1': ['Choose one nineteenth-century French primary source and read the title page and preface', 'Read the first ten pages of the same source and record the Gallica ARK'],
    'f05-2': ['Churton, Introduction', 'Faivre, opening discussion of Western esotericism', 'Hanegraaff, opening discussion of Western esotericism'],
    'f06-1': ['BCNH Texte 5, introduction', 'BCNH Texte 21, introduction', 'BCNH Texte 32, introduction'],
    'f06-2': ['Read the French translation of the opening of the Secret Book of John', 'Compare the French and English translations of its creation account']
  };

  // Group companion excerpts with the primary reading they discuss. Step IDs
  // stay attached to the source excerpt so existing checkmarks still apply.
  const coordinatedWeeks = [
    [
      ['r02-4:1'],
      ['r02-4:2', 'r02-5:1'],
      ['r02-4:3'],
      ['r02-4:4', 'r02-5:2'],
      ['r02-4:5'],
      ['r02-4:6', 'r02-5:3'],
      ['r02-4:7'],
      ['r02-4:8', 'r02-5:4']
    ],
    [
      ['g03-2:1', 'g03-5:1'],
      ['g03-2:2'],
      ['g03-2:3'],
      ['g03-2:4', 'g03-5:2']
    ]
  ];

  const readingLinks = {
    'p00-4': 'https://ocw.mit.edu/courses/24-00-problems-of-philosophy-fall-2019/pages/readings/'
  };

  function steps(resource) {
    const course = coursePlans[resource.id];
    const plan = course || plans[resource.id]?.map(item => typeof item === 'string' ? { portion: item } : item);
    if (!plan) return [resource];
    const kind = course ? (resource.id === 'g00-1' ? 'Course' : 'Lecture') : 'Reading';
    return plan.map((item, i) => ({
      ...resource,
      ...item,
      id: resource.id + (course ? ':lesson:' : ':reading:') + (i + 1),
      url: item.url || readingLinks[resource.id] || resource.url,
      sequence: (item.kind || kind) + ' ' + (i + 1) + ' of ' + plan.length
    }));
  }

  const literatureIntro = 'r05-1:lesson:1';
  const foundationIntro = 'r00-7';
  const parentId = id => id.split(':')[0];

  function isDone(completed, id) {
    if (id === literatureIntro && completed[foundationIntro]) return true;
    return !!(completed[id] || completed[parentId(id)]);
  }

  function setDone(completed, id, checked) {
    const resourceId = parentId(id);
    const items = steps({ id: resourceId });
    if (id === foundationIntro) {
      setDone(completed, literatureIntro, checked);
      return;
    }
    if (id === resourceId) {
      if (checked) completed[id] = true;
      else {
        delete completed[id];
        if (hasPlan({ id })) items.forEach(item => delete completed[item.id]);
      }
      return;
    }
    if (completed[resourceId]) {
      items.forEach(item => { completed[item.id] = true; });
      delete completed[resourceId];
    }
    if (checked) completed[id] = true;
    else delete completed[id];
    if (id === literatureIntro) {
      if (checked) completed[foundationIntro] = true;
      else delete completed[foundationIntro];
    }
    if (items.every(item => isDone(completed, item.id))) completed[resourceId] = true;
  }

  function hasPlan(resource) {
    return Object.hasOwn(plans, resource.id) || Object.hasOwn(coursePlans, resource.id);
  }

  function moduleWeeks(module) {
    const readings = module.resources.filter(resource => Object.hasOwn(plans, resource.id)).flatMap(steps);
    const byReference = new Map(readings.map(item => [item.id.replace(':reading:', ':'), item]));
    const weeks = [];

    for (const group of coordinatedWeeks) {
      if (!byReference.has(group[0][0])) continue;
      for (const references of group) {
        weeks.push(references.map(reference => {
          const item = byReference.get(reference);
          byReference.delete(reference);
          return item;
        }));
      }
    }

    for (const item of byReference.values()) weeks.push([item]);
    return weeks.map((week, index) => week.map(item => ({
      ...item, modId: module.id, week: index + 1
    })));
  }

  function pathItems(modules) {
    return modules.flatMap(module => [
      ...moduleWeeks(module).flat(),
      ...module.resources.filter(resource => !Object.hasOwn(plans, resource.id)).flatMap(steps).map(resource => ({
        ...resource, modId: module.id
      }))
    ]);
  }

  function currentReadings(modules, completed) {
    const active = modules.find(module => module.resources.some(resource => !isDone(completed, resource.id)));
    if (!active) return [];
    const week = moduleWeeks(active).find(items => items.some(item => !isDone(completed, item.id)));
    return week ? week.filter(item => !isDone(completed, item.id)) : [];
  }

  function currentLesson(module, completed) {
    const lessonTypes = ['mooc', 'video', 'podcast', 'portal'];
    return module.resources
      .filter(resource => lessonTypes.includes(resource.type) && !Object.hasOwn(plans, resource.id))
      .flatMap(steps)
      .find(item => !isDone(completed, item.id));
  }

  return { isDone, setDone, pathItems, currentReadings, currentLesson };
})();
