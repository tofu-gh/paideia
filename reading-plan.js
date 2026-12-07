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
    ...(typeof creativeWritingReadings === 'undefined' ? {} : creativeWritingReadings),
    'r00-3': ['Chapters 1–2', 'Chapters 3–5', 'Chapters 6–8', 'Chapters 9–11', 'Chapters 13–16', 'Chapters 17–19', 'Chapters 20–21', 'Chapter 12'],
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
    'g00-5': ['They Say / I Say, Introduction and Chapters 1–3', 'They Say / I Say, Chapters 4–7', 'The Craft of Research, Chapters 1–4', 'The Craft of Research, Chapters 5–8'],
    'g00-6': ['Introduction and Chapter 1', 'Chapters 2–3', 'Chapters 4–5', 'Chapters 6–7', 'Chapter 8 through the end'],
    'g00-7': ['Preface and chapter 1 (pp. vii and 1–12)', 'Chapters 2–3 (pp. 13–125). Work one named subsection at a time.', 'Chapters 4–6 (pp. 126–231). Stop before the bibliography.'],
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
    'g10-1': [
      { portion: 'Use the SBL Student Supplement for the second edition. Compare its Biblical Citations section with a book citation in its notes and bibliography examples.', url: 'https://www.sbl-site.org/sbl-press/browse-books/sbl-handbook-of-style/' },
      { portion: 'Publication preparation. Review what an ORCID researcher identifier is and verify the manuscript bibliography.', url: 'https://info.orcid.org/what-is-orcid/' }
    ],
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
    'p00-b1': ["Chapters 1–3, starting with Introduction","Chapters 4–5, starting with The Mind-Body Problem","Chapters 6–7, starting with Free Will","Chapters 8–10, starting with Justice"],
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
    'p06-b1': ["Chapter 1, On Violence, from the start to the subheading On Violence in the International Context","Chapter 1, On Violence in the International Context, from that subheading to the end of Chapter 1","Grandeur and Weakness of Spontaneity","The Pitfalls of National Consciousness","On National Culture","Colonial War and Mental Disorders"],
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

  const additionalBooks = [
    ...paideiaCurriculum.books,
    ["p00-1", "p00-books-1", "The Problems of Philosophy", "Bertrand Russell", "https://search.worldcat.org/search?q=The%20Problems%20of%20Philosophy%20Bertrand%20Russell", ["Chapters 1–2", "Chapters 3–5", "Chapters 6–8", "Chapters 9–11", "Chapters 12–15"]],
    ["p00-1", "p00-books-2", "Think", "Simon Blackburn", "https://search.worldcat.org/search?q=Think%20Simon%20Blackburn", ["Knowledge", "Mind", "Free Will", "The Self", "Reasoning"]],
    ["p01-1", "p01-books-1", "Symposium", "Plato", "https://search.worldcat.org/search?q=Symposium%20Plato", ["172a–180b", "180c–201c", "201d–212c", "212d–223d"]],
    ["p01-1", "p01-books-2", "Discourses", "Epictetus", "https://search.worldcat.org/search?q=Discourses%20Epictetus", ["Book I, chapters 1 and 4", "Book II, chapters 5 and 18", "Book III, chapters 2 and 12", "Book IV, chapter 1"]],
    ["p01-1", "p01-books-3", "On the Nature of Things", "Lucretius", "https://search.worldcat.org/search?q=On%20the%20Nature%20of%20Things%20Lucretius", ["Book I, opening through the argument against creation from nothing", "Book II, the swerve and atomic motion", "Book III, the argument against fearing death"]],
    ["p02-1", "p02-books-1", "The Consolation of Philosophy", "Boethius", "https://search.worldcat.org/search?q=The%20Consolation%20of%20Philosophy%20Boethius", ["Book I", "Book II", "Book III", "Book IV", "Book V"]],
    ["p02-1", "p02-books-2", "The Decisive Treatise", "Averroes", "https://search.worldcat.org/search?q=The%20Decisive%20Treatise%20Averroes", ["Opening argument on the status of philosophy", "Demonstration, interpretation, and audiences"]],
    ["p02-1", "p02-books-3", "The Guide of the Perplexed", "Maimonides", "https://search.worldcat.org/search?q=The%20Guide%20of%20the%20Perplexed%20Maimonides", ["Part I, chapters 50 and 56–60", "Part II, chapters 13 and 25"]],
    ["p03-1", "p03-books-1", "Ethics", "Baruch Spinoza", "https://search.worldcat.org/search?q=Ethics%20Baruch%20Spinoza", ["Part I, definitions and propositions 1–15", "Part I, appendix", "Part III, preface and propositions 1–9", "Part V, propositions 1–10"]],
    ["p03-1", "p03-books-2", "An Enquiry Concerning Human Understanding", "David Hume", "https://search.worldcat.org/search?q=An%20Enquiry%20Concerning%20Human%20Understanding%20David%20Hume", ["Sections I–III", "Sections IV–V", "Section VII", "Section X", "Section XII"]],
    ["p03-1", "p03-books-3", "On the Genealogy of Morality", "Friedrich Nietzsche", "https://search.worldcat.org/search?q=On%20the%20Genealogy%20of%20Morality%20Friedrich%20Nietzsche", ["Preface", "First Essay, sections 1–10", "First Essay, sections 11–17", "Second Essay, sections 1–8", "Third Essay, sections 11–15"]],
    ["p08-1", "p03-books-4", "Leviathan", "Thomas Hobbes", "https://www.gutenberg.org/ebooks/3207", ["Chapters 13–14", "Chapters 15–16", "Chapters 17–18"]],
    ["p04-1", "p04-books-1", "Existentialism Is a Humanism", "Jean-Paul Sartre", "https://search.worldcat.org/search?q=Existentialism%20Is%20a%20Humanism%20Jean-Paul%20Sartre", ["The lecture through the discussion of abandonment", "From the example of the student through the end of the lecture"]],
    ["p04-1", "p04-books-2", "Phenomenology of Perception", "Maurice Merleau-Ponty", "https://search.worldcat.org/search?q=Phenomenology%20of%20Perception%20Maurice%20Merleau-Ponty", ["Preface", "Part One, The Body, opening chapter", "Part One, The Spatiality of One’s Own Body and Motility"]],
    ["p05-1", "p05-books-1", "Of Grammatology", "Jacques Derrida", "https://search.worldcat.org/search?q=Of%20Grammatology%20Jacques%20Derrida", ["Part I, The End of the Book and the Beginning of Writing", "Part I, Linguistics and Grammatology"]],
    ["p05-1", "p05-books-2", "The Order of Things", "Michel Foucault", "https://search.worldcat.org/search?q=The%20Order%20of%20Things%20Michel%20Foucault", ["Preface", "Chapter 1, Las Meninas", "Chapter 10, The Human Sciences"]],
    ["p06-1", "p06-books-1", "The Souls of Black Folk", "W. E. B. Du Bois", "https://search.worldcat.org/search?q=The%20Souls%20of%20Black%20Folk%20W.%20E.%20B.%20Du%20Bois", ["The Forethought and Of Our Spiritual Strivings", "Of the Dawn of Freedom", "Of Mr. Booker T. Washington and Others", "Of the Sorrow Songs"]],
    ["p06-1", "p06-books-2", "Orientalism", "Edward Said", "https://search.worldcat.org/search?q=Orientalism%20Edward%20Said", ["Introduction", "Chapter 1, Knowing the Oriental", "Chapter 1, Imaginative Geography and Its Representations"]],
    ["p06-1", "p06-books-3", "Capital, Volume I", "Karl Marx", "https://search.worldcat.org/search?q=Capital%2C%20Volume%20I%20Karl%20Marx", ["Chapter 1, sections 1–2", "Chapter 1, section 4", "Chapter 10, sections 1–3"]],
    ["p07-1", "p07-books-1", "Feminist Theory: From Margin to Center", "bell hooks", "https://search.worldcat.org/search?q=Feminist%20Theory%3A%20From%20Margin%20to%20Center%20bell%20hooks", ["Chapter 1, Black Women: Shaping Feminist Theory", "Chapter 2, Feminism: A Movement to End Sexist Oppression", "Chapter 4, Sisterhood: Political Solidarity Between Women"]],
    ["p07-1", "p07-books-2", "Gender Trouble", "Judith Butler", "https://search.worldcat.org/search?q=Gender%20Trouble%20Judith%20Butler", ["Preface to the original edition", "Chapter 1, opening sections on women and feminism", "Chapter 1, concluding sections on identity and agency"]],
    ["p08-1", "p08-books-1", "Reasons and Persons", "Derek Parfit", "https://search.worldcat.org/search?q=Reasons%20and%20Persons%20Derek%20Parfit", ["Part III, chapter 10", "Part III, chapter 11", "Part IV, chapter 16"]],
    ["p09-1", "p09-books-1", "Love’s Knowledge", "Martha C. Nussbaum", "https://search.worldcat.org/search?q=Love%E2%80%99s%20Knowledge%20Martha%20C.%20Nussbaum", ["Introduction", "The essay Flawed Crystals: James’s The Golden Bowl and Literature as Moral Philosophy"]],
    ["r02-1", "r02-books-1", "The Odyssey", "Homer", "https://search.worldcat.org/search?q=The%20Odyssey%20Homer", ["Books 1–4", "Books 5–8", "Books 9–12", "Books 13–16", "Books 17–20", "Books 21–24"]],
    ["r03-1", "r03-books-1", "Inferno", "Dante Alighieri", "https://search.worldcat.org/search?q=Inferno%20Dante%20Alighieri", ["Cantos 1–5", "Cantos 6–11", "Cantos 12–17", "Cantos 18–23", "Cantos 24–29", "Cantos 30–34"]],
    ["r03-1", "r03-books-2", "Purgatorio", "Dante Alighieri", "https://search.worldcat.org/search?q=Purgatorio%20Dante%20Alighieri", ["Cantos 1–6", "Cantos 7–12", "Cantos 13–18", "Cantos 19–24", "Cantos 25–30", "Cantos 31–33"]],
    ["r04s-1", "r04s-books-1", "Hamlet", "William Shakespeare", "https://search.worldcat.org/search?q=Hamlet%20William%20Shakespeare", ["Acts 1–2", "Act 3", "Acts 4–5"]],
    ["r05e-1", "r05e-books-1", "Don Quixote", "Miguel de Cervantes", "https://search.worldcat.org/search?q=Don%20Quixote%20Miguel%20de%20Cervantes", ["Part I, prologue and chapters 1–10", "Part I, chapters 11–20", "Part I, chapters 21–35", "Part I, chapters 36–52", "Part II, prologue and chapters 1–11", "Part II, chapters 12–35", "Part II, chapters 36–53", "Part II, chapters 54–74"]],
    ["r06-1", "r06-books-1", "The Great Gatsby", "F. Scott Fitzgerald", "https://search.worldcat.org/search?q=The%20Great%20Gatsby%20F.%20Scott%20Fitzgerald", ["Chapters 1–3", "Chapters 4–6", "Chapters 7–9"]],
    ["r07-1", "r07-books-1", "North", "Seamus Heaney", "https://search.worldcat.org/search?q=North%20Seamus%20Heaney", ["Mossbawn: Two Poems in Dedication", "Bog Queen, The Grauballe Man, and Punishment", "Whatever You Say Say Nothing and Exposure"]],
    ["g02a-1", "g02a-books-1", "The Dead Sea Scrolls Today", "James C. VanderKam", "https://search.worldcat.org/search?q=The%20Dead%20Sea%20Scrolls%20Today%20James%20C.%20VanderKam", ["The discovery of the scrolls", "The Qumran community", "The scrolls and the Hebrew Bible"]],
    ["g03-1", "g03-books-1", "The Gospel of Mary of Magdala", "Karen L. King", "https://search.worldcat.org/search?q=The%20Gospel%20of%20Mary%20of%20Magdala%20Karen%20L.%20King", ["Read the surviving Gospel of Mary in translation", "Review the commentary on Mary’s authority and the disciples’ dispute"]],
    ["g03-1", "g03-books-2", "Ancient Gnosticism: Traditions and Literature", "Birger A. Pearson", "https://search.worldcat.org/search?q=Ancient%20Gnosticism%3A%20Traditions%20and%20Literature%20Birger%20A.%20Pearson", ["Opening discussion of what counts as Gnosticism", "Discussion of Sethian texts", "Discussion of Valentinian traditions"]],
    ["g06-1", "g06-books-1", "The Gnostic New Age", "April D. DeConick", "https://search.worldcat.org/search?q=The%20Gnostic%20New%20Age%20April%20D.%20DeConick", ["Introduction", "Read the first chapter and map its argument", "Read the next chapter and compare its framing with the introduction"]],
    ["f01-1", "f01-books-1", "Le Petit Nicolas", "René Goscinny and Jean-Jacques Sempé", "https://search.worldcat.org/search?q=Le%20Petit%20Nicolas%20Ren%C3%A9%20Goscinny%20and%20Jean-Jacques%20Semp%C3%A9", ["Un souvenir qu’on va chérir", "Les cow-boys", "Le Bouillon"]],
    ["f02-1", "f02-books-1", "Le Petit Prince", "Antoine de Saint-Exupéry", "https://search.worldcat.org/search?q=Le%20Petit%20Prince%20Antoine%20de%20Saint-Exup%C3%A9ry", ["Chapters 1–4", "Chapters 5–9", "Chapters 10–15", "Chapters 16–21", "Chapters 22–27"]],
    ["f03-1", "f03-books-1", "Candide", "Voltaire", "https://fr.wikisource.org/wiki/Candide,_ou_l%E2%80%99Optimisme/Beuchot_1829", ["Chapters 1-6", "Chapters 7-12", "Chapters 13-18", "Chapters 19-24", "Chapters 25-30"]],
    ["f04-1", "f04-books-1", "L’Étranger", "Albert Camus", "https://search.worldcat.org/search?q=L%E2%80%99%C3%89tranger%20Albert%20Camus", ["Part I, chapters 1–3", "Part I, chapters 4–6", "Part II, chapters 1–3", "Part II, chapters 4–5"]],
    ["f05-1", "f05-books-1", "Trois contes", "Gustave Flaubert", "https://search.worldcat.org/search?q=Trois%20contes%20Gustave%20Flaubert", ["Un cœur simple, opening through Virginie’s departure", "Un cœur simple, from Virginie’s departure to the end", "La Légende de saint Julien l’Hospitalier", "Hérodias"]]
  ];

  for (const [, id, , , , portions] of additionalBooks) plans[id] = portions;

  function curatedPart(module) {
    const resourceId = module.resources[0]?.id || '';
    if (resourceId.startsWith('cw-') && typeof paideiaCreativeWritingPath !== 'undefined') {
      return paideiaCreativeWritingPath[module.id];
    }
    if (/^r\d/.test(resourceId) && typeof paideiaLiteraturePath !== 'undefined') {
      return paideiaLiteraturePath[module.id];
    }
    if (/^g\d/.test(resourceId) && typeof paideiaGnosticismPath !== 'undefined') {
      return paideiaGnosticismPath[module.id];
    }
    if (/^p\d/.test(resourceId) && typeof paideiaPhilosophyPath !== 'undefined') {
      return paideiaPhilosophyPath[module.id];
    }
    if (/^f\d/.test(resourceId) && typeof paideiaFrenchPath !== 'undefined') {
      return paideiaFrenchPath[module.id];
    }
    return null;
  }

  function addBooks(modules) {
    for (const module of modules) {
      const ids = new Set(module.resources.map(resource => resource.id));
      for (const resource of curatedPart(module)?.resources || []) {
        const { parts, ...catalogEntry } = resource;
        plans[resource.id] = parts;
        if (!ids.has(resource.id)) module.resources.push(catalogEntry);
      }
      for (const [anchor, id, title, creator, url] of additionalBooks) {
        if (ids.has(anchor) && !ids.has(id)) {
          module.resources.push({ id, title, creator, url, type: ['cw-brooks-audio', 'f-restaurant', 'p-medieval-series'].includes(id) ? 'podcast' : 'book', note: 'Assigned portions are in My Path.' });
        }
      }
    }
  }

  // Pair related resources by their stable installment IDs.
  const topicGroups = [
    ...(typeof creativeWritingTopics === 'undefined' ? [] : creativeWritingTopics),
    ["Session 1 - MIT syllabus orientation", ["r00-mit-intro"]],
    ["Levels of reading and close reading",["r00-3:1","r00-3:2","r00-8:1","r00-7"],"Annotate a paragraph and explain how one word shapes your interpretation."],
    ["Analytical reading in practice",["r00-3:3","r00-3:4"],"Apply the analytical reading questions to a course text. Identify its main argument and explain where you agree or disagree."],
    ["Deepening analytical reading",["r00-3:8","r00-3:5"]],
    ["Reading and note-taking",["r00-4:1"]],
    ["Story and plot",["r01-3:1","r01-3:3"],"Outline a scene in chronological order and in the order the reader learns what happened."],
    ["Narration and point of view",["r01-6:1","r01-6:2"]],
    ["Achilles withdraws",["r02-4:1"]],
    ["The fighting intensifies",["r02-4:2","r02-5:1"]],
    ["The war turns",["r02-4:3","r02-2:9"]],
    ["Defending the ships",["r02-4:4","r02-5:2"]],
    ["The struggle for the ships",["r02-4:5"]],
    ["Patroclus and Achilles",["r02-4:6","r02-5:3","r02-2:10"]],
    ["Achilles returns",["r02-4:7"]],
    ["Hector, Priam, and grief",["r02-4:8","r02-5:4","r02-2:11"]],
    ["The opening cantos of Paradiso",["r03-7:1","r03-1:16"]],
    ["Justice and the heavens",["r03-7:2","r03-1:17"]],
    ["Francis and Dominic",["r03-7:3","r03-1:18"]],
    ["Cacciaguida and exile",["r03-7:4","r03-1:19"]],
    ["Faith and hope",["r03-7:5","r03-1:20","r03-1:21"]],
    ["Angels and creation",["r03-7:6","r03-1:22"]],
    ["Dante’s final vision",["r03-7:7","r03-1:23"]],
    ["The fallen angels",["r05e-3:1","r05e-2:9"]],
    ["Heaven and Eden",["r05e-3:2","r05e-2:13","r05e-2:14"]],
    ["War in heaven",["r05e-3:3","r05e-2:15"]],
    ["Creation and Adam’s story",["r05e-3:4","r05e-2:16"]],
    ["Temptation and the fall",["r05e-3:5","r05e-2:17","r05e-2:18"]],
    ["Prophecy and departure",["r05e-3:6","r05e-2:19","r05e-2:20"]],
    ["Structuralism",["r05-1:8","r05-2:2","r05-3:2"]],
    ["Deconstruction",["r05-1:10","r05-1:11","r05-2:3"]],
    ["Faulkner and Benjy",["r06-8:1","r06-1:6"]],
    ["Faulkner and Quentin",["r06-8:2","r06-1:7"]],
    ["Faulkner and Jason",["r06-8:3","r06-1:8"]],
    ["Faulkner and Dilsey",["r06-8:4","r06-1:9"]],
    ["Frost and poetic form",["r07-1:2","r07-2:9"]],
    ["Imagism",["r07-1:8","r07-2:3"]],
    ["The Harlem Renaissance",["r07-1:15","r07-2:8"]],
    ["William Carlos Williams",["r07-1:16","r07-2:4"]],
    ["Borges and world literature",["r08-4:1","r08-1:5"]],
    ["Johannite theology and ancient Gnosticism",["g00-1:1","g00-6:1"],"Write one distinction between modern Johannite theology and the ancient traditions in the reading."],
    ["Genesis, creation, and the flood",["g01-2:1","g01-1:3","g01-1:4"],"Compare how the creation accounts present the relationship between God and humanity."],
    ["The patriarchs",["g01-2:2","g01-1:5"]],
    ["Jacob and Joseph",["g01-2:3","g01-1:6"]],
    ["From Egypt to Sinai",["g01-2:4","g01-1:8"]],
    ["Job and wisdom literature",["g01-2:5","g01-1:20"]],
    ["Biblical poetry",["g01-2:6","g01-2:7","g01-1:21"]],
    ["Daniel and apocalypse",["g01-2:9","g01-1:23"]],
    ["Second Temple apocalypticism",["g01-3:1","g02a-1"]],
    ["Johannine communities",["g02-3:1","g02-1:11","g02-2:13"]],
    ["The Gospel of Thomas",["g03-2:1","g03-5:1"]],
    ["Sophia and creation",["g03-2:4","g03-5:2","g03-1:2"]],
    ["Thunder, Perfect Mind",["g03-3:3","g03-1:1"]],
    ["Valentinian traditions",["g03-4:3","g03-1:10"]],
    ["Valentinus and the heresiologists",["g04-2:3","g04-3:1","g04-1:7"]],
    ["Greetings and introductions",["f01-2:1","f01-4:2"],"Record an introduction with your name, where you live, and one interest."],
    ["Identity and origins",["f01-2:2","f01-4:1","f01-4:4"]],
    ["Travel and destinations",["f01-2:3","f01-4:25","f01-4:26"]],
    ["Describing people",["f01-2:4","f01-3:3","f01-4:3"]],
    ["Food and ordering",["f01-2:5","f01-4:7","f01-4:13"]],
    ["Housing and invitations",["f01-2:8","f01-4:9","f01-4:12"]],
    ["Health and appointments",["f01-2:10","f01-4:21","f01-4:22"]],
    ["Work and professional life",["f01-2:12","f01-4:17","f01-4:19"]],
    ["Academic French reading strategies",["f03-1:1"],"Translate a short passage and mark the clues you used to resolve unfamiliar words."],
    ["Reading and summarizing scholarship",["f04-1:1","f04-2:1"]],
    ["Locating and citing a primary source",["f05-1:1","f05-1:2"]],
    ["Comparing translations of the Secret Book of John",["f06-2:1","f06-2:2"]],
    ["Arguments from design",["p00-4:1","p00-4:2","p00-4:4"],"State one premise of the design argument and write an objection."],
    ["Socratic inquiry and the trial",["p01-b1:1","p01-b1:2","p01-3:1"]],
    ["Happiness and virtue",["p01-b2:1","p01-3:7"]],
    ["Plotinus on beauty",["p02-b1:1","p02-b1:2","p02-1:1"]],
    ["Plotinus against the Gnostics",["p02-b1:3","p02-b1:4","p02-1:2"]],
    ["Utilitarianism and moral trade-offs",["p03-b3:1","p03-b3:2","p03-2:1","p03-2:2"]],
    ["Kant on duty and universal law",["p03-b2:1","p03-b2:2","p03-2:6"],"Apply Kant’s test to an example from the lecture and explain your result."],
    ["Kierkegaard on Abraham and faith",["p04-b1:1","p04-2"]],
    ["Heidegger and being-in-the-world",["p04-b2:3","p04-b2:4","p04-1"]],
    ["Foucault on punishment and discipline",["p05-b1:1","p05-b1:2"]],
    ["Colonial violence and liberation",["p06-b1:1","p06-b1:2"]],
    ["Beauvoir and the construction of womanhood",["p07-b1:1","p07-2:1"]],
    ["Epic homecoming and reputation", ["r02-books-1:1", "r02-2:12"]],
    ["Dante enters the Inferno", ["r03-books-1:1", "r03-1:3"]],
    ["Dante begins the ascent of Purgatory", ["r03-books-2:1", "r03-1:10"]],
    ["Cervantes and the invention of Don Quixote", ["r05e-books-1:1", "r05e-1:2"]],
    ["Gatsby and the narrator", ["r06-books-1:1", "r06-1:4"]],
    ["Qumran and the Dead Sea Scrolls", ["g02a-books-1:1", "g02a-1"]],
    ["Writing and deconstruction", ["p05-books-1:1", "p05-1:10"]],
    ["The commodity and its value", ["p06-books-3:1", "p06-1"]],
    ["Personal identity over time", ["p08-books-1:1", "p08-2:9"]]
  ];

  const readingLinks = {
    'p00-4': 'https://ocw.mit.edu/courses/24-00-problems-of-philosophy-fall-2019/pages/readings/'
  };

  const supplementalSessions = {
    "r00-1": [
      {
        "number": 5,
        "portion": "Session 5 — Close-reading workshop",
        "url": "https://ocw.mit.edu/courses/21l-000j-writing-about-literature-fall-2010/pages/assignments/#close-reading",
        "instructions": [
          "Choose one paragraph from Frankenstein. Mark a repeated word, a change in tone, and a detail you initially missed. Use them to draft a claim and choose one question for a short report.",
          "Save your notes or draft with the session number so you can find it for the next assignment."
        ]
      },
      {
        "number": 6,
        "portion": "Session 6 — Library research workshop",
        "url": "https://ocw.mit.edu/courses/21l-000j-writing-about-literature-fall-2010/pages/assignments/#close-reading",
        "instructions": [
          "Find one scholarly source relevant to your report question. Record its author, title, and a useful page. Finish the close-reading paper described in MIT’s assignments.",
          "Save your notes or draft with the session number so you can find it for the next assignment."
        ]
      },
      {
        "number": 14,
        "portion": "Session 14 — Revising the source essay",
        "url": "https://ocw.mit.edu/courses/21l-000j-writing-about-literature-fall-2010/pages/assignments/#revised-essay",
        "instructions": [
          "Reread the passage from Shelley and the source you compared it with. Revise one paragraph to explain what Shelley changes and why. Save both versions.",
          "Save your notes or draft with the session number so you can find it for the next assignment."
        ]
      },
      {
        "number": 19,
        "portion": "Session 19 — Character-study workshop",
        "url": "https://ocw.mit.edu/courses/21l-000j-writing-about-literature-fall-2010/pages/assignments/#character-study",
        "instructions": [
          "Pick a scene in Benito Cereno and chart the differences between what a character says, what they do, and what Delano assumes. Use the chart to plan the character-study essay.",
          "Save your notes or draft with the session number so you can find it for the next assignment."
        ]
      },
      {
        "number": 25,
        "portion": "Session 25 — Comparison essay workshop",
        "url": "https://ocw.mit.edu/courses/21l-000j-writing-about-literature-fall-2010/pages/assignments/#comparison-essay",
        "instructions": [
          "Choose a theme that appears in both Wilde and Bechdel. Put one passage or panel from each in your notes and draft a thesis about how the two works handle that theme differently.",
          "Save your notes or draft with the session number so you can find it for the next assignment."
        ]
      }
    ],
    "r01-1": [
      {
        "number": 4,
        "portion": "Session 4 — First essay",
        "url": "https://ocw.mit.edu/courses/21l-003-introduction-to-fiction-fall-2003/pages/assignments/#essays",
        "instructions": [
          "Open the provider’s Assignments page and find Essay 1. Use one passage from the assigned reading to build a claim and draft the three-page essay.",
          "Save your notes or draft with the session number so you can find it for the next assignment."
        ]
      },
      {
        "number": 7,
        "portion": "Session 7 — First revision",
        "url": "https://ocw.mit.edu/courses/21l-003-introduction-to-fiction-fall-2003/pages/assignments/#notes-on-essays",
        "instructions": [
          "Revisit the first essay. Choose one paragraph where the evidence or reasoning is thin, revise it, and save both versions.",
          "Save your notes or draft with the session number so you can find it for the next assignment."
        ]
      },
      {
        "number": 10,
        "portion": "Session 10 — Second essay",
        "url": "https://ocw.mit.edu/courses/21l-003-introduction-to-fiction-fall-2003/pages/assignments/#essays",
        "instructions": [
          "Use MIT’s Essay 2 prompt. Outline a claim and the passages that support it, then draft the five-page response. The calendar repeats this session number for a registration deadline, which you can ignore.",
          "Save your notes or draft with the session number so you can find it for the next assignment."
        ]
      },
      {
        "number": 16,
        "portion": "Session 16 — Third essay",
        "url": "https://ocw.mit.edu/courses/21l-003-introduction-to-fiction-fall-2003/pages/assignments/#essays",
        "instructions": [
          "Open the Essay 3 prompt on the provider’s Assignments page. Identify each requirement before drafting and save the response with the passages you cite.",
          "Save your notes or draft with the session number so you can find it for the next assignment."
        ]
      },
      {
        "number": 26,
        "portion": "Session 26 — Fourth essay",
        "url": "https://ocw.mit.edu/courses/21l-003-introduction-to-fiction-fall-2003/pages/assignments/#essays",
        "instructions": [
          "Open the Essay 4 prompt on the provider’s Assignments page. Outline the argument, collect passage references, and draft the seven-page response.",
          "Save your notes or draft with the session number so you can find it for the next assignment."
        ]
      }
    ],
    "r04s-5": [
      {
        "number": 6,
        "portion": "Session 6–7 — Critical readings on Hamlet",
        "url": "https://ocw.mit.edu/courses/21l-703-english-renaissance-drama-theatre-and-society-in-the-age-of-shakespeare-fall-2003/pages/readings/",
        "instructions": [
          "Use the Sessions 6–7 row in MIT Readings for Moretti, Dollimore, Derrida, Carruthers, and Goldberg. Where MIT gives only a book title, use the index to locate its discussion of Hamlet. State one critic’s claim and test it against a passage from the play.",
          "Save your notes or draft with the session number so you can find it for the next assignment."
        ]
      },
      {
        "number": 13,
        "portion": "Session 13–14 — Court conduct and The Duchess of Malfi",
        "url": "https://ocw.mit.edu/courses/21l-703-english-renaissance-drama-theatre-and-society-in-the-age-of-shakespeare-fall-2003/pages/readings/",
        "instructions": [
          "Find Castiglione, Jardine, Whigham, and the courtesy manuals in the Sessions 13–14 row. Consult the cited material through a library where MIT gives only a citation. Compare one rule of courtly behavior with what happens in a specific scene.",
          "Save your notes or draft with the session number so you can find it for the next assignment."
        ]
      },
      {
        "number": 18,
        "portion": "Session 18–19 — Sources and criticism for Arden of Faversham",
        "url": "https://ocw.mit.edu/courses/21l-703-english-renaissance-drama-theatre-and-society-in-the-age-of-shakespeare-fall-2003/pages/readings/",
        "instructions": [
          "Start with the ballad, marriage homily, and Heywood PDFs in the Sessions 18–19 row. Use the same row for Holinshed, Bacon, Baker, and Belsey. Choose a detail in a source and trace how the play changes it.",
          "Save your notes or draft with the session number so you can find it for the next assignment."
        ]
      },
      {
        "number": 25,
        "portion": "Session 25–26 — Sources and criticism for The Island Princess",
        "url": "https://ocw.mit.edu/courses/21l-703-english-renaissance-drama-theatre-and-society-in-the-age-of-shakespeare-fall-2003/pages/readings/",
        "instructions": [
          "Open the two Hakluyt PDFs in the Sessions 25–26 row, then use the citations for Argensola, Brenner, and Raman to find the remaining material. Compare one claim about trade or empire with a scene and use that comparison in your paper.",
          "Save your notes or draft with the session number so you can find it for the next assignment."
        ]
      }
    ],
    "p01-3": [
      {
        "number": 1,
        "portion": "Session 1 - Read MIT’s notes on the Apology and Crito",
        "url": "https://ocw.mit.edu/courses/24-01-classics-of-western-philosophy-spring-2016/resources/mit24_01s16_ses1/",
        "instructions": [
          "Download and read The Apology and Crito, MIT’s Session 1 lecture notes. The separate readings table assigns Plato’s Apology in Session 2.",
          "Write down one charge against Socrates and one question about his defense to carry into the dialogue."
        ]
      },
      {
        "number": 20,
        "portion": "Session 20 — Continuing Kant’s imperatives",
        "url": "https://ocw.mit.edu/courses/24-01-classics-of-western-philosophy-spring-2016/resources/mit24_01s16_ses19/",
        "instructions": [
          "Use the linked Session 19 lecture notes and reopen Kant’s Groundwork, Second Section. MIT lists no new reading or notes for Session 20. Write one conditional instruction and one command Kant would regard as unconditional. Explain the difference.",
          "Save your notes or draft with the session number so you can find it for the next assignment."
        ]
      },
      {
        "number": 26,
        "portion": "Session 26 — Course review",
        "url": "https://ocw.mit.edu/courses/24-01-classics-of-western-philosophy-spring-2016/pages/lecture-notes/",
        "instructions": [
          "Use your notes and MIT’s lecture-notes index to review. Choose two authors who give different answers to one question, state each answer, and write one objection. MIT lists no new reading or lecture notes for the final meeting.",
          "Save your notes or draft with the session number so you can find it for the next assignment."
        ]
      }
    ],
    "p00-4": [
      {
        "number": 1,
        "portion": "Session 1 - Read Basics of Analytic Philosophy",
        "url": "https://ocw.mit.edu/courses/24-00-problems-of-philosophy-fall-2019/resources/mit24_00f19_lecturehandout1/",
        "instructions": [
          "Download and read MIT’s first lecture handout, Basics of Analytic Philosophy. The readings table lists no separate text for Session 1.",
          "Pick a question from the handout. Write a provisional answer and give one reason for it as a numbered premise."
        ]
      }
    ],
    "r04-1": [
      {
        "number": 1,
        "portion": "Session 1 - Major English Novels syllabus orientation",
        "url": "https://ocw.mit.edu/courses/21l-471-major-english-novels-spring-2009/pages/syllabus/#course-description",
        "instructions": [
          "Read Course Description and check Required Textbooks. MIT lists this meeting as introductions. The first assigned reading appears in Session 2.",
          "Record the edition you’ll use and mark where you intend to stop for the first third."
        ]
      }
    ]
  };

  const ethicalValues = '21l-450-literature-and-ethical-values-fall-2002';
  const mitCourses = {
    'r00-1': '21l-000j-writing-about-literature-fall-2010',
    'r01-1': '21l-003-introduction-to-fiction-fall-2003',
    'r02-7': '21l-422-tragedy-fall-2002',
    'r04s-4': '21l-009-shakespeare-spring-2004',
    'r04s-5': '21l-703-english-renaissance-drama-theatre-and-society-in-the-age-of-shakespeare-fall-2003',
    'r04-1': '21l-471-major-english-novels-spring-2009',
    'r05-2': '21l-451-introduction-to-literary-theory-fall-2014',
    'r07-3': '21l-315-prizewinners-spring-2007',
    'r09-2': ethicalValues,
    'p09-1': ethicalValues,
    'p00-4': '24-00-problems-of-philosophy-fall-2019',
    'p01-3': '24-01-classics-of-western-philosophy-spring-2016'
  };

  const genesisOpening = {
    portion: 'Session 1 - Genesis 2–3',
    page: 'readings',
    instructions: [
      'Read Genesis Chapters 2 and 3. MIT names Genesis in its Readings table without giving chapter numbers. Paideia assigns these two chapters to start.',
      'Find the command in Chapter 2 and compare it with the way it is repeated in Chapter 3. Save the two verse references and explain one difference.'
    ],
    studyLinks: [{ label: 'Genesis online (Project Gutenberg)', url: 'https://www.gutenberg.org/ebooks/10' }]
  };

  const fictionReadingHeadings = [
    '', 'jane-austen', 'jane-austen', 'mary-shelley', 'mary-shelley', 'herman-melville',
    'herman-melville', 'herman-melville', 'leo-tolstoy', 'leo-tolstoy', 'nora-okja-keller',
    'nora-okja-keller', 'oscar-wilde', 'oscar-wilde', 'kate-chopin', 'kate-chopin',
    'virginia-woolf', 'virginia-woolf', 'virginia-woolf', 'virginia-woolf'
  ];
  const theoryHeadings = [
    'new-criticism-and-american-reader-response-criticism', 'structuralism', 'deconstruction',
    'psychoanalysis-freud', 'psychoanalysis-and-lacan', 'michel-foucault', 'latour-and-kittler'
  ];
  const silentFrankenstein = {
    label: 'Watch the 1910 Frankenstein (Library of Congress on YouTube)',
    url: 'https://www.youtube.com/watch?v=s2lYKCIAVoI'
  };
  const mitSessionDetails = {
    'r00-1:12': {
      portion: 'Session 12 - The 1910 and 1994 Frankenstein films',
      page: 'readings',
      studyLinks: [silentFrankenstein],
      instructions: [
        'Start with the linked 1910 Library of Congress film. MIT lists an early silent film without identifying the print. Paideia uses this restored version.',
        'Find Kenneth Branagh’s Mary Shelley’s Frankenstein (1994) through a library, rental, or streaming service. Compare the creation scenes and record how one image or sound in each film shapes your judgment of Victor.'
      ]
    },
    'r00-1:13': {
      portion: 'Session 13 - Revisit the silent Frankenstein adaptation',
      page: 'readings',
      studyLinks: [silentFrankenstein],
      instructions: [
        'Rewatch the final mirror scene of the linked 1910 film.',
        'Compare the ending with Volume III of Shelley’s novel. Cite a passage and note what the film’s ending changes about the creature’s fate.'
      ]
    },
    'r00-1:22': {
      portion: 'Session 22 - The Importance of Being Earnest in print and on screen',
      page: 'readings',
      instructions: [
        'Finish Wilde’s The Importance of Being Earnest. Find Oliver Parker’s 2002 film through a library, rental, or streaming service. MIT’s Readings page lists the film.',
        'Pick an exchange that appears in both versions. Compare what you infer from the dialogue alone with what the performers’ timing or expressions add. Save the act and timestamp.'
      ]
    },
    'r01-1:1': {
      portion: 'Session 1 - Introduction to Fiction syllabus orientation',
      page: 'syllabus/#course-description',
      instructions: [
        'Read Course Description and Required Reading. MIT’s calendar lists an opening meeting without a posted lecture or reading for that session.',
        'Locate the edition of Northanger Abbey you’ll use next. Write one question about how a storyteller might make an appearance misleading.'
      ]
    },
    'r01-1:27': {
      portion: 'Session 27 - Course conclusion and synthesis',
      page: 'readings',
      instructions: [
        'MIT lists this as the final meeting. Use your reading notes for this Paideia review.',
        'Pick two novels from the reading list. In a paragraph, compare one technique both use and cite one passage from each.'
      ]
    },
    'r02-7:1': {
      portion: 'Session 1 - Biblical passages and two English ballads',
      resource: 'lec1leviticus',
      instructions: [
          'Download the MIT PDF and read its full packet: Leviticus 16, Matthew 26:30–35 and 26:48–75, and the ballads Edward and Sir Patrick Spens.',
        'Note one detail from each reading about who bears the consequences of another person’s action. Record the verse or stanza for each example.'
      ]
    },
    'r02-7:3': {
      portion: 'Session 3 - Antigone and The Godfather',
      page: 'readings',
      instructions: [
        'Read Sophocles’s Antigone. Use the Session 3 PDF under MIT Readings as a companion. View Francis Ford Coppola’s The Godfather (1972) through a library, rental, or streaming service. MIT describes a classroom screening.',
        'Compare one choice in the play and one in the film where loyalty to family clashes with an obligation to others. Save the lines and timestamp you used.'
      ]
    },
    'r04s-4:1': {
      portion: 'Session 1 - Shakespeare syllabus orientation',
      page: 'syllabus/#course-requirements',
      instructions: [
        'Read Course Requirements. The first meeting is listed as an introduction; OpenCourseWare provides the syllabus and assignments for independent study.',
        'Find A Midsummer Night’s Dream in the Readings tab. Write down one choice a performer could change even if the words stay the same.'
      ]
    },
    'r04s-4:13': {
      portion: 'Session 13 - Choose a Hamlet scene to perform',
      page: 'assignments',
      instructions: [
        'Use the performance component in MIT’s Assignments materials as context. For this Paideia exercise, choose 12–20 lines of Hamlet and mark where the speaker’s aim or mood changes.',
        'Read the lines aloud and record two ways of handling that change. Save the lines and both delivery choices for rehearsal.'
      ]
    },
    'r04s-4:15': {
      portion: 'Session 15 - Plan the scene rehearsal',
      page: 'assignments',
      instructions: [
        'Reopen the Hamlet passage from Session 13. Mark three cues for pause, movement, or emphasis and explain how each affects the audience.',
        'Try the scene aloud. Record both parts yourself if needed, then note one change to test in Session 20.'
      ]
    },
    'r04s-4:20': {
      portion: 'Session 20 - Rehearse and record the scene',
      page: 'assignments',
      instructions: [
        'Apply the change you planned in Session 15. Record a complete run of your selected lines.',
        'Play it back and save one timestamp where the delivery clarified a relationship or conflict.'
      ]
    },
    'r04s-5:1': {
      portion: 'Session 1 - English Renaissance Drama syllabus orientation',
      page: 'syllabus/#general-overview',
      instructions: [
        'Read General Overview and scan the titles in Readings. MIT lists an opening meeting without assigned material in the readings table.',
        'Write one question about how the place or audience for a performance might affect the meaning of a play. Save it to revisit after reading The Spanish Tragedy.'
      ]
    },
    'r04s-5:2': {
      portion: 'Session 2 - Keith Wrightson, English Society, 1580–1680',
      page: 'readings',
      instructions: [
        'Find the edition listed in the Session 2 row. Read pp. 17–118 and 149–182. MIT provides the book citation.',
        'Choose one detail about English social hierarchy and one detail about household life. Save the page references for your reading of the plays.'
      ]
    },
    'r04s-5:16': {
      portion: 'Session 16 - Jonathan Sawday, The Body Emblazoned',
      page: 'readings',
      instructions: [
        'Locate The Body Emblazoned in a library. The MIT row names the book without page numbers and leaves the other secondary readings unspecified. For Paideia, read the introduction.',
        'Use one of Sawday’s ideas about representing the body to interpret an image or action in The Broken Heart. Save both page or line references.'
      ]
    }
  };

  const shakespeareScreenings = {
    2: ["A Midsummer Night's Dream", 'Choose a filmed adaptation and record the director and year. The MIT calendar gives the play title.'],
    6: ['Much Ado About Nothing', 'Choose a filmed adaptation and record the director and year. The MIT calendar gives the play title.'],
    19: ['Henry V', 'Use Laurence Olivier’s 1944 film.'],
    21: ['Henry V', 'Use Kenneth Branagh’s 1989 film.'],
    25: ['Ran', 'Use Akira Kurosawa’s 1985 film and compare it with King Lear.'],
    30: ["Prospero's Books", 'Use Peter Greenaway’s 1991 film and compare it with The Tempest.']
  };
  const shakespeareReports = {
    18: 'Choose a scene in Henry IV, Part 1. Explain a tension between the public image and private motives of a character.',
    22: 'Compare how Hal presents himself in Henry IV, Part 1 and as king in Henry V. Cite a passage from each play.',
    23: 'Choose a speech in Henry V. Explain what the speech asks of its audience and how a performer might deliver that appeal.'
  };

  const classicsSelections = [
    '', 'Plato, Apology', 'Plato, Euthyphro', 'Plato, Meno 70a–80d', 'Plato, Meno 80d–100b',
    'Plato, Phaedo 57a–95b', 'Aristotle, On the Soul, Books II–III; Politics, Book I; On the Generation of Animals',
    'Aristotle, Nicomachean Ethics, Book I, especially Chapters 1 and 7–8',
    'Aristotle, Nicomachean Ethics, Book II, especially Chapter 6',
    'Descartes, Meditation 1', 'Descartes, Meditation 2', 'Descartes, Meditations 3 and 5',
    'Descartes, Meditation 6; Elisabeth of Bohemia’s correspondence with Descartes, selection in the MIT reading list',
    'Margaret Cavendish, Observations upon Experimental Philosophy, pp. 125–149 in the Eileen O’Neill edition',
    'Hume, An Enquiry Concerning Human Understanding, Sections 1–3',
    'Hume, An Enquiry Concerning Human Understanding, Sections 4–5',
    'Hume, An Enquiry Concerning Human Understanding, Section 7',
    'Kant, Groundwork, First Section; “Of the Different Human Races”', 'Kant, Groundwork, Second Section',
    '', 'Mill, Utilitarianism, Chapters 2 and 4', 'Mill, The Subjection of Women, Chapters 1–2',
    'Mill, Principles of Political Economy, Book II, Chapter 5; Douglass, My Bondage and My Freedom, Chapters XIV–XVII',
    'W. E. B. Du Bois, The Souls of Black Folk, Chapters 1–2',
    'Simone de Beauvoir, The Second Sex, pp. 23–29 in the Borde and Malovany-Chevallier translation'
  ];

  function mitAssignment(resourceId, item) {
    const course = mitCourses[resourceId];
    if (!course) return item;
    const base = 'https://ocw.mit.edu/courses/' + course + '/';
    const number = item.number ?? Number(item.portion.match(/^Session (\d+)/)?.[1]);
    const ordinal = Number(item.id.split(':').at(-1));
    const details = course === ethicalValues && number === 1
      ? genesisOpening : mitSessionDetails[resourceId + ':' + number];
    if (details && !item.instructions) {
      const { page, resource, ...fields } = details;
      return { ...item, ...fields, url: base + (resource ? 'resources/' + resource + '/' : 'pages/' + (page.includes('#') ? page : page + '/')) };
    }
    if (item.instructions) return item;

    const readings = base + 'pages/readings/';
    if (resourceId === 'r01-1') return { ...item, url: readings + '#' + fictionReadingHeadings[ordinal - 1] };
    if (resourceId === 'r05-2') return { ...item, url: readings + '#' + theoryHeadings[ordinal - 1] };
    if (course === ethicalValues && number === 4) return {
      ...item,
      url: readings,
      portion: 'Session 4 - Plato, Republic, 403d–445d (Stephanus numbers)',
      instructions: [
        'Read Republic 403d–445d. Use the standard Stephanus numbers printed in the margins or text to find the passage in your edition.',
        'Mark where the discussion moves from educating the guardians to defining justice. Cite and explain one passage that connects the two questions.'
      ]
    };

    if (resourceId === 'r04s-4' && shakespeareScreenings[number]) {
      const [title, selection] = shakespeareScreenings[number];
      return {
        ...item,
        instructions: [
          'Find ' + title + ' through a library, rental, or streaming service. The linked MIT calendar identifies a classroom screening. ' + selection,
          'Choose a moment to compare with the play. Save a timestamp and explain what a choice of delivery, framing, or staging does to the scene.'
        ]
      };
    }
    if (resourceId === 'r04s-4' && shakespeareReports[number]) return {
      ...item,
      url: readings,
      instructions: [
        'Use this Paideia solo exercise for the class reporting activity in the MIT calendar. ' + shakespeareReports[number],
        'Save a one-paragraph report with line references or record a two-minute report and keep the references with it.'
      ]
    };
    if (resourceId === 'r07-3') {
      const pdf = number !== 3 && number !== 13;
      const text = number === 1 ? 'Heaney’s introduction to his Beowulf translation, Beowulf lines 1–1250, and Heaney’s poem “The Settle Bed”.'
        : number === 2 ? 'Heaney’s Beowulf, lines 1251–3182. Refer back to the translator’s introduction.'
        : 'the selection named above in the edition listed under MIT reading editions.';
      return {
        ...item,
        url: base + (pdf ? 'resources/lect' + number + '/' : 'pages/lecture-notes/'),
        studyLinks: [{ label: 'MIT reading editions', url: readings }],
        instructions: [
          'Read ' + text + (number <= 2 ? ' The line break is Paideia’s division of the poem across MIT’s two sessions.' : '') +
            (number <= 2 ? ' Then read the linked partial transcript of the discussion.' : pdf
              ? ' Then download and read the linked lecture notes for this session.' : ' MIT lists the topic without a lecture-notes PDF for this session.'),
          'Save a passage or line reference and explain one detail of the language, voice, or form that changed how you understood it.'
        ]
      };
    }
    if (resourceId === 'p01-3') {
      const studyLinks = number === 14 ? [] : [{
        label: 'MIT lecture notes for Session ' + number + ' (PDF)',
        url: base + 'resources/mit24_01s16_ses' + number + '/'
      }];
      return {
        ...item,
        portion: 'Session ' + number + ' - ' + classicsSelections[number],
        studyLinks,
        instructions: [
          'Find the named selection in the MIT Readings row for Session ' + number + '. Use the listed edition or reference numbers to identify the passage.' +
            (studyLinks.length ? ' Then read the linked lecture notes alongside the text.' : ' MIT provides the citation for this session.'),
          'State one claim in your own words and give the passage that led you to that interpretation. Save a question or objection to revisit.'
        ]
      };
    }
    if (resourceId === 'p00-4') {
      const session = Number.isFinite(number) ? number : ordinal === 3 ? 3 : 2;
      // The handout sequence omits Nagel’s “The Absurd.” Handout 19 goes with Session 20.
      const handout = session <= 18 ? session : session >= 20 && session <= 23 ? session - 1 : null;
      const studyLinks = handout ? [{
        label: 'MIT lecture handout ' + handout + ' (PDF)',
        url: base + 'resources/mit24_00f19_lecturehandout' + handout + '/'
      }] : [];
      return {
        ...item,
        studyLinks,
        instructions: [
          'Find this reading in the linked MIT Readings table under Session ' + session + '. Read the named chapter, excerpt, or article.' +
            (handout ? ' Use the linked lecture handout to review the argument after reading.' : ' Use the article or book citation in the table.'),
          'Write the author’s conclusion and one reason they give for it. Cite the passage and save a question about an assumption or inference.'
        ]
      };
    }
    return item.url.endsWith('/pages/calendar/') ? { ...item, url: readings } : item;
  }

  function steps(resource) {
    const course = coursePlans[resource.id];
    const plan = course || plans[resource.id]?.map(item => typeof item === 'string' ? { portion: item } : item);
    if (!plan) return [resource];
    const kind = course ? (resource.id === 'g00-1' ? 'Course' : 'Lecture') : 'Reading';
    const items = plan.flatMap((item, i) => {
      const base = {
        ...resource,
        ...item,
        id: resource.id + (course ? ':lesson:' : ':reading:') + (i + 1),
        url: item.url || readingLinks[resource.id] || resource.url,
        sequence: (item.kind || kind) + ' ' + (i + 1) + ' of ' + plan.length
      };
      const parts = paideiaCurriculum.splits[resource.id]?.[i];
      if (!parts) return [base];
      return parts.map((part, j) => {
        const detail = typeof part === 'string' ? { portion: part } : part;
        return {
          ...base,
          ...detail,
          id: base.id + '.part-' + (j + 1),
          portion: resource.id === 'g00-1' ? base.portion + ' · ' + detail.portion : detail.portion,
          sequence: 'Part ' + (j + 1) + ' of ' + parts.length
        };
      });
    });
    const supplemental = supplementalSessions[resource.id];
    const withMaterials = items.map(item => mitAssignment(resource.id, item));
    if (!supplemental) return withMaterials;
    const extra = supplemental.map(session => ({
      ...resource,
      ...session,
      id: resource.id + ':session:' + session.number
    }));
    if (resource.id === 'p00-4') return [...extra, ...withMaterials];
    const sessionNumber = item => item.number ?? Number(item.portion.match(/^Session (\d+)/)?.[1]);
    return [...withMaterials, ...extra].sort((a, b) => sessionNumber(a) - sessionNumber(b));
  }

  const literatureIntro = 'r05-1:lesson:1';
  const foundationIntro = 'r00-7';
  const parentId = id => id.split(':')[0];

  function isDone(completed, id) {
    if (/^(exercise|assessment):/.test(id)) return !!completed[id];
    if (id === literatureIntro && completed[foundationIntro]) return true;
    return !!(completed[id] || completed[id.split(".part-")[0]] || completed[parentId(id)]);
  }

  function setDone(completed, id, checked) {
    if (/^(exercise|assessment):/.test(id)) {
      if (checked) completed[id] = true;
      else delete completed[id];
      return;
    }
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
        if (hasPlan({ id })) items.forEach(item => {
          delete completed[item.id];
          delete completed[item.id.split('.part-')[0]];
        });
      }
      return;
    }
    if (completed[resourceId]) {
      items.forEach(item => { completed[item.id] = true; });
      delete completed[resourceId];
    }
    const previousId = id.split(".part-")[0];
    if (previousId !== id && completed[previousId]) {
      items.filter(item => item.id.startsWith(previousId + ".part-"))
        .forEach(item => { completed[item.id] = true; });
      delete completed[previousId];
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

  // These sequential lecture courses keep their provider order when a lesson is paired with a reading.
  const orderedCourses = new Set(['r05e-1', 'r05e-2', 'r06-1', 'g01-1', 'g02-1', 'p01-3', 'p03-2', 'p08-2']);
  const revisedTopics = new Set(paideiaCurriculum.groups.map(([topic]) => topic));
  const referenceFor = id => id.replace(/:(?:reading|lesson):/, ':').replace('.part-', '.');
  const orderedFirst = [
    'Session 1 - MIT syllabus orientation',
    'Dante’s departure and guides', 'Judgment and desire in the Inferno', 'Violence and fraud',
    'The last circles', 'Dante begins the ascent of Purgatory', 'The terraces and the Earthly Paradise',
    'The opening cantos of Paradiso', 'Justice and the heavens', 'Francis and Dominic',
    'Cacciaguida and exile', 'Faith and hope', 'Angels and creation', 'Dante’s final vision',
    'Orienting ancient evidence', 'The SBL style check', 'Testing an argument',
    'The Gospel of Thomas', 'Who gets to describe Barbelo?'
  ];

  function curatedTopics(part, groups, assessments) {
    const items = new Map(groups.flatMap(group => group.items.map(item => [item.id, item])));
    const used = new Set();
    const customize = (item, useSourceLink = false) => {
      const url = part.linkOverrides?.[item.id] || (useSourceLink && part.sourceLinks?.[parentId(item.id)]);
      const notes = part.notes?.[item.id];
      if (!notes) return url ? { ...item, url } : item;
      const { instructions, ...reading } = notes;
      return {
        ...item,
        ...(url ? { url } : {}),
        ...(instructions ? { instructions } : {}),
        reading: { portion: item.portion, scope: 'Complete only the assigned portion.', ...reading }
      };
    };
    const units = part.units.flatMap(unit => {
      const assigned = unit.refs.map(id => {
        const item = items.get(id);
        if (!item || used.has(id)) throw new Error('Invalid curated assignment: ' + id);
        used.add(id);
        return customize(item, true);
      });
      const sequence = [];
      let pending = [];
      for (const item of assigned) {
        if (pending.length && ['video', 'podcast', 'mooc'].includes(item.type)) {
          sequence.push({ topic: unit.title, items: pending });
          pending = [];
        }
        pending.push(item);
      }
      if (pending.length) sequence.push({
        topic: sequence.length ? unit.title + ' · Commentary' : unit.title,
        items: pending
      });
      if (unit.practice) {
        const { id, instructions } = unit.practice;
        used.add(id);
        sequence.push({
          topic: 'Practice: ' + unit.title,
          items: [{ id, title: unit.title, type: 'exercise', instructions }]
        });
      }
      return sequence;
    });

    const milestones = assessments.map((group, index) => {
      const replacement = part.assessment?.[index];
      return {
        ...group,
        items: group.items.map(item => replacement ? { ...item, ...replacement } : item)
      };
    });
    const remainingGroups = groups.map(group => ({
      ...group,
      items: group.items.filter(item => !used.has(item.id))
        .map(item => customize(item, !!part.notes?.[item.id]))
    })).filter(group => group.items.length);
    return [...units, ...remainingGroups, ...milestones];
  }

  function moduleTopics(module) {
    const firstId = module.resources.some(resource => resource.id === 'g00-2')
      ? 'g00-1' : module.resources[0]?.id;
    const all = module.resources.flatMap(steps);
    const remaining = new Map(all.map(item => [referenceFor(item.id), item]));
    const positions = new Map([...remaining.keys()].map((key, index) => [key, index]));
    const groups = [];
    const definitions = [
      ...paideiaCurriculum.groups,
      ...topicGroups.filter(([topic]) => !revisedTopics.has(topic) &&
        !['Johannite theology and ancient Gnosticism', 'Personal identity over time',
          'Food and ordering', 'Point of view and distance', 'Narrator and reader'].includes(topic))
    ];

    for (const [topic, ids, exercise] of definitions) {
      const references = ids.flatMap(id => id === 'cw-poems:1'
        ? ['cw-poems:1.1', 'cw-poems:1.2', 'cw-poems:1.3'] : [id]);
      if (!references.every(reference => remaining.has(reference))) continue;
      const items = references.map(reference => remaining.get(reference));
      references.forEach(reference => remaining.delete(reference));
      if (exercise) items.push({ id: 'exercise:' + references[0], title: exercise, type: 'exercise' });
      const priority = orderedFirst.indexOf(topic);
      const courseReference = references.find(reference => orderedCourses.has(parentId(reference)));
      const position = priority < 0 ? positions.get(courseReference || references[0]) : priority - orderedFirst.length;
      groups.push({ topic, items, position });
    }

    for (const [reference, item] of remaining) {
      groups.push({ topic: item.portion || item.title, items: [item],
        position: positions.get(reference) });
    }
    groups.sort((a, b) => a.position - b.position);

    const workshop = firstId?.startsWith('cw-');
    const french = firstId?.startsWith('f');
    const prompts = [
      ['Draft', module.deliverable],
      ['Feedback', french
        ? 'Share your recording or written work. Ask your partner which details were clear and where they needed clarification.'
        : 'Ask a reader to identify a clear moment and a confusing one. Record their evidence and choose a change.'],
      ['Revise', workshop
        ? 'Revise the structure or form in response to the reader. Save both versions and explain an important decision.'
        : 'Revise in response to feedback. Submit the finished work and explain one change.'],
      ...(workshop ? [['Line edit and submit',
        'Read the revision aloud. Line-edit for clarity and rhythm, then save the draft, feedback, revision and decision memo.']] : [])
    ];
    const assessments = module.deliverable ? prompts.map(([topic, title], i) => ({
      topic: topic + ' · ' + module.title,
      items: [{ id: 'assessment:' + firstId + ':' + (i + 1), title, type: 'exercise' }]
    })) : [];
    const part = curatedPart(module);
    const path = part ? curatedTopics(part, groups, assessments) : [...groups, ...assessments];
    return path.map(group => ({
        ...group,
        modId: module.id,
        items: group.items.map(item => ({
          ...item,
          assignmentContext: { track: firstId?.startsWith('cw-') ? 'cw' : firstId?.[0], topic: group.topic }
        }))
      }));
  }

  function studyTopics(modules) {
    return modules.flatMap(moduleTopics);
  }

  function currentTopic(modules, completed) {
    for (const group of studyTopics(modules)) {
      const items = group.items.filter(item => !isDone(completed, item.id));
      if (items.length) return { ...group, items };
    }
    return null;
  }

  return { addBooks, isDone, setDone, studyTopics, currentTopic };
})();
