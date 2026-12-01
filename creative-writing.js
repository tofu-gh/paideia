// Shared by the hub and the Creative Writing track.
const creativeWritingModules = [
  {
    "id": "I",
    "title": "Close Reading and the Sentence",
    "subtitle": "Observation, scene, summary, and rhythm",
    "description": "Turn a small observation into a scene. Study what writers choose to show, what they report quickly, and how sentence rhythm changes the reader’s pace.",
    "deliverable": "A revised 500-word scene and a note on two sentence-level choices",
    "resources": [
      {
        "id": "cw-lamott",
        "title": "Bird by Bird",
        "creator": "Anne Lamott",
        "url": "https://books.google.com/books/about/Bird_by_Bird.html?id=rz-PxqmdFkAC",
        "type": "book",
        "note": "Assigned readings and writing practice are in My Path."
      },
      {
        "id": "cw-sound",
        "title": "Steering the Craft",
        "creator": "Ursula K. Le Guin",
        "url": "https://www.ursulakleguin.com/steering-the-craft",
        "type": "book",
        "note": "Assigned readings and writing practice are in My Path."
      }
    ]
  },
  {
    "id": "II",
    "title": "Short Fiction",
    "subtitle": "Character, setting, point of view, dialogue, and endings",
    "description": "Build a story from choices and consequences. Use setting, viewpoint, and speech to shape what the reader can infer.",
    "deliverable": "A revised 1,000–1,500 word short story with feedback and a revision note",
    "resources": [
      {
        "id": "cw-pov",
        "title": "Steering the Craft",
        "creator": "Ursula K. Le Guin",
        "url": "https://www.ursulakleguin.com/steering-the-craft",
        "type": "book",
        "note": "Assigned readings and writing practice are in My Path."
      },
      {
        "id": "cw-wallpaper",
        "title": "The Yellow Wallpaper",
        "creator": "Charlotte Perkins Gilman",
        "url": "https://www.gutenberg.org/ebooks/1952",
        "type": "book",
        "note": "Assigned readings and writing practice are in My Path."
      }
    ]
  },
  {
    "id": "III",
    "title": "Creative Nonfiction",
    "subtitle": "Memory, evidence, scene, and reflection",
    "description": "Turn a remembered event into an essay with a question worth pursuing. Track sources and uncertainty while developing the narrator’s perspective.",
    "deliverable": "A revised 1,000–1,500 word personal essay with a source and memory note",
    "resources": [
      {
        "id": "cw-situation",
        "title": "The Situation and the Story",
        "creator": "Vivian Gornick",
        "url": "https://us.macmillan.com/books/9780374528584/thesituationandthestory/",
        "type": "book",
        "note": "Assigned readings and writing practice are in My Path."
      }
    ]
  },
  {
    "id": "IV",
    "title": "Poetry",
    "subtitle": "Image, line, sound, turns, and form",
    "description": "Draft three poems with different craft aims. Use a concrete image, a change in perspective, and a formal constraint.",
    "deliverable": "Three revised poems with drafts, feedback, and a short craft note",
    "resources": [
      {
        "id": "cw-oliver",
        "title": "A Poetry Handbook",
        "creator": "Mary Oliver",
        "url": "https://search.worldcat.org/search?q=A+Poetry+Handbook+Mary+Oliver",
        "type": "book",
        "note": "Assigned readings and writing practice are in My Path."
      },
      {
        "id": "cw-poems",
        "title": "Poems by Emily Dickinson, Three Series",
        "creator": "Emily Dickinson",
        "url": "https://www.gutenberg.org/ebooks/12242",
        "type": "book",
        "note": "Assigned readings and writing practice are in My Path."
      }
    ]
  },
  {
    "id": "V",
    "title": "Long-Form Narrative",
    "subtitle": "Causality, scene sequence, time, and chapter transitions",
    "description": "Connect a series of scenes through choices, transitions, and changes in pace. Test an outline by drafting a substantial piece of it.",
    "deliverable": "A revised 1,500–2,000 word chapter or linked scene sequence with an outline",
    "resources": [
      {
        "id": "cw-structure",
        "title": "Aspects of the Novel",
        "creator": "E. M. Forster",
        "url": "https://www.gutenberg.org/ebooks/70492",
        "type": "book",
        "note": "Assigned readings and writing practice are in My Path."
      },
      {
        "id": "cw-pace",
        "title": "Steering the Craft",
        "creator": "Ursula K. Le Guin",
        "url": "https://www.ursulakleguin.com/steering-the-craft",
        "type": "book",
        "note": "Assigned readings and writing practice are in My Path."
      }
    ]
  },
  {
    "id": "VI",
    "title": "Revision and Portfolio",
    "subtitle": "Workshop responses, structural revision, line editing, and proofreading",
    "description": "Gather work from three genres and use evidence from readers or a fresh reread to revise it. Document how each piece changed.",
    "deliverable": "A revised fiction, nonfiction, and poetry portfolio with earlier drafts, feedback, and a revision memo",
    "resources": [
      {
        "id": "cw-revision",
        "title": "Steering the Craft",
        "creator": "Ursula K. Le Guin",
        "url": "https://www.ursulakleguin.com/steering-the-craft",
        "type": "book",
        "note": "Assigned readings and writing practice are in My Path."
      },
      {
        "id": "cw-portfolio",
        "title": "Creative Writing Portfolio",
        "creator": "Paideia",
        "type": "exercise",
        "note": "Select a fiction piece, a nonfiction piece, and one or more poems. Save a draft and a revision of each.",
        "instructions": [
          "Create a folder or document for the portfolio. Locate the most recent version and an earlier draft of your fiction, personal essay, and poems.",
          "Label each file or draft with its title and version. Save a short inventory identifying any missing draft, source note, or feedback record."
        ]
      }
    ]
  }
];

const creativeWritingReadings = {
  "cw-sound": [
    "The Sound of Your Writing",
    "Sentence Length and Complex Syntax"
  ],
  "cw-pov": [
    "Point of View and Voice",
    "Changing Point of View"
  ],
  "cw-wallpaper": [
    "Read the complete story. Mark what the narrator notices, what she doubts, and what the reader infers."
  ],
  "cw-situation": [
    "Introduction",
    "The Essay"
  ],
  "cw-poems": [
    "Read Success is counted sweetest, Hope is the thing with feathers, and Because I could not stop for Death. Mark where line endings and punctuation shape the reading."
  ],
  "cw-structure": [
    "The Story",
    "The Plot"
  ],
  "cw-pace": [
    "Crowding and Leaping"
  ],
  "cw-revision": [
    "Revisit the exercise that addresses the largest problem in your draft."
  ],
  "cw-lamott": [
    "Short Assignments",
    "Shitty First Drafts"
  ],
  "cw-oliver": [
    "Some Thoughts on Sound",
    "The Line"
  ]
};

const creativeWritingTopics = [
  [
    "Starting a draft",
    [
      "cw-lamott:1",
      "cw-lamott:2"
    ],
    "Draft one small, concrete moment. On a reread, mark one detail worth keeping and one place to expand."
  ],
  [
    "Sound and rhythm",
    [
      "cw-sound:1",
      "cw-sound:2"
    ],
    "Write a 500-word scene built around a sound. Revise one paragraph using sentence length to change the pace."
  ],
  [
    "Point of view and distance",
    [
      "cw-pov:1",
      "cw-pov:2"
    ],
    "Rewrite a short encounter from two points of view. Note what each narrator can know and what each version leaves out."
  ],
  [
    "Narrator and reader",
    [
      "cw-wallpaper:1"
    ],
    "Draft a story in which the narrator and reader come to different conclusions about the same detail."
  ],
  [
    "Situation, story, and persona",
    [
      "cw-situation:1",
      "cw-situation:2"
    ],
    "Write one remembered event as a scene. Then write what you now think it means. Mark what you remember, what you can verify, and where you are uncertain."
  ],
  [
    "Sound and line in poetry",
    [
      "cw-oliver:1",
      "cw-oliver:2"
    ],
    "Read a short poem aloud twice. Mark a repeated sound and one break that alters meaning."
  ],
  [
    "Line, image, and sound",
    [
      "cw-poems:1"
    ],
    "Draft a short poem around one concrete image. Make two versions with different line breaks and read both aloud."
  ],
  [
    "Story, plot, and causality",
    [
      "cw-structure:1",
      "cw-structure:2"
    ],
    "Outline a chapter as a chain of decisions and consequences. Draft a pivotal scene and summarize the transition into the next one."
  ],
  [
    "Scene and summary",
    [
      "cw-pace:1"
    ],
    "Choose one moment to expand and one interval to compress. Explain how both edits change the chapter’s momentum."
  ],
  [
    "Revision from evidence",
    [
      "cw-revision:1"
    ],
    "Get a reader’s account of where they were engaged or confused, or set the piece aside and reread it cold. Revise structure first, then line-edit one page."
  ],
  [
    "Portfolio and reflection",
    [
      "cw-portfolio"
    ],
    "Write a revision memo that names your most consequential changes and explains what you would work on next."
  ]
];

const creativeWritingAssignments = [
  {
    "id": "a-cw-i",
    "unit": "Part I",
    "track": "Creative Writing",
    "title": "A revised 500-word scene and a note on two sentence-level choices",
    "readings": "Close Reading and the Sentence",
    "words": 500,
    "url": "./creative-writing-degree.html",
    "defaultDone": false
  },
  {
    "id": "a-cw-ii",
    "unit": "Part II",
    "track": "Creative Writing",
    "title": "A revised 1,000–1,500 word short story with feedback and a revision note",
    "readings": "Short Fiction",
    "words": 1000,
    "url": "./creative-writing-degree.html",
    "defaultDone": false
  },
  {
    "id": "a-cw-iii",
    "unit": "Part III",
    "track": "Creative Writing",
    "title": "A revised 1,000–1,500 word personal essay with a source and memory note",
    "readings": "Creative Nonfiction",
    "words": 1000,
    "url": "./creative-writing-degree.html",
    "defaultDone": false
  },
  {
    "id": "a-cw-iv",
    "unit": "Part IV",
    "track": "Creative Writing",
    "title": "Three revised poems with drafts, feedback, and a short craft note",
    "readings": "Poetry",
    "words": 0,
    "url": "./creative-writing-degree.html",
    "defaultDone": false
  },
  {
    "id": "a-cw-v",
    "unit": "Part V",
    "track": "Creative Writing",
    "title": "A revised 1,500–2,000 word chapter or linked scene sequence with an outline",
    "readings": "Long-Form Narrative",
    "words": 1500,
    "url": "./creative-writing-degree.html",
    "defaultDone": false
  },
  {
    "id": "a-cw-vi",
    "unit": "Part VI",
    "track": "Creative Writing",
    "title": "A revised fiction, nonfiction, and poetry portfolio with earlier drafts, feedback, and a revision memo",
    "readings": "Revision and Portfolio",
    "words": 0,
    "url": "./creative-writing-degree.html",
    "defaultDone": false
  }
];
