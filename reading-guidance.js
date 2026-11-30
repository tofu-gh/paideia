const PaideiaReadingGuidance = (() => {
  const readingObjectives = {
    "r00-3": "Use Adler and Van Doren’s reading methods to identify a book’s argument, assess its evidence, and compare it with other books.",
    "r00-4": "Turn a passage into a source-linked note you can retrieve and reuse in a later argument.",
    "r00-5": "Practice stating another writer’s position fairly before explaining how your own argument responds.",
    "r00-6": "Move from a topic to a research question and build a claim that a reader can test against your evidence.",
    "r01-2": "Use Lodge’s examples to name a technique and explain the effect it has in a passage you are reading.",
    "r01-3": "Distinguish the order of events from the plot’s causal design and the order in which readers learn about it.",
    "r01-4": "Try the assigned craft exercises and compare how a change in syntax, sound, or perspective alters the reader’s experience.",
    "r01-5": "Test a proposed symbol or pattern against two concrete details in a literary text.",
    "r01-6": "Analyze how point of view, detail, and dialogue influence what a reader believes about a character.",
    "r01-7": "Compare how writers from different periods represent everyday life through style, narrative perspective, and social detail.",
    "r02-4": "Trace how honor, anger, and grief drive choices in the epic.",
    "r02-5": "Use the commentary to resolve a reference or translation difficulty before interpreting the passage in Homer.",
    "r02-6": "Test Frye’s account of recurring forms against a specific episode or image from the primary text.",
    "r-tragedy": "Compare the obligations Antigone and Creon claim and trace how each makes the conflict harder to resolve.",
    "r02-books-1": "Track how hospitality, storytelling, and recognition shape Odysseus’s return.",
    "r03-5": "Notice how the narrator makes questions, silence, and obligations to others part of Perceval’s education.",
    "r03-6": "Compare Parzival’s changing obligations as knight and seeker with the Grail episode in Perceval.",
    "r-genji": "Use a scene of courtly speech to examine how rank and access shape what a character can say.",
    "r03-books-1": "Explain how Dante’s encounter with a speaker complicates the moral judgment implied by their place in Hell.",
    "r03-books-2": "Trace how a character learns, practices, or resists a change of desire.",
    "r03-7": "Connect a choice of image, guide, or speaker to Dante’s attempt to represent knowledge and divine justice.",
    "r04s-books-1": "Track a gap between public performance and private intention. Consider how staging would make that gap visible.",
    "r05e-3": "Track how Milton’s changes of speaker, scale, and argument shape your judgment of a character’s choices.",
    "r05e-books-1": "Compare how a character interprets an event with how the narrator or another character presents it.",
    "r04-3": "Track a shift in Elizabeth’s or Darcy’s judgment and the detail that prepares or complicates it.",
    "r04-4": "Identify where the narration borrows Emma’s perspective and where it creates distance from her.",
    "r04-5": "Trace how Jane’s retrospective narration weighs autonomy, material dependence, and affection.",
    "r04-6": "Compare how Walton, Victor, and the creature use their accounts to claim sympathy or shift responsibility.",
    "r04-7": "Compare speakers, images, or repeated phrases across Blake’s poems to see how a shift of voice changes their social critique.",
    "r05-3": "Apply the assigned critical approach to a passage and identify a question the method makes possible.",
    "r05-4": "Trace how Woolf connects literary opportunity to money, education, and physical space.",
    "r05-5": "Explain one example of the relation between a representation and the reality it claims to represent.",
    "r05-6": "Use the selected argument to examine gender, authority, and literary ambition in Jane Eyre.",
    "r06-3": "Distinguish a character’s justification from the narrative evidence that complicates it.",
    "r06-4": "Separate Marlow’s claims from the framing narrative and track how colonial power appears in both.",
    "r06-5": "Trace a conflict within Igbo society and how colonial intervention changes the choices available.",
    "r06-6": "Trace the family’s changing treatment of Gregor and notice how the narrative controls your access to his experience.",
    "r06-7": "Follow one transition between minds or moments in time and explain what it links.",
    "r06-8": "Reconstruct one family event from incomplete clues and note what the section’s voice distorts or leaves out.",
    "r06-9": "Use Bakhtin to compare distinct voices in Dostoevsky and Said to test an interpretation of empire in Conrad.",
    "r06-books-1": "Distinguish what Nick witnesses from what he infers to evaluate his account of Gatsby.",
    "r07-books-1": "Test how a particular image or sound joins personal memory, history, and political violence.",
    "r08-3": "Trace a repeated name, action, or image across generations and explain what the repetition changes.",
    "r08-4": "Explain how a fictional document, narrator, or narrative puzzle changes what can count as knowledge.",
    "r08-5": "Distinguish the narrator’s interpretations from the events in the novel when evaluating a claim about revelation.",
    "r08-7": "Compare how the novel uses memory and myth to frame the recognition of divine identity.",
    "r08-8": "Trace how the narrator treats belief, uncertainty, and the consequences of another person’s search for certainty.",
    "r08-6": "Use the assigned critic’s method to formulate a question about literary archives, mystical interpretation, or visionary experience.",
    "r-salih": "Compare the information the narrator provides with the gaps in his account of Mustafa Sa’eed and the colonial encounter.",
    "r10-1": "Identify a claim you could test with evidence from Blake, the Grail tradition, or a modern reception text.",
    "g00-3": "Practice creating a concise, traceable research note that distinguishes your inference from a source’s claim.",
    "g00-5": "Build a short source-based argument that acknowledges a competing interpretation and cites its evidence.",
    "g00-6": "Identify a modern theological claim and distinguish it from a historical claim about an ancient source.",
    "g00-7": "Learn the historical categories you will use to compare ancient groups and writings, and mark where the evidence is uncertain.",
    "g-intro-john": "Observe how the prologue frames revelation and testimony before comparing Johannine and later Christian texts.",
    "g-intro-gal": "Distinguish Paul’s self-presentation from what an independent witness could establish.",
    "g01-2": "Build familiarity with biblical passages that early Christian writers reuse. Note what changes when an image or phrase appears in a later text.",
    "g01-3": "Trace how vision, heavenly mediation, and judgment work in a Second Temple Jewish text.",
    "g-didache": "Distinguish prescriptions about communal life from evidence about what a community actually did.",
    "g02a-books-1": "Separate evidence about the manuscripts and their discovery from hypotheses about the people who produced or collected them.",
    "g02-3": "Identify what textual evidence supports a reconstruction of a Johannine community and where the argument requires inference.",
    "g03-2": "Compare how the assigned tractates present knowledge, revelation, and authority. Cite each tractate by name.",
    "g03-3": "Compare how each tractate uses a creation account or first-person speech to assert authority.",
    "g03-4": "Compare what a tractate or letter says in its own terms before using a classification from its modern editor.",
    "g-barbelo": "Trace the sequence of figures and actions in the creation narrative before comparing it with Irenaeus’s report.",
    "g-irenaeus": "Compare a polemical report with an ancient text and identify where the evidence supports or limits the comparison.",
    "g03-books-1": "Distinguish Mary’s surviving words from the editor’s reconstruction of her authority and the disciples’ dispute.",
    "g03-books-2": "Use the selected discussion to compare historical classifications of texts and traditions.",
    "g04-2": "Identify which claims are given in reported speech and how the author’s polemical framing shapes the account.",
    "g04-3": "Separate Irenaeus’s account of another group from his argument against it.",
    "g-perpetua": "Distinguish first-person testimony from the editor’s framing and ask how each establishes authority.",
    "g05-1": "Track the role of petition, revelation, and restoration in the work’s account of ascent.",
    "g05-2": "Compare how the assigned Hermetic texts describe the cosmos, knowledge, and the human relationship to the divine.",
    "g05-3": "Compare first-person devotional language with the claims a modern historian can make about where it circulated.",
    "g06-1": "Compare the questions and kinds of evidence different modern scholars bring to ancient texts.",
    "g06-2": "Identify where Williams, King, and Brakke disagree about what the term Gnosticism can explain.",
    "g08-1": "Trace a recurring claim in Dick’s dated entries and compare how fiction and personal reflection develop it.",
    "g-williams": "Identify what is lost when a single category is used to explain diverse ancient texts.",
    "g-king": "Examine how historical debates influenced the categories scholars bring to the evidence.",
    "g-brakke": "Identify what evidence Brakke uses to define the group he studies, then test the definition on a tractate.",
    "g06-books-1": "Reconstruct DeConick’s argument about ancient religious change and identify one claim you could test with a primary text.",
    "p00-b1": "Practice putting a philosophical question into your own words and developing an objection to one possible answer.",
    "p-logic": "Distinguish a valid inference from a persuasive one, then test validity with a counterexample or formal derivation.",
    "p00-books-1": "Reconstruct Russell’s reasoning about what can be known and test one of its assumptions.",
    "p00-books-2": "Identify a claim about knowledge, agency, or selfhood and separate the argument for it from its examples.",
    "p01-b1": "Reconstruct a Socratic argument and assess whether an interlocutor could reject one of its premises.",
    "p01-b2": "Compare Aristotle’s account of virtue with a concrete case of how people acquire or exercise a character trait.",
    "p-mengzi": "Test what the child-at-the-well example can establish about moral tendencies.",
    "p-milinda": "Explain how the chariot analogy challenges the idea that a person must have an independent, enduring essence.",
    "p-siderits": "Compare a modern reconstruction of the non-self argument with the reasoning you find in the chariot exchange.",
    "p01-books-1": "Compare competing accounts of love and identify what each takes its object or purpose to be.",
    "p01-books-2": "Distinguish what a person controls from what they can influence, then test the distinction on an example.",
    "p01-books-3": "Reconstruct an Epicurean argument about nature or mortality and test how its conclusion depends on its physics.",
    "p02-b1": "Trace how Plotinus connects beauty, metaphysical dependence, and criticism of other creation accounts.",
    "p02-b2": "Compare Augustine’s reasoning about will, change, or time with the role of autobiographical evidence.",
    "p-aquinas": "Identify the question Aquinas takes up, reconstruct a reply, and distinguish it from the objections it answers.",
    "p02-books-1": "Follow the dialogue’s shift from changing fortunes to the problem of freedom and foreknowledge.",
    "p02-books-2": "Identify who may interpret a text and what Averroes thinks qualifies as a demonstration.",
    "p02-books-3": "Explain how Maimonides treats the limits of claims about divine attributes or creation.",
    "p03-b1": "Track which beliefs survive Descartes’s tests for doubt and explain one step in his reasoning.",
    "p03-b2": "Test a maxim against Kant’s formulations and explain a point where they give different reasons for judgment.",
    "p03-b3": "Distinguish Mill’s statement of the utility principle from the argument he gives for it and its implications for justice.",
    "p-science": "Use a concrete prediction to compare what induction and falsification explain about scientific reasoning.",
    "p03-books-1": "Reconstruct how a definition or earlier proposition supports a later claim about nature or human agency.",
    "p03-books-2": "Distinguish a justification of induction from Hume’s explanation of why we expect the future to resemble the past.",
    "p03-books-3": "Compare a conventional justification for a moral value with Nietzsche’s account of how that value developed.",
    "p03-books-4": "Explain how Hobbes moves from individual insecurity to an argument for political authority.",
    "p04-b1": "Identify what makes Abraham’s case a problem for a universal account of ethics.",
    "p04-b2": "Use a concrete example to contrast Heidegger’s concepts of being-in-the-world, everydayness, or mortality.",
    "p04-books-1": "Reconstruct Sartre’s argument about freedom and test it against his example of the student.",
    "p04-books-2": "Explain how a bodily skill or movement challenges a detached account of perception.",
    "p05-b1": "Compare how public punishment, training, or surveillance produces different kinds of power.",
    "p05-2": "Explain an example in which a model shapes the reality it appears to describe.",
    "p05-books-1": "Trace a hierarchy Derrida identifies and explain what happens when the supposedly secondary term becomes necessary.",
    "p05-books-2": "Use an example from Foucault to explain how historical arrangements make a form of knowledge possible.",
    "p06-b1": "Distinguish Fanon’s diagnosis of colonial power from his claims about political struggle and its consequences.",
    "p-wiredu": "Identify a concept that changes when framed in a different linguistic or philosophical tradition.",
    "p06-books-1": "Explain how Du Bois connects personal experience to institutions, history, and political claims.",
    "p06-books-2": "Trace how a scholarly description can shape the object it claims merely to represent.",
    "p06-books-3": "Distinguish use-value, exchange, and social labor, then explain how they illuminate the working-day argument.",
    "p07-b1": "Identify a claim about how womanhood is produced and distinguish historical, experiential, and biological evidence.",
    "p07-1": "Test how access to space and income shapes which writers can produce and circulate their work.",
    "p-fricker": "Distinguish an unfair credibility judgment from a gap in the shared concepts people need to explain an experience.",
    "p07-books-1": "Explain how hooks’s account of marginality changes the aims or membership of a feminist movement.",
    "p07-books-2": "Reconstruct Butler’s concern about treating a collective political category as a fixed identity.",
    "p08-b1": "Reconstruct one reason the parties in Rawls’s original position would choose a particular principle of justice.",
    "p-locke": "Distinguish continuity of consciousness from continuity of a body or substance and test the difference with a case.",
    "p08-books-1": "Test whether what matters for survival must be numerical identity, using a case where continuity branches.",
    "p09-b1": "Follow how Socrates moves between justice in a person and justice in a city, and test whether the analogy works.",
    "p09-books-1": "Explain how an attentive reading of a novel might reveal ethical knowledge that an abstract principle misses.",
    "p10-b1": "Translate one research technique into a revision of your capstone question, evidence, or argument.",
    "cw-lamott": "Use a bounded writing task to produce a draft before editing it.",
    "cw-sound": "Change sound or sentence length in a draft and compare how each version affects rhythm and attention.",
    "cw-pov": "Decide who can know each fact in a scene and test how a change of perspective shifts what the reader infers.",
    "cw-wallpaper": "Mark what the narrator notices, what she doubts, and what readers can infer before she can.",
    "cw-chekhov": "Trace a choice by Anna or Gurov and explain how Chekhov reveals the character’s changing intention.",
    "cw-dialogue": "Identify what each character wants and how the dialogue signals the conflict without stating it.",
    "cw-situation": "Distinguish the events of a personal essay from the story its narrator discovers by reflecting on them.",
    "cw-baldwin": "Trace a transition between personal memory and public events and study what makes it work on the page.",
    "cw-oliver": "Identify how sound and line endings guide attention in a poem, then test one change in your own draft.",
    "cw-poems": "Read the poem aloud twice and decide where a line ending or punctuation choice changes how it sounds or means.",
    "cw-brooks": "Compare the written line breaks with the pauses in Brooks’s recorded reading.",
    "cw-structure": "Separate chronology from causality and use that distinction to outline your own sequence of scenes.",
    "cw-pace": "Identify where a writer compresses time or expands a scene and try the opposite treatment in a draft.",
    "cw-alison": "Use one of Alison’s patterns to outline a sequence that can work outside a linear plot.",
    "cw-revision": "Select a craft exercise that addresses a problem you can point to in your existing draft.",
    "cw-response": "Prepare questions that elicit a reader’s observations before you ask for proposed fixes.",
    "cw-openlearn": "Choose a change you can test in a revision and connect it to specific reader feedback.",
    "f-eiffel": "Use the illustrations and context to identify the characters and their immediate goals before checking unfamiliar words.",
    "f01-books-1": "Use repeated vocabulary and illustrations to retell the episode aloud in simple French.",
    "f02-2": "Apply the grammar point to a sentence you could say or write in a real exchange.",
    "f02-3": "Check whether you can recognize the grammar pattern and produce it correctly in a short response.",
    "f-simenon": "Listen and retell from memory, then use the written passage to correct what you heard.",
    "f02-books-1": "Summarize the new character or encounter in French and note unfamiliar words you can infer from context.",
    "f03-1": "Use syntax and cognates to parse a French sentence and explain how you resolved one ambiguity.",
    "f03-books-1": "Explain in French how a specific event tests an idea about optimism or causes.",
    "f-ba": "Track how the voice of the letter connects personal choices to family and social expectations.",
    "f04-books-1": "Summarize the passage in French and identify a concrete choice in vocabulary or sentence structure that shapes its voice.",
    "f05-2": "Identify the author’s working definition of Western esotericism before applying it to an archival source.",
    "f05-books-1": "Track how a change in tone or setting affects the French prose and summarize it without translating line by line.",
    "f06-2": "Compare two renderings of a short passage and describe in French what a translator’s wording changes.",
  };
  const fullWorks = new Set("r00-3 r01-2 r02-4 r02-books-1 r03-6 r03-7 r03-books-1 r03-books-2 r04s-books-1 r05e-3 r05e-books-1 r04-3 r04-4 r04-5 r04-6 r05-4 r06-3 r06-4 r06-5 r06-6 r06-7 r06-8 r06-books-1 r08-3 r08-5 r-salih g01-3 g02-3 p00-books-1 p01-books-1 p02-books-1 p03-b1 p03-b2 p03-b3 p04-books-1 p07-1 p09-b1 cw-chekhov f02-books-1 f03-books-1 f04-books-1 f05-books-1".split(" "));
  const completeText = {
    "cw-wallpaper": "Read the complete short story.",
    "cw-brooks": "Read the complete poem on the page.",
    "cw-poems": "Read the complete poem linked above."
  };
  const readingFocus = {
    "r00-3:reading:1": "Distinguish active reading from receiving information. Write down what you want to learn from a book you have already started.",
    "r00-3:reading:2": "Practice inspectional reading. Survey a book’s contents and opening pages, then state what kind of book it is and what it is about.",
    "r00-3:reading:3": "Identify the book’s main problem and restate a key proposition in your own words.",
    "r00-3:reading:4": "Separate understanding an argument from judging it. Write one criticism that accurately states the author’s position first.",
    "r00-3:reading:8": "Choose one outside aid, such as a reference work or commentary, to resolve a difficulty you could not settle from the book itself.",
    "r00-3:reading:7": "Build a short list of passages from two books on the same question, then compare how the authors answer it.",
    "cw-lamott:reading:1": "Shrink your draft to one concrete moment. Write what fits inside that moment before planning the rest of the scene.",
    "cw-lamott:reading:2": "Draft continuously for ten minutes. Mark one detail worth keeping when you reread.",
    "cw-sound:reading:1": "Read a paragraph aloud, then rewrite it so the sounds reinforce its mood.",
    "cw-sound:reading:2": "Write a shorter and a longer version of the same sentence and explain the change in pace.",
    "cw-pov:reading:1": "Mark each detail a narrator can see, know, infer, or only guess.",
    "cw-pov:reading:2": "Rewrite a scene from another character’s perspective. Note one fact the new narrator can disclose and one the new narrator can’t know.",
    "cw-baldwin:reading:1": "Mark where Baldwin moves from his father’s life to the public events around it. Ask what each frame adds.",
    "cw-baldwin:reading:2": "Trace how the ending revises the narrator’s earlier attitude and choose a transition you can study in your own essay.",
    "p03-b1:reading:1.part-1": "List the grounds for doubt in the order Descartes introduces them and identify which beliefs each calls into question.",
    "p03-b1:reading:1.part-2": "Explain what survives the doubt of Meditation I and use the wax example to test what makes an object recognizable.",
    "r04-3:reading:1": "Record Elizabeth’s and Darcy’s early judgments and identify what information each is missing.",
    "r03-books-1:reading:1.part-1": "Track what keeps Dante from climbing the hill and why Virgil’s arrival changes the route.",
    "r03-books-1:reading:1.part-2": "Compare Dante’s reasons for refusing the journey with the reasons Virgil gives him to continue.",
    "g01-3:reading:1": "Track what the Watchers teach, who reports their actions, and why judgment follows.",
    "f02-books-1:reading:1": "Summarize the pilot’s encounter and explain what the opening drawings show about how adults and children interpret the same thing."
  };

  const courseReading = {
    "r00-1:lesson:1": {
      portion: "The original Preface, the introduction to the 1831 edition, and Volume I of Frankenstein",
      scope: "Selected reading for MIT Writing About Literature. The rest of the novel is assigned separately.",
      objective: "Compare how the two opening texts frame the novel, then use the opening letters and Victor’s account to identify who controls what the reader learns."
    },
    "f01-2:reading:1.part-1": {
      portion: "Chapter 0, Bienvenue",
      scope: "Course orientation. Complete Chapter 0 before Chapter 1.",
      objective: "Find the course audio, chapter pages, and exercises you will use for speaking and listening practice."
    },
    "f01-2:reading:1.part-2": {
      portion: "Chapter 1, Bonjour !",
      scope: "One course chapter. Use the chapter’s audio and practice activities.",
      objective: "Recognize common greetings and use them in a short spoken introduction."
    }
  };

  function describe(item) {
    if (courseReading[item.id]) return courseReading[item.id];
    const source = item.id.split(":")[0];
    const objective = readingObjectives[source];
    if (!objective) return null;
    return {
      portion: completeText[source] || item.portion,
      scope: completeText[source] ? "" : (fullWorks.has(source)
        ? "Full work across multiple assignments. Read only the portion above for this step."
        : "Selected reading. Read only the portion above."),
      objective: readingFocus[item.id] || objective
    };
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[char]);
  }

  function render(item) {
    const reading = describe(item);
    if (reading) {
      return `<div class="mt-1 space-y-1 text-sm text-zinc-300">
        <p><strong>Assigned reading</strong> ${escapeHtml(reading.portion)}</p>
        ${reading.scope ? `<p class="text-xs text-zinc-400">${escapeHtml(reading.scope)}</p>` : ""}
        <p><strong>Why read it?</strong> ${escapeHtml(reading.objective)}</p>
      </div>`;
    }
    if (item.portion) return `<p class="mt-1 text-sm text-zinc-300">${escapeHtml(item.portion)}</p>`;
    return item.creator ? `<p class="mt-1 text-xs text-zinc-400">${escapeHtml(item.creator)}</p>` : "";
  }

  return { describe, render };
})();
