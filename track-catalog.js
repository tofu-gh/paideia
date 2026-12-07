const TRACK_CATALOG = [
  { key: 'literature', name: 'Literature', storageKey: 'open_lit_degree_v1', href: './literature-degree.html', modules: [
  {
    id: 'I',
    title: 'Start Here: Reading, Research & Literary Craft',
    subtitle: 'University Equivalent: Foundations: Writing & Critical Reading',
    description: 'Build the reading, smart-note, and academic-argumentation habits required for upper-division literary analysis and peer-reviewed writing.',
    deliverable: 'Write a 450-word close reading with three annotations, a clear claim and one alternative interpretation',
    resources: [
      { id: 'r00-1', title: '21L.000J: Writing About Literature', creator: 'MIT OpenCourseWare', type: 'mooc', url: 'https://ocw.mit.edu/courses/21l-000j-writing-about-literature-fall-2010/', note: 'Text-only syllabus, readings & written assignments (no video lectures)' },
      { id: 'r00-mit-intro', title: 'Read the MIT Writing About Literature syllabus', creator: 'MIT OpenCourseWare', type: 'mooc', url: 'https://ocw.mit.edu/courses/21l-000j-writing-about-literature-fall-2010/pages/syllabus/', note: 'Session 1 syllabus orientation' },
      { id: 'r00-7', title: 'ENGL 300 Lecture 1: Introduction to Theory of Literature', creator: 'Open Yale Courses (Prof. Paul H. Fry)', type: 'video', url: 'https://oyc.yale.edu/english/engl-300/lecture-1', note: 'Filmed Yale lecture on what literature is and how to read critically' },
      { id: 'r00-8', title: 'Crash Course Literature (45 videos)', creator: 'CrashCourse (YouTube)', type: 'video', url: 'https://www.youtube.com/watch?v=MSYw502dJNY&list=PL8dPuuaLjXtOeEc9ME62zTfqc0h6Pe8vb', note: 'Four seasons, starting with How and Why We Read' },
      { id: 'r00-2', title: 'Free Online English Literature & Creative Writing Courses', creator: 'The Open University (OpenLearn)', type: 'mooc', url: 'https://www.open.edu/openlearn/education-development/university-ready/free-online-english-literature-creative-writing-courses', note: 'Critical reading & creative writing refresher modules' },
      { id: 'r00-3', title: 'How to Read a Book', creator: 'Mortimer J. Adler & Charles Van Doren', type: 'book', url: 'https://search.worldcat.org/search?q=How%20to%20Read%20a%20Book', note: 'Public catalog search' },
      { id: 'r00-4', title: 'How to Take Smart Notes', creator: 'Sönke Ahrens', type: 'book', url: 'https://search.worldcat.org/search?q=How%20to%20Take%20Smart%20Notes', note: 'Public catalog search' },
      { id: 'r00-5', title: '"They Say / I Say": The Moves That Matter in Academic Writing', creator: 'Gerald Graff & Cathy Birkenstein', type: 'book', url: 'https://search.worldcat.org/search?q=%22They%20Say%20/%20I%20Say%22%3A%20The%20Moves%20That%20Matter%20in%20Academic%20Writing', note: 'Public catalog search' },
      { id: 'r00-6', title: 'The Craft of Research (5th ed.)', creator: 'Wayne C. Booth et al.', type: 'book', url: 'https://search.worldcat.org/search?q=The%20Craft%20of%20Research%20%285th%20ed.%29', note: 'Public catalog search' }
    ]
  },
  {
    id: 'II',
    title: 'Narrative Craft, Fiction & Formalism',
    subtitle: 'University Equivalent: Introduction to Fiction & Narratology',
    description: 'Master point of view, free indirect discourse, pacing, character construction, and structural realism from the perspective of both critic and novelist.',
    deliverable: '3,000-word Narratology & Craft Portfolio (2,000w formalist essay + 1,000w original prose scene)',
    resources: [
      { id: 'r01-1', title: '21L.003: Introduction to Fiction', creator: 'MIT OpenCourseWare (Dr. Wyn Kelley)', type: 'mooc', url: 'https://ocw.mit.edu/courses/21l-003-introduction-to-fiction-fall-2003/', note: 'Undergraduate seminar syllabus on narrative structure and comparative fiction' },
      { id: 'r01-2', title: 'The Art of Fiction', creator: 'David Lodge', type: 'book', url: 'https://search.worldcat.org/search?q=The%20Art%20of%20Fiction', note: 'Public catalog search' },
      { id: 'r01-3', title: 'Aspects of the Novel', creator: 'E.M. Forster', type: 'book', url: 'https://search.worldcat.org/search?q=Aspects%20of%20the%20Novel', note: 'Public catalog search' },
      { id: 'r01-4', title: 'Steering the Craft', creator: 'Ursula K. Le Guin', type: 'book', url: 'https://search.worldcat.org/search?q=Steering%20the%20Craft', note: 'Public catalog search' },
      { id: 'r01-5', title: 'How to Read Literature Like a Professor', creator: 'Thomas C. Foster', type: 'book', url: 'https://search.worldcat.org/search?q=How%20to%20Read%20Literature%20Like%20a%20Professor', note: 'Public catalog search' },
      { id: 'r01-6', title: 'How Fiction Works', creator: 'James Wood', type: 'book', url: 'https://search.worldcat.org/search?q=How%20Fiction%20Works', note: 'Public catalog search' },
      { id: 'r01-7', title: 'Mimesis: The Representation of Reality in Western Literature', creator: 'Erich Auerbach', type: 'book', url: 'https://www.nypl.org/', note: 'Acquire / NYPL (Princeton 50th anniversary ed.)' }
    ]
  },
  {
    id: 'III',
    title: 'Ancient Epic & Greek Tragedy',
    subtitle: 'University Equivalent: Classical Antiquity, Homer & Tragedy',
    description: 'Trace foundational epic poetry and Attic tragedy—from Gilgamesh and Homer to Sophocles, Euripides, and Northrop Frye\'s myth criticism.',
    deliverable: '3,000-word Typological & Tragic Structure Study',
    resources: [
      { id: 'r02-1', title: 'Ancient Masterpieces of World Literature', creator: 'HarvardX (Prof. Martin Puchner)', type: 'mooc', url: 'https://pll.harvard.edu/course/ancient-masterpieces-world-literature', note: 'Free audit: Gilgamesh, Homer, and world epics' },
      { id: 'r02-7', title: '21L.422: Tragedy (Sophocles, Euripides, Nietzsche, Ibsen)', creator: 'MIT OpenCourseWare', type: 'mooc', url: 'https://ocw.mit.edu/courses/21l-422-tragedy-fall-2002/pages/readings/', note: 'Full reading sequence: Antigone, Oedipus Rex, Hippolytus, Birth of Tragedy' },
      { id: 'r02-2', title: 'Literature and History Podcast (Ancient Sequence)', creator: 'Doug Metzger', type: 'podcast', url: 'https://literatureandhistory.com/', note: 'Chronological scholarly audio history with full transcripts' },
      { id: 'r02-4', title: 'The Iliad (trans. Richmond Lattimore)', creator: 'Homer', type: 'book', url: 'https://search.worldcat.org/search?q=The%20Iliad%20%28trans.%20Richmond%20Lattimore%29', note: 'Public catalog search' },
      { id: 'r02-5', title: 'A Companion to the Iliad', creator: 'Malcolm M. Willcock', type: 'book', url: 'https://search.worldcat.org/search?q=A%20Companion%20to%20the%20Iliad', note: 'Public catalog search' },
      { id: 'r02-6', title: 'Anatomy of Criticism & The Great Code', creator: 'Northrop Frye', type: 'book', url: 'https://www.nypl.org/', note: 'Acquire / NYPL (Princeton / Harcourt)' }
    ]
  },
  {
    id: 'IV',
    title: 'Medieval Romance & Dante',
    subtitle: 'University Equivalent: Medieval Literature & The Divine Comedy',
    description: 'Explore Arthurian Grail romances and Dante\'s theological-poetic synthesis of medieval ethics, exile, and visionary cosmos.',
    deliverable: '2,500-word Dante or Romance Essay',
    resources: [
      { id: 'r03-1', title: 'ITAL 310: Dante in Translation', creator: 'Open Yale Courses (Prof. Giuseppe Mazzotta)', type: 'video', url: 'https://oyc.yale.edu/italian-language-and-literature/ital-310', note: 'Full 24-lecture Yale course on the Divine Comedy & Vita Nuova' },
      { id: 'r03-5', title: 'Perceval, the Story of the Grail', creator: 'Chrétien de Troyes', type: 'book', url: 'https://www.nypl.org/', note: 'Acquire (trans. Burton Raffel or William W. Kibler)' },
      { id: 'r03-6', title: 'Parzival', creator: 'Wolfram von Eschenbach', type: 'book', url: 'https://www.nypl.org/', note: 'Acquire (trans. Cyril Edwards, Oxford World\'s Classics)' },
      { id: 'r03-7', title: 'Paradiso (The Divine Comedy)', creator: 'Dante Alighieri', type: 'book', url: 'https://www.nypl.org/', note: 'Acquire (trans. Robert & Jean Hollander or Allen Mandelbaum)' }
    ]
  },
  {
    id: 'V',
    title: 'Shakespeare & Early Modern Drama',
    subtitle: 'University Equivalent: Shakespeare & English Renaissance Theatre',
    description: 'Study Shakespearean dramaturgy, metatheatricality, historical contexts of the afterlife, and performance across tragedy, comedy, and romance.',
    deliverable: '2,500-word Comparative Close Reading of Hamlet and Othello',
    resources: [
      { id: 'r04s-1', title: 'Approaching Shakespeare (32 Lectures)', creator: 'University of Oxford (Prof. Emma Smith)', type: 'podcast', url: 'https://podcasts.ox.ac.uk/series/approaching-shakespeare', note: 'Free Oxford audio lecture series covering 32 plays' },
      { id: 'r04s-6', title: 'Shakespeare?s Life and Work', creator: 'HarvardX', type: 'mooc', url: 'https://www.edx.org/learn/shakespeare/harvard-university-shakespeare-s-life-and-work', note: 'HarvardX Shakespeare XSeries' },
      { id: 'r04s-7', title: 'Shakespeare?s The Merchant of Venice: Shylock', creator: 'HarvardX', type: 'mooc', url: 'https://www.edx.org/learn/shakespeare/harvard-university-shakespeare-s-the-merchant-of-venice-shylock', note: 'HarvardX Shakespeare XSeries' },
      { id: 'r04s-2', title: "Shakespeare's Hamlet: The Ghost", creator: 'HarvardX (Prof. Stephen Greenblatt)', type: 'mooc', url: 'https://pll.harvard.edu/course/shakespeares-hamlet-ghost', note: 'Free audit: Renaissance conceptions of the afterlife, mourning, and theatre' },
      { id: 'r04s-3', title: "Shakespeare's Othello: The Moor", creator: 'HarvardX (Prof. Stephen Greenblatt)', type: 'mooc', url: 'https://pll.harvard.edu/course/shakespeares-othello-moor', note: 'Free audit: storytelling, power, and performance in Venice & London' },
      { id: 'r04s-5', title: '21L.703: English Renaissance Drama', creator: 'MIT OpenCourseWare', type: 'mooc', url: 'https://ocw.mit.edu/courses/21l-703-english-renaissance-drama-theatre-and-society-in-the-age-of-shakespeare-fall-2003/', note: 'Seminar calendar and readings' },
      { id: 'r04s-4', title: '21L.009: Shakespeare', creator: 'MIT OpenCourseWare', type: 'mooc', url: 'https://ocw.mit.edu/courses/21l-009-shakespeare-spring-2004/', note: 'Essay prompts, exam questions, and Renaissance theater context' }
    ]
  },
  {
    id: 'VI',
    title: 'Early Modern Epic & the Birth of the Novel',
    subtitle: 'University Equivalent: Cervantes & John Milton',
    description: 'Examine the twin pillars of seventeenth-century literature: Cervantes\'s meta-fictional invention of the modern novel and Milton\'s revolutionary theological epic.',
    deliverable: '3,000-word Essay on Narrative Self-Invention or Miltonic Poetics',
    resources: [
      { id: 'r05e-1', title: 'SPAN 300: Cervantes’ Don Quixote', creator: 'Open Yale Courses (Prof. Roberto González Echevarría)', type: 'video', url: 'https://oyc.yale.edu/spanish-and-portuguese/span-300', note: 'Full Yale video/transcript course on realism, irony, and the first modern novel' },
      { id: 'r05e-2', title: 'ENGL 220: Milton', creator: 'Open Yale Courses (Prof. John Rogers)', type: 'video', url: 'https://oyc.yale.edu/english/engl-220', note: 'Full Yale video course on Paradise Lost, Samson Agonistes, and early poems' },
      { id: 'r05e-3', title: 'Paradise Lost', creator: 'John Milton', type: 'book', url: 'https://www.nypl.org/', note: 'Acquire (ed. Barbara K. Lewalski or Alastair Fowler)' }
    ]
  },
  {
    id: 'VII',
    title: 'Romanticism, Gothic & the 19th-Century Novel',
    subtitle: 'University Equivalent: 19th-Century British & Continental Fiction',
    description: 'Analyze social realism, Gothic monstrosity, free indirect style, and Romantic prophecy from Austen, Shelley, and Brontë to Flaubert and William Blake.',
    deliverable: '3,500-word Essay on Gothic or Realist Narration',
    resources: [
      { id: 'r04-1', title: '21L.471: Major English Novels', creator: 'MIT OpenCourseWare', type: 'mooc', url: 'https://ocw.mit.edu/courses/21l-471-major-english-novels-spring-2009/', note: 'Syllabus & readings on the arc of the English novel' },
      { id: 'r04-3', title: 'Pride and Prejudice', creator: 'Jane Austen', type: 'book', url: 'https://search.worldcat.org/search?q=Pride%20and%20Prejudice', note: 'Public catalog search' },
      { id: 'r04-4', title: 'Madame Bovary (trans. Lydia Davis)', creator: 'Gustave Flaubert', type: 'book', url: 'https://search.worldcat.org/search?q=Madame%20Bovary%20%28trans.%20Lydia%20Davis%29', note: 'Public catalog search' },
      { id: 'r04-5', title: 'Jane Eyre', creator: 'Charlotte Brontë', type: 'book', url: 'https://search.worldcat.org/search?q=Jane%20Eyre', note: 'Public catalog search' },
      { id: 'r04-6', title: 'Frankenstein (1831 Delphi Classics)', creator: 'Mary Shelley', type: 'book', url: 'https://search.worldcat.org/search?q=Frankenstein%20%281831%20Delphi%20Classics%29', note: 'Public catalog search' },
      { id: 'r04-7', title: 'The Complete Poetry and Prose of William Blake', creator: 'David V. Erdman (ed.)', type: 'book', url: 'https://www.nypl.org/', note: 'Acquire (University of California Press rev. ed.)' }
    ]
  },
  {
    id: 'VIII',
    title: 'Literary Theory & Cultural Criticism',
    subtitle: 'University Equivalent: 20th-Century Literary Theory & Hermeneutics',
    description: 'Survey formalism, structuralism, deconstruction, feminist criticism, and postmodern hyperreality—connecting directly to Philosophy Publics.',
    deliverable: '3,500-word Essay Comparing Two Critical Methods',
    resources: [
      { id: 'r05-1', title: 'ENGL 300: Introduction to Theory of Literature', creator: 'Open Yale Courses (Prof. Paul H. Fry)', type: 'video', url: 'https://oyc.yale.edu/english/engl-300', note: '26 full Yale lectures: New Criticism, Semiotics, Deconstruction, Feminism' },
      { id: 'r05-2', title: '21L.451: Introduction to Literary Theory', creator: 'MIT OpenCourseWare', type: 'mooc', url: 'https://ocw.mit.edu/courses/21l-451-introduction-to-literary-theory-fall-2014/', note: 'MIT undergraduate theory syllabus & readings' },
      { id: 'r05-3', title: 'Beginning Theory', creator: 'Peter Barry', type: 'book', url: 'https://search.worldcat.org/search?q=Beginning%20Theory', note: 'Public catalog search' },
      { id: 'r05-4', title: "A Room of One's Own", creator: 'Virginia Woolf', type: 'book', url: 'https://search.worldcat.org/search?q=A%20Room%20of%20One%27s%20Own', note: 'Public catalog search' },
      { id: 'r05-5', title: 'Simulacra and Simulation', creator: 'Jean Baudrillard', type: 'book', url: 'https://search.worldcat.org/search?q=Simulacra%20and%20Simulation', note: 'Public catalog search' },
      { id: 'r05-6', title: 'The Madwoman in the Attic', creator: 'Sandra M. Gilbert & Susan Gubar', type: 'book', url: 'https://www.nypl.org/', note: 'Acquire / NYPL (Yale University Press, 2nd ed.)' }
    ]
  },
  {
    id: 'IX',
    title: 'Modernism, Polyphony & Empire',
    subtitle: 'University Equivalent: Comparative Modernist Fiction & Postcolonial Studies',
    description: 'Analyze stream of consciousness, polyphonic dialogue, alienation, and anti-colonial counter-narratives across Russian, European, American, and African novels.',
    deliverable: '4,500-word Comparison on Narrative Knowledge or Empire',
    resources: [
      { id: 'r06-1', title: 'AMST 246: Hemingway, Fitzgerald, Faulkner', creator: 'Open Yale Courses (Prof. Wai Chee Dimock)', type: 'video', url: 'https://oyc.yale.edu/american-studies/amst-246', note: 'Includes full Yale lectures on Faulkner and The Sound and the Fury' },
      { id: 'r06-2', title: 'The Modern and the Postmodern (Part 1)', creator: 'Coursera / Wesleyan (Prof. Michael Roth)', type: 'mooc', url: 'https://www.coursera.org/learn/modern-postmodern-1', note: 'Free audit: Modernism, Flaubert, Baudelaire, Nietzsche, and cultural crisis' },
      { id: 'r06-10', title: 'The Modern and the Postmodern (Part 2)', creator: 'Wesleyan University', type: 'mooc', url: 'https://www.coursera.org/learn/modern-postmodern-2', note: 'Continuation of Part 1' },
      { id: 'r06-3', title: 'Crime and Punishment', creator: 'Fyodor Dostoevsky', type: 'book', url: 'https://search.worldcat.org/search?q=Crime%20and%20Punishment', note: 'Public catalog search' },
      { id: 'r06-4', title: 'Heart of Darkness', creator: 'Joseph Conrad', type: 'book', url: 'https://search.worldcat.org/search?q=Heart%20of%20Darkness', note: 'Public catalog search' },
      { id: 'r06-5', title: 'Things Fall Apart', creator: 'Chinua Achebe', type: 'book', url: 'https://search.worldcat.org/search?q=Things%20Fall%20Apart', note: 'Public catalog search' },
      { id: 'r06-6', title: 'The Metamorphosis', creator: 'Franz Kafka', type: 'book', url: 'https://search.worldcat.org/search?q=The%20Metamorphosis', note: 'Public catalog search' },
      { id: 'r06-7', title: 'Mrs. Dalloway', creator: 'Virginia Woolf', type: 'book', url: 'https://search.worldcat.org/search?q=Mrs.%20Dalloway', note: 'Public catalog search' },
      { id: 'r06-8', title: 'The Sound and the Fury', creator: 'William Faulkner', type: 'book', url: 'https://search.worldcat.org/search?q=The%20Sound%20and%20the%20Fury', note: 'Public catalog search' },
      { id: 'r06-9', title: "Problems of Dostoevsky's Poetics & Culture and Imperialism", creator: 'Mikhail Bakhtin & Edward Said', type: 'book', url: 'https://www.nypl.org/', note: 'Acquire / NYPL' }
    ]
  },
  {
    id: 'X',
    title: 'Modern & Contemporary Poetry',
    subtitle: 'University Equivalent: 20th-Century Poetics & Close Reading',
    description: 'Develop ear and scansion through Yeats, Eliot, Pound, Stevens, Bishop, Heaney, Walcott, and contemporary experimental poetics.',
    deliverable: '2,000-word Poetic Scansion & Prosody Close-Reading Portfolio',
    resources: [
      { id: 'r07-1', title: 'ENGL 310: Modern Poetry', creator: 'Open Yale Courses (Prof. Langdon Hammer)', type: 'video', url: 'https://oyc.yale.edu/english/engl-310', note: 'Full Yale lecture series on Yeats, Eliot, Frost, Stevens, Moore, Bishop' },
      { id: 'r07-2', title: 'Modern & Contemporary American Poetry ("ModPo")', creator: 'Coursera / UPenn (Prof. Al Filreis)', type: 'mooc', url: 'https://www.coursera.org/learn/modpo', note: '100% free interactive close-reading course on modernist & postmodern poetry' },
      { id: 'r07-3', title: '21L.315: Prizewinners (Heaney & Walcott)', creator: 'MIT OpenCourseWare', type: 'mooc', url: 'https://ocw.mit.edu/courses/21l-315-prizewinners-spring-2007/pages/syllabus/', note: 'Seamus Heaney (Beowulf) & Derek Walcott (Omeros)' }
    ]
  },
  {
    id: 'XI',
    title: 'Post-1945, Latin American Boom & Speculative Fiction',
    subtitle: 'University Equivalent: Postwar American, Latin American & Speculative Novels',
    description: 'Explore archival fiction, Borgesian labyrinths, magical realism, post-1945 American fiction, and Philip K. Dick\'s Gnostic science fiction.',
    deliverable: '3,500-word Essay on How Fiction Asks Us to Judge Truth',
    resources: [
      { id: 'r08-1', title: 'Modern Masterpieces of World Literature', creator: 'HarvardX (Prof. Martin Puchner)', type: 'mooc', url: 'https://pll.harvard.edu/course/modern-masterpieces-world-literature', note: 'Free audit: Enlightenment to global contemporary literature' },
      { id: 'r08-2', title: 'ENGL 291: The American Novel Since 1945', creator: 'Open Yale Courses (Prof. Amy Hungerford)', type: 'video', url: 'https://oyc.yale.edu/english/engl-291', note: '26 full Yale lectures on O\'Connor, Nabokov, Pynchon, Morrison, McCarthy' },
      { id: 'r08-3', title: 'One Hundred Years of Solitude', creator: 'Gabriel García Márquez', type: 'book', url: 'https://search.worldcat.org/search?q=One%20Hundred%20Years%20of%20Solitude', note: 'Public catalog search' },
      { id: 'r08-4', title: 'Ficciones', creator: 'Jorge Luis Borges', type: 'book', url: 'https://search.worldcat.org/search?q=Ficciones', note: 'Public catalog search' },
      { id: 'r08-5', title: 'VALIS', creator: 'Philip K. Dick', type: 'book', url: 'https://search.worldcat.org/search?q=VALIS', note: 'Public catalog search' },
      { id: 'r08-7', title: 'The Divine Invasion', creator: 'Philip K. Dick', type: 'book', url: 'https://www.loa.org/books/305-valis-amp-later-novels/', note: 'VALIS trilogy, book 2' },
      { id: 'r08-8', title: 'The Transmigration of Timothy Archer', creator: 'Philip K. Dick', type: 'book', url: 'https://www.loa.org/books/305-valis-amp-later-novels/', note: 'VALIS trilogy, book 3' },
      { id: 'r08-6', title: 'Myth and Archive, Borges and the Kabbalah & High Weirdness', creator: 'Echevarría, Alazraki & Erik Davis', type: 'book', url: 'https://www.nypl.org/', note: 'Acquire / NYPL' }
    ]
  },
  {
    id: 'XII',
    title: 'World Literature & Literary Ethics',
    subtitle: 'University Equivalent: Comparative Literature & Fiction Workshop',
    description: 'Broaden your global range with Harvard\'s full World Literature survey, ethical criticism, and applied fiction drafting in NEO.',
    deliverable: 'Comparative reading and analysis project in world literature and literary ethics',
    resources: [
      { id: 'r09-1', title: 'Masterpieces of World Literature (Full Course)', creator: 'HarvardX (Prof. Martin Puchner)', type: 'mooc', url: 'https://pll.harvard.edu/course/masterpieces-of-world-literature', note: 'Gilgamesh, Odyssey, 1001 Nights, Candide, Pamuk' },
      { id: 'r09-2', title: '21L.450: Literature and Ethical Values', creator: 'MIT OpenCourseWare', type: 'mooc', url: 'https://ocw.mit.edu/courses/21l-450-literature-and-ethical-values-fall-2002/', note: 'Ethics and narrative judgment across periods' }
    ]
  },
  {
    id: 'XIII',
    title: 'Senior Capstone: Comparative Humanities Manuscript',
    subtitle: 'University Equivalent: Senior Honors Thesis / Journal Submission',
    description: 'Synthesize primary literary texts, critical theory, and visionary/Gnostic motifs into a publishable academic manuscript.',
    deliverable: '5,000-word Comparative Humanities Manuscript, with proposal, annotated bibliography and revision memo',
    resources: [
      { id: 'r10-1', title: 'Fearful Symmetry, The Holy Grail & The Alternative Trinity', creator: 'Northrop Frye, Richard Barber & A.D. Nuttall', type: 'book', url: 'https://www.nypl.org/', note: 'Capstone secondary apparatus for Blake, Grail, and Milton' }
    ]
  }
] },
  { key: 'gnosticism', name: 'Gnosticism', storageKey: 'open_gnosticism_degree_v1', href: './gnosticism-degree.html', modules: [
  {
    id: 'I',
    title: 'Foundations & Historical Method',
    subtitle: 'Reading Ancient Sources and Comparing Historical Claims',
    description: 'Read short ancient passages, then practice source criticism and SBL citation.',
    deliverable: 'Write a 600-word source comparison with two passage references and one limit on the evidence',
    resources: [
      { id: 'g00-2', title: 'Student Supplement for The SBL Handbook of Style', creator: 'Society of Biblical Literature', type: 'archive', url: 'https://www.sbl-site.org/sbl-press/browse-books/sbl-handbook-of-style/', note: 'Free PDF citation standard for all papers' },
      { id: 'g00-3', title: 'How to Take Smart Notes', creator: 'Sönke Ahrens', type: 'book', url: 'https://search.worldcat.org/search?q=How%20to%20Take%20Smart%20Notes', note: 'Public catalog search' },
      { id: 'g00-5', title: '"They Say / I Say" & The Craft of Research', creator: 'Graff/Birkenstein & Booth et al.', type: 'book', url: 'https://search.worldcat.org/search?q=%22They%20Say%20/%20I%20Say%22%20%26%20The%20Craft%20of%20Research', note: 'Public catalog search' },
      { id: 'g00-6', title: 'Gnosticism: New Light on the Ancient Tradition of Inner Knowing', creator: 'Stephan A. Hoeller', type: 'book', url: 'https://search.worldcat.org/search?q=Gnosticism%3A%20New%20Light%20on%20the%20Ancient%20Tradition%20of%20Inner%20Knowing', note: 'Public catalog search' },
      { id: 'g00-7', title: 'Gnostic Religion in Antiquity', creator: 'Roelof van den Broek', type: 'book', url: 'https://search.worldcat.org/search?q=Gnostic%20Religion%20in%20Antiquity', note: 'Public catalog search' }
    ]
  },
  {
    id: 'II',
    title: 'Hebrew Bible & Ancient Near Eastern Matrix',
    subtitle: 'Creation, Wisdom, Prophecy & Theodicy',
    description: 'Read Genesis 1–11, Exodus, Wisdom literature (Proverbs, Job), Isaiah, Ezekiel, and Daniel in their Ancient Near Eastern historical setting.',
    deliverable: 'Two 1,000-word passage dossiers on creation and suffering or restoration',
    resources: [
      { id: 'g01-1', title: 'RLST 145: Introduction to the Old Testament (Hebrew Bible)', creator: 'Open Yale Courses (Prof. Christine Hayes)', type: 'video', url: 'https://oyc.yale.edu/religious-studies/rlst-145', note: '24 full Yale lectures on Genesis, Wisdom, Prophecy, and Apocalypticism' },
      { id: 'g01-2', title: 'The SBL Study Bible (NRSVue)', creator: 'Society of Biblical Literature', type: 'book', url: 'https://search.worldcat.org/search?q=The%20SBL%20Study%20Bible%20%28NRSVue%29', note: 'Public catalog search' }
    ]
  },
  {
    id: 'III',
    title: 'Second Temple Apocalypticism & Dead Sea Scrolls',
    subtitle: 'Enochic Judaism & Early Mystical Ascent',
    description: 'Bridge the Hebrew Bible and Nag Hammadi through 1 Enoch, Philo of Alexandria, and the Dead Sea Scrolls.',
    deliverable: '1,000-word dossier on ancient revelation',
    resources: [
      { id: 'g01-3', title: '1 Enoch: The Hermeneia Translation', creator: 'George W.E. Nickelsburg & James C. VanderKam', type: 'book', url: 'https://search.worldcat.org/search?q=1%20Enoch%3A%20The%20Hermeneia%20Translation', note: 'Public catalog search' },
      { id: 'g02a-1', title: 'The Dead Sea Scrolls & Nag Hammadi Library (with Prof. Dylan Burns)', creator: 'ESOTERICA (YouTube)', type: 'video', url: 'https://www.youtube.com/watch?v=DA1ShMHbjzU', note: 'Scholarly comparison of Qumran apocalypticism and Nag Hammadi' },
      { id: 'g02a-2', title: 'SHWEP Episode 57: The Esoteric Philo', creator: 'SHWEP Podcast', type: 'podcast', url: 'https://shwep.net/podcast/the-esoteric-philo/', note: 'Philo of Alexandria, Middle Platonism, and Logos theology' }
    ]
  },
  {
    id: 'IV',
    title: 'The Johannine & Pauline Core',
    subtitle: 'Early Christian Diversity & Community Context',
    description: 'Examine early Christian diversity, Pauline anthropology, and the Johannine community as the historical matrix for later Gnostic exegesis.',
    deliverable: '1,000w Johannine Exegesis Dossier + 1,000w Pauline Anthropology Dossier',
    resources: [
      { id: 'g02-1', title: 'RLST 152: Introduction to the New Testament History and Literature', creator: 'Open Yale Courses (Prof. Dale B. Martin)', type: 'video', url: 'https://oyc.yale.edu/religious-studies/rlst-152', note: '26 full Yale lectures: Paul, Synoptics, Johannine Christianity, Revelation' },
      { id: 'g02-2', title: 'Religions of the Ancient Mediterranean Podcast', creator: 'Prof. Philip A. Harland (York University)', type: 'podcast', url: 'https://www.philipharland.com/Blog/religions-of-the-ancient-mediterannean-podcast-collection-page/', note: 'Series on Paul, Greco-Roman associations, and early Christianities' },
      { id: 'g02-3', title: 'The Community of the Beloved Disciple', creator: 'Raymond E. Brown', type: 'book', url: 'https://www.nypl.org/', note: 'Acquire / NYPL (Paulist Press)' }
    ]
  },
  {
    id: 'V',
    title: 'Nag Hammadi & Classical Gnosticism',
    subtitle: 'Sethian, Valentinian & Thomasine Tractates',
    description: 'Engage primary Nag Hammadi codices alongside specialist scholarship on Sethian and Valentinian systems.',
    deliverable: '4,000-word comparison of two ancient texts',
    resources: [
      { id: 'g03-1', title: 'ESOTERICA: Gnosticism & Nag Hammadi Series', creator: 'Dr. Justin Sledge (YouTube)', type: 'video', url: 'https://www.youtube.com/@TheEsotericaChannel/videos', note: 'Scholarly lectures on Sethianism, Valentinianism, Gospel of Judas, and Hermetica' },
      { id: 'g04n-1', title: 'SHWEP Episode 118: Dylan Burns on Sethian Gnosticism', creator: 'SHWEP Podcast', type: 'podcast', url: 'https://shwep.net/podcast/dylan-burns-on-sethian-gnosticism/', note: 'Deep dive into Sethian Platonizing treatises and ritual' },
      { id: 'g03-2', title: 'The Nag Hammadi Scriptures (Revised ed.)', creator: 'Marvin Meyer (ed.)', type: 'book', url: 'https://search.worldcat.org/search?q=The%20Nag%20Hammadi%20Scriptures%20%28Revised%20ed.%29', note: 'Public catalog search' },
      { id: 'g03-3', title: 'The Nag Hammadi Library (EPUB)', creator: 'James M. Robinson (ed.)', type: 'book', url: 'https://search.worldcat.org/search?q=The%20Nag%20Hammadi%20Library%20%28EPUB%29', note: 'Public catalog search' },
      { id: 'g03-4', title: 'The Gnostic Scriptures', creator: 'Bentley Layton & David Brakke', type: 'book', url: 'https://search.worldcat.org/search?q=The%20Gnostic%20Scriptures', note: 'Public catalog search' },
      { id: 'g03-5', title: 'The Gnosis Archive (Nag Hammadi Library)', creator: 'Gnosis.org', type: 'archive', url: 'http://www.gnosis.org/naghamm/nhl.html', note: 'Free online cross-reference archive' }
    ]
  },
  {
    id: 'VI',
    title: 'Heresiology & Patristic Polemics',
    subtitle: 'Irenaeus & Hippolytus',
    description: 'Read Irenaeus and Hippolytus critically to separate heresiological rhetoric from underlying Gnostic myth and ritual.',
    deliverable: 'One-page polemic evidence memo for the shared essay in Part VII',
    resources: [
      { id: 'g04-1', title: 'SHWEP: Secret History of Western Esotericism Podcast', creator: 'Earl Fontainelle', type: 'podcast', url: 'https://shwep.net/podcast/', note: 'Selected episodes on Gnosticism and second-century Christian debates' },
      { id: 'g04-2', title: 'Refutation of All Heresies', creator: 'Hippolytus of Rome (trans. M. David Litwa)', type: 'book', url: 'https://search.worldcat.org/search?q=Refutation%20of%20All%20Heresies', note: 'Public catalog search' },
      { id: 'g04-3', title: 'Against Heresies (Books I–II)', creator: 'Irenaeus of Lyons (trans. Dominic J. Unger)', type: 'book', url: 'https://www.nypl.org/', note: 'Acquire / NYPL (ACW 55/64)' }
    ]
  },
  {
    id: 'VII',
    title: 'Plotinus, Hermeticism & Late Antique Ascent',
    subtitle: 'Neoplatonism, Theurgy & Pistis Sophia',
    description: 'Examine Plotinus\'s philosophical critique of the Gnostics alongside Pistis Sophia, the Corpus Hermeticum, and the Odes of Solomon.',
    deliverable: '3,500-word shared essay on polemic and ascent, using the Part VI evidence memo',
    resources: [
      { id: 'g06p-1', title: 'SHWEP: Jean-Marc Narbonne on Plotinus in Dialogue with the Gnostics', creator: 'SHWEP Podcast', type: 'podcast', url: 'https://shwep.net/podcast/jean-marc-narbonne-on-plotinus-in-dialogue-with-the-gnostics/', note: 'Detailed analysis of Enneads II.9 (Against the Gnostics) and Sethian ascent' },
      { id: 'g06p-2', title: 'SHWEP Episode 111: Introducing Plotinus', creator: 'SHWEP Podcast', type: 'podcast', url: 'https://shwep.net/podcast/the-philosopher-of-our-time-introducing-plotinus/', note: 'Neoplatonic metaphysics of the One, Intellect, and Soul' },
      { id: 'g05-1', title: 'Pistis Sophia', creator: 'Schmidt/MacDermot & Mead', type: 'book', url: 'https://search.worldcat.org/search?q=Pistis%20Sophia', note: 'Public catalog search' },
      { id: 'g05-2', title: 'Hermetica: Greek Corpus Hermeticum & Latin Asclepius', creator: 'Brian P. Copenhaver', type: 'book', url: 'https://www.nypl.org/', note: 'Acquire / NYPL (Cambridge University Press)' },
      { id: 'g05-3', title: 'The Odes of Solomon, The Egyptian Hermes & Hermetic Spirituality', creator: 'Charlesworth/Lattke, Fowden & Hanegraaff', type: 'book', url: 'https://www.nypl.org/', note: 'Acquire / NYPL' }
    ]
  },
  {
    id: 'VIII',
    title: 'Modern Gnostic Historiography & Reception',
    subtitle: 'Category Critique & Visionary Exegesis',
    description: 'Master the modern academic debate over "Gnosticism" (Jonas, Pagels, Williams, King, Brakke) alongside Philip K. Dick\'s Exegesis.',
    deliverable: 'Historiography review feeding directly into Part IX Capstone Manuscript',
    resources: [
      { id: 'g06-1', title: 'The Gnostic Religion, Gnosis & The Gnostic Gospels', creator: 'Hans Jonas, Kurt Rudolph & Elaine Pagels', type: 'book', url: 'https://www.nypl.org/', note: 'Acquire / NYPL (Classic historiography)' },
      { id: 'g00-1', title: 'Johannite School (3 Core Courses)', creator: 'Apostolic Johannite Church', type: 'mooc', url: 'https://www.johannite.org/learn/', note: 'Modern reception and practitioner study' },
      { id: 'g06-2', title: 'Rethinking "Gnosticism", What Is Gnosticism? & The Gnostics', creator: 'Michael A. Williams, Karen L. King & David Brakke', type: 'book', url: 'https://www.nypl.org/', note: 'Acquire / NYPL (Deconstruction & reconstruction of the category)' },
      { id: 'g08-1', title: 'The Exegesis of Philip K. Dick', creator: 'Philip K. Dick', type: 'book', url: 'https://search.worldcat.org/search?q=The%20Exegesis%20of%20Philip%20K.%20Dick', note: 'Public catalog search' }
    ]
  },
  {
    id: 'IX',
    title: 'Capstone: Comparative Research Article',
    subtitle: 'Original Primary-Source Scholarship',
    description: 'Produce a publication-grade religious studies article integrating primary texts in translation with modern historiography.',
    deliverable: '5,000-word research article with a proposal, source dossier, annotated bibliography and revision memo',
    resources: [
      { id: 'g10-1', title: 'SBL style and ORCID guidance', creator: 'Society of Biblical Literature and ORCID', type: 'archive', url: 'https://www.sbl-site.org/sbl-press/browse-books/sbl-handbook-of-style/', note: 'Final manuscript formatting and journal submission prep' }
    ]
  }
] },
  { key: 'philosophy', name: 'Philosophy', storageKey: 'open_philosophy_degree_v1', href: './philosophy-degree.html', modules: [
  {
    id: 'I',
    title: "Arguments & Formal Logic",
    subtitle: "Premises, Validity, Symbolization & Proof",
    description: "Learn to reconstruct an argument, test it with a counterexample or truth table, and explain your reasoning in prose.",
    deliverable: "600-word argument analysis with a response to an objection",
    resources: [
      { id: 'p00-1', title: 'Philosophy — Start Here', creator: 'Philosophy Publics', type: 'portal', url: 'https://study.philosophypublics.com/', note: 'Official 11-section syllabus & 112-resource portal' },
      { id: "p00-b1", title: "What Does It All Mean?", creator: "Thomas Nagel", type: "book", url: "https://gretchen.law.nyu.edu/fac-books-edited-works/526/", note: "Selected reading assignments in My Path" },
      { id: 'p00-4', title: '24.00: Problems of Philosophy', creator: 'MIT OpenCourseWare', type: 'mooc', url: 'https://ocw.mit.edu/courses/24-00-problems-of-philosophy-fall-2019/', note: 'Lecture notes & handouts on epistemology, ethics, metaphysics, and logic' },
      { id: 'p00-2', title: 'Philosophize This! (Foundations Episodes 1–20)', creator: 'Stephen West', type: 'podcast', url: 'https://podcasts.apple.com/us/podcast/philosophize-this/id659155419', note: 'Accessible chronological tour from Presocratics to Poststructuralism' },
      { id: 'p00-3', title: 'History of Philosophy Without Any Gaps: Orientation', creator: 'Prof. Peter Adamson (LMU / KCL)', type: 'podcast', url: 'https://historyofphilosophy.net/', note: 'Comprehensive university-level audio history of philosophy' }
    ]
  },
  {
    id: 'II',
    title: "Ancient Philosophy",
    subtitle: "Socrates, Aristotle, Mengzi, Nāgasena & Epictetus",
    description: "Practice reading dialogues and arguments about character, agency, and the self across distinct ancient traditions.",
    deliverable: "1,500-word comparative essay on virtue or the self",
    resources: [
      { id: "p01-b1", title: "Apology, Crito, and Phaedo", creator: "Plato", type: "book", url: "https://www.gutenberg.org/ebooks/13726", note: "Selected reading assignments in My Path" },
      { id: "p01-b2", title: "Nicomachean Ethics", creator: "Aristotle", type: "book", url: "https://www.gutenberg.org/ebooks/8438", note: "Selected reading assignments in My Path" },
      { id: 'p01-3', title: '24.01: Classics of Western Philosophy', creator: 'MIT OpenCourseWare', type: 'mooc', url: 'https://ocw.mit.edu/courses/24-01-classics-of-western-philosophy-spring-2016/pages/syllabus/', note: 'Plato, Aristotle, Descartes, Cavendish, Hume, and Kant' },
      { id: 'p01-4', title: 'SHWEP Episode 111: Introducing Plotinus', creator: 'SHWEP Podcast', type: 'podcast', url: 'https://shwep.net/podcast/the-philosopher-of-our-time-introducing-plotinus/', note: 'Bridge from Plato to Late Antique Neoplatonism and Gnosticism' },
      { id: 'p01-1', title: 'History of Philosophy Without Any Gaps: Classical & Hellenistic', creator: 'Prof. Peter Adamson', type: 'podcast', url: 'https://historyofphilosophy.net/', note: 'Episodes covering Presocratics, Plato, Aristotle, and Stoicism' },
      { id: 'p01-2', title: 'Philosophy Publics: Section 01 Ancient Philosophy', creator: 'Philosophy Publics', type: 'portal', url: 'https://study.philosophypublics.com/', note: '4 curated supplementary university seminar resources' }
    ]
  },
  {
    id: 'III',
    title: "Late Antique & Medieval Philosophy",
    subtitle: "Plotinus, Augustine, Aquinas, Averroes & Maimonides",
    description: "Trace late antique ideas into medieval debates about reason, scripture, demonstration, and divine attributes.",
    deliverable: "1,500-word comparative essay evaluating arguments from two authors",
    resources: [
      { id: "p02-b1", title: "Enneads", creator: "Plotinus", type: "book", url: "https://classics.mit.edu/Plotinus/enneads.html", note: "Selected reading assignments in My Path" },
      { id: "p02-b2", title: "Confessions", creator: "Augustine of Hippo", type: "book", url: "https://www.gutenberg.org/ebooks/3296", note: "Selected reading assignments in My Path" },
      { id: 'p02-1', title: 'SHWEP: Neoplatonism & Medieval Esotericism', creator: 'Earl Fontainelle', type: 'podcast', url: 'https://shwep.net/podcast/', note: 'Plotinus, Proclus, Pseudo-Dionysius, and medieval philosophical mysticism' },
      { id: 'p02-2', title: 'Philosophy Publics: Section 02 Medieval Philosophy', creator: 'Philosophy Publics', type: 'portal', url: 'https://study.philosophypublics.com/', note: '4 curated supplementary resources on Christian, Islamic & Jewish thought' }
    ]
  },
  {
    id: 'IV',
    title: "Modern Philosophy, Knowledge & Ethics",
    subtitle: "Descartes, Hume, Gettier, Kant & Mill",
    description: "Examine certainty, induction, evidence, and epistemic luck. Apply competing approaches to the same moral decision.",
    deliverable: "2,500-word essay on evidence or moral reasoning",
    resources: [
      { id: "p03-b1", title: "Meditations on First Philosophy", creator: "René Descartes", type: "book", url: "https://www.earlymoderntexts.com/authors/descartes", note: "Selected reading assignments in My Path" },
      { id: "p03-b2", title: "Groundwork of the Metaphysics of Morals", creator: "Immanuel Kant", type: "book", url: "https://www.gutenberg.org/ebooks/5682", note: "Selected reading assignments in My Path" },
      { id: "p03-b3", title: "Utilitarianism", creator: "John Stuart Mill", type: "book", url: "https://www.gutenberg.org/ebooks/11224", note: "Selected reading assignments in My Path" },
      { id: 'p03-1', title: 'The Modern and the Postmodern (Part 1)', creator: 'Coursera / Wesleyan (Prof. Michael Roth)', type: 'mooc', url: 'https://www.coursera.org/learn/modern-postmodern-1', note: 'Free audit: Enlightenment, Kant, Hegel, Marx, and Nietzsche' },
      { id: "p03-4", title: "The Modern and the Postmodern (Part 2)", creator: "Wesleyan University", type: "mooc", url: "https://www.coursera.org/learn/modern-postmodern-2", note: "Continuation of Part 1" },
      { id: 'p03-2', title: 'Justice (Aristotle, Locke, Kant, Mill, Rawls)', creator: 'HarvardX (Prof. Michael Sandel)', type: 'mooc', url: 'https://pll.harvard.edu/course/justice', note: 'Free Harvard course on modern moral & political philosophy' },
      { id: 'p03-3', title: 'Philosophy Publics: Section 03 Modern Philosophy', creator: 'Philosophy Publics', type: 'portal', url: 'https://study.philosophypublics.com/', note: '10 curated supplementary seminar & lecture resources' }
    ]
  },
  {
    id: 'V',
    title: "Phenomenology & Existentialism",
    subtitle: "Kierkegaard, Heidegger & Sartre",
    description: "Use concrete cases to study faith, equipment and practical activity, choice, and responsibility.",
    deliverable: "1,200–1,600 word analysis of a concrete experience or decision",
    resources: [
      { id: "p04-b1", title: "Fear and Trembling", creator: "Søren Kierkegaard", type: "book", url: "https://press.princeton.edu/books/paperback/9780691020266/fear-and-tremblingrepetition", note: "Selected reading assignments in My Path" },
      { id: "p04-b2", title: "Being and Time", creator: "Martin Heidegger", type: "book", url: "https://search.worldcat.org/search?q=isbn%3A9781438432762", note: "Selected reading assignments in My Path" },
      { id: 'p04-1', title: 'Hubert Dreyfus on Husserl & Heidegger (Bryan Magee)', creator: 'UC Berkeley / BBC', type: 'video', url: 'https://www.youtube.com/watch?v=H4_Tsjmqxak', note: 'Clear breakdown of intentionality, Being and Time, and phenomenology' },
      { id: 'p04-2', title: 'Hubert Dreyfus on Kierkegaard (Fear and Trembling)', creator: 'UC Berkeley Lectures', type: 'video', url: 'https://www.youtube.com/watch?v=dKIWraaouu4', note: 'Existentialism in philosophy and literature' },
      { id: 'p04-3', title: 'Philosophy Publics: Section 04 Phenomenology & Existentialism', creator: 'Philosophy Publics', type: 'portal', url: 'https://study.philosophypublics.com/', note: '10 curated supplementary resources' }
    ]
  },
  {
    id: 'VI',
    title: "French Theory",
    subtitle: "Foucault on Discipline & Derrida on Writing",
    description: "Use close readings to explain how an institution exercises power or how a text constructs a hierarchy of concepts.",
    deliverable: "1,400–1,800 word analysis of a rule, institution, or text",
    resources: [
      { id: "p05-b1", title: "Discipline and Punish", creator: "Michel Foucault", type: "book", url: "https://www.penguinrandomhouse.com/books/55026/discipline-and-punish-by-michel-foucault-and-alan-sheridan/", note: "Selected reading assignments in My Path" },
      { id: 'p05-1', title: 'ENGL 300: Introduction to Theory of Literature', creator: 'Open Yale Courses (Prof. Paul H. Fry)', type: 'video', url: 'https://oyc.yale.edu/english/engl-300', note: 'Full Yale lectures on Saussure, Lacan, Derrida, de Man, and Foucault' },
      { id: 'p05-2', title: 'Simulacra and Simulation', creator: 'Jean Baudrillard', type: 'book', url: 'https://search.worldcat.org/search?q=Simulacra%20and%20Simulation', note: 'Public catalog search' },
      { id: 'p05-3', title: 'Philosophy Publics: Section 05 French Theory', creator: 'Philosophy Publics', type: 'portal', url: 'https://study.philosophypublics.com/', note: '8 curated supplementary resources' }
    ]
  },
  {
    id: 'VII',
    title: "Critical Theory & Decolonial Thought",
    subtitle: "Hegel, Marx, Du Bois, Fanon & Wiredu",
    description: "Compare accounts of recognition, labor, and domination. Test which concepts fit across historical and intellectual contexts.",
    deliverable: "1,400–1,800 word comparative argument about power or recognition",
    resources: [
      { id: "p06-b1", title: "The Wretched of the Earth", creator: "Frantz Fanon", type: "book", url: "https://groveatlantic.com/book/the-wretched-of-the-earth/", note: "Selected reading assignments in My Path" },
      { id: 'p06-1', title: 'Dr. Justin Sledge on Marx, Hegel & Esoteric Modernity', creator: 'ESOTERICA / Varn Vlog', type: 'podcast', url: 'https://varnvlog.buzzsprout.com/1777565/episodes/15586291-unraveling-the-esoteric-threads-exploring-marx-hegel-and-modernity-with-dr-justin-sledge', note: 'Historical materialism, Hegel, and modernity' },
      { id: 'p06-2', title: 'Philosophy Publics: Section 06 Critical Theory & Decolonial Thought', creator: 'Philosophy Publics', type: 'portal', url: 'https://study.philosophypublics.com/', note: '6 curated supplementary resources' }
    ]
  },
  {
    id: 'VIII',
    title: "Feminist Philosophy",
    subtitle: "Beauvoir, bell hooks & Miranda Fricker",
    description: "Connect debates about oppression and representation to the ways institutions and social habits affect people as knowers.",
    deliverable: "1,300–1,700 word case analysis about an identifiable injustice",
    resources: [
      { id: "p07-b1", title: "The Second Sex", creator: "Simone de Beauvoir", type: "book", url: "https://www.penguinrandomhouse.com/books/10379/the-second-sex-by-simone-de-beauvoir-newly-translated-by-constance-borde-and-sheila-malovany/", note: "Selected reading assignments in My Path" },
      { id: 'p07-1', title: "A Room of One's Own", creator: 'Virginia Woolf', type: 'book', url: 'https://search.worldcat.org/search?q=A%20Room%20of%20One%27s%20Own', note: 'Public catalog search' },
      { id: 'p07-2', title: 'Philosophy Publics: Section 07 Feminist Philosophy', creator: 'Philosophy Publics', type: 'portal', url: 'https://study.philosophypublics.com/', note: '9 curated supplementary resources' }
    ]
  },
  {
    id: 'IX',
    title: "Political Authority & Personal Identity",
    subtitle: "Hobbes, Rawls, Locke & Parfit",
    description: "Compare accounts of political authority and fair rules, then test rival views of what makes someone the same person over time. The paired Yale courses extend these topics.",
    deliverable: "Argument maps, case exercises, and a seminar paper",
    resources: [
      { id: "p08-b1", title: "A Theory of Justice", creator: "John Rawls", type: "book", url: "https://www.hup.harvard.edu/books/9780674000780", note: "Selected reading assignments in My Path" },
      { id: 'p08-2', title: 'PHIL 176: Death', creator: 'Open Yale Courses (Prof. Shelly Kagan)', type: 'video', url: 'https://oyc.yale.edu/death/phil-176', note: '26 full Yale lectures on personal identity, the soul, immortality, and mortality' },
      { id: 'p08-3', title: 'PHIL 181: Philosophy and the Science of Human Nature', creator: 'Open Yale Courses (Prof. Tamar Gendler)', type: 'video', url: 'https://oyc.yale.edu/philosophy/phil-181', note: '26 full Yale lectures pairing Plato, Aristotle, and Hume with cognitive science' },
      { id: 'p08-1', title: 'Philosophy Publics: Section 08', creator: 'Philosophy Publics', type: 'portal', url: 'https://study.philosophypublics.com/', note: 'Further courses in analytic and applied philosophy' }
    ]
  },
  {
    id: 'X',
    title: "Interdisciplinary Philosophy",
    subtitle: "Philosophy with Literature & Gnosticism",
    description: "Explore how literature can furnish evidence for an ethical argument, or compare a religious text with a philosophical account of the self or the good.",
    deliverable: "1,200–1,600 word interdisciplinary interpretation",
    resources: [
      { id: "p09-b1", title: "The Republic", creator: "Plato", type: "book", url: "https://www.gutenberg.org/ebooks/1497", note: "Selected reading assignments in My Path" },
      { id: 'p09-1', title: '21L.450: Literature and Ethical Values', creator: 'MIT OpenCourseWare', type: 'mooc', url: 'https://ocw.mit.edu/courses/21l-450-literature-and-ethical-values-fall-2002/', note: 'History of ethical speculation in literature' },
      { id: 'p09-2', title: 'ESOTERICA: Philosophical Foundations of Western Esotericism', creator: 'Dr. Justin Sledge (YouTube)', type: 'video', url: 'https://www.youtube.com/watch?v=ULXb3h3nxnQ', note: 'Neoplatonism, Hermeticism, and philosophical mysticism' },
      { id: 'p09-3', title: 'Philosophy Publics: Section 09 Interdisciplinary Philosophy', creator: 'Philosophy Publics', type: 'portal', url: 'https://study.philosophypublics.com/', note: 'Interdisciplinary reading and course list' }
    ]
  },
  {
    id: 'XI',
    title: "Capstone",
    subtitle: "Proposal, Evidence Map, Draft, Feedback & Revision",
    description: "Develop a research question from your earlier work. Build and test an argument using primary passages and scholarly secondary sources.",
    deliverable: "4,000–5,000 word philosophical essay with bibliography and revision memo",
    resources: [
      { id: "p10-b1", title: "The Craft of Research, 5th edition", creator: "Wayne C. Booth et al.", type: "book", url: "https://press.uchicago.edu/ucp/books/book/chicago/C/bo215874008.html", note: "Selected reading assignments in My Path" },
      { id: 'p10-1', title: 'Philosophy Publics: Section 10 Capstone', creator: 'Philosophy Publics', type: 'portal', url: 'https://study.philosophypublics.com/', note: '2 supplementary capstone resources & essay guidelines' }
    ]
  }
] },
  { key: 'creativeWriting', name: 'Creative Writing', storageKey: 'open_creative_writing_degree_v1', href: './creative-writing-degree.html', modules: creativeWritingModules },
  { key: 'french', name: 'French', storageKey: 'open_french_degree_v1', href: './french-degree.html', modules: [
  {
    id: 'I',
    title: "Foundations (A1)",
    subtitle: "Introductions, pronunciation, plans, and everyday requests",
    description: "Follow exact sections of Français interactif and short video exercises. Hear and say greetings, read signs and menus, and write simple messages.",
    deliverable: "A short introduction and meeting exchange, a written confirmation, and listening and reading notes",
    resources: [
      { id: 'f01-1', title: 'Lingvist French', creator: 'Lingvist', type: 'mooc', url: 'https://lingvist.com/course/learn-french-online/', note: 'Daily spaced-repetition vocabulary drills' },
      { id: 'f01-2', title: "Français interactif", creator: 'University of Texas at Austin (COERLL)', type: 'mooc', url: "https://utexas.pressbooks.pub/francais-interactif/", note: "The required path uses named sections in the revised and original editions. Follow the links in My Path." },
      { id: 'f01-3', title: "Tex's French Grammar", creator: 'University of Texas at Austin', type: 'mooc', url: 'https://www.laits.utexas.edu/tex/', note: 'Comprehensive free grammar reference with self-correcting exercises' },
      { id: 'f01-4', title: "TV5MONDE Première classe (A1)", creator: 'TV5MONDE', type: 'mooc', url: "https://apprendre.tv5monde.com/fr/exercices/premiere-classe", note: "Themed video activities with individually assigned exercise sets." }
    ]
  },
  {
    id: 'II',
    title: "Everyday French (A2)",
    subtitle: "Past events, short narratives, and making arrangements",
    description: "Listen to interviews and a graded story. Use the passé composé and imparfait to retell events, then handle a change of plan in speech and writing.",
    deliverable: "A recorded past-tense retelling and role-play, with a 60–80 word written confirmation",
    resources: [
      { id: 'f02-1', title: 'TV5MONDE Apprendre — Niveau A2 Élémentaire', creator: 'TV5MONDE', type: 'mooc', url: 'https://apprendre.tv5monde.com/fr/exercices/a2-elementaire', note: 'Free interactive A2 video & comprehension drills' },
      { id: 'f02-2', title: 'Practice Makes Perfect: Complete French All-in-One (3rd ed.)', creator: 'Annie Heminway', type: 'book', url: 'https://www.vitalsource.com/products/practice-makes-perfect-complete-french-annie-heminway-v9781260121049', note: 'Choose 1 structured grammar workbook' },
      { id: 'f02-3', title: 'Grammaire progressive du français — Niveau débutant (A1) / intermédiaire (A2/B1)', creator: 'Maïa Grégoire (CLE International)', type: 'book', url: 'https://www.cle-international.com/grammaire-progressive-du-francais-niveau-debutant-a1-livre-audio-telechargeable-appli-web-9782090398502', note: 'Alternative structured French grammar series + Corrigés' }
    ]
  },
  {
    id: 'III',
    title: "Independent French and Reading (B1)",
    subtitle: "Chronology, point of view, and reported ideas",
    description: "Use an illustrated reader, a public speech, a report, and a short literary passage to practice summarizing and distinguishing whose account you are hearing or reading.",
    deliverable: "A two-minute French briefing and a 130–160 word response using two sources",
    resources: [
      { id: 'f03-1', title: "French for Reading", creator: 'Karl C. Sandberg & Eddison C. Tatham', type: 'book', url: "https://openlibrary.org/works/OL5912804W/French_for_reading", note: "Programmed reading and translation practice." },
      { id: 'f03-2', title: 'TV5MONDE Apprendre — Niveau B1 Intermédiaire', creator: 'TV5MONDE', type: 'mooc', url: 'https://apprendre.tv5monde.com/fr/exercices/b1-intermediaire', note: 'Free B1 news, history, and culture comprehension exercises' }
    ]
  },
  {
    id: 'IV',
    title: "Arguments and Francophone Scholarship (B2)",
    subtitle: "Listening for nuance, defending a view, and writing a précis",
    description: "Compare an interview with an institutional source, then practice attributing claims and evaluating evidence in scholarly French.",
    deliverable: "A 300–450 word French précis, with listening notes and a recorded defense",
    resources: [
      { id: 'f04-1', title: "Les textes de Nag Hammadi et le problème de leur classification", creator: "Catherine Barry", type: 'archive', url: "https://id.erudit.org/iderudit/400847ar", note: "Read two short selections from the conference report." },
      { id: 'f04-2', title: "Le conteur dans Un cœur simple", creator: "Dominique Rabaté", type: 'archive', url: "https://www.persee.fr/doc/litt_0047-4800_2002_num_127_3_1767", note: "Read selected opening paragraphs on narrative voice." },
      { id: 'f04-3', title: 'TV5MONDE Apprendre — Niveau B2 Avancé', creator: 'TV5MONDE', type: 'mooc', url: 'https://apprendre.tv5monde.com/fr/exercices/b2-avance', note: 'Advanced comprehension & critical analysis exercises' }
    ]
  },
  {
    id: 'V',
    title: "French in the Archives",
    subtitle: "Gallica searches, editions, transcriptions, and stable links",
    description: "Practice with a specific Flaubert scan and an earlier edition’s catalogue record. Learn to check extracted text against the image and to cite the page you actually used.",
    deliverable: "A 450–650 word French archival dossier and a two-minute source walkthrough",
    resources: [
      { id: 'f05-1', title: "Trois contes (Gallica scan)", creator: "Gustave Flaubert, Bibliothèque nationale de France", type: 'archive', url: "https://gallica.bnf.fr/ark:/12148/bpt6k208219z", note: "Use the title page, contents, and opening of Un cœur simple." },
      { id: 'f05-2', title: "Western Esotericism — Historical Background", creator: 'Tobias Churton; Faivre & Hanegraaff', type: 'book', url: 'https://www.nypl.org/', note: "Supplementary context from Churton, Faivre, and Hanegraaff. Some material is in English." }
    ]
  },
  {
    id: 'VI',
    title: "French Critical Editions and Translation",
    subtitle: "Commentary, text alignment, and editorial uncertainty",
    description: "Read a French and English translation of the same passage, listen to a specialist interview, and distinguish choices about wording from claims about a manuscript.",
    deliverable: "A 550–750 word French comparison, an annotated alignment table, and an oral explanation",
    resources: [
      { id: 'f06-1', title: "Bibliothèque copte de Nag Hammadi — Critical Editions", creator: 'Bibliothèque copte de Nag Hammadi', type: 'archive', url: "https://www.pulaval.com/collections/bibliotheque-copte-de-nag-hammadi", note: "Textes 5, 21, and 32. My Path names each edition and links to its publisher." },
      { id: 'f06-2', title: "Le Livre des secrets de Jean — French long recension", creator: "Bibliothèque copte de Nag Hammadi", type: 'book', url: "https://www.naghammadi.org/sites/naghammadi.org/files/contenu/traductions/NH-II-1-Livre-des-secrets-de-Jean.pdf", note: "Read the selected lines in the open French translation." }
    ]
  }
] }
];
