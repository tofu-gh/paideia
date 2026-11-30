// Shared by the hub and the Creative Writing track.
const creativeWritingModules = [
  {
    "id": "I",
    "title": "Close Reading and the Sentence",
    "subtitle": "Sound, rhythm, and concrete detail",
    "description": "Sound, rhythm, and concrete detail.",
    "deliverable": "A 500-word scene and a brief account of two sentence-level choices",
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
    "title": "Fiction and Point of View",
    "subtitle": "Character, perspective, and distance",
    "description": "Character, perspective, and distance.",
    "deliverable": "A 1,000-word short story draft",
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
    "subtitle": "Memory, evidence, and the narrator on the page",
    "description": "Memory, evidence, and the narrator on the page.",
    "deliverable": "A 1,000-word personal essay with a source and memory note",
    "resources": [
      {
        "id": "cw-situation",
        "title": "The Situation and the Story",
        "creator": "Vivian Gornick",
        "url": "https://search.worldcat.org/search?q=The+Situation+and+the+Story+Vivian+Gornick",
        "type": "book",
        "note": "Assigned readings and writing practice are in My Path."
      }
    ]
  },
  {
    "id": "IV",
    "title": "Poetry",
    "subtitle": "Image, line, and form",
    "description": "Image, line, and form.",
    "deliverable": "A portfolio of three revised poems with a short craft note",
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
    "subtitle": "Scene, summary, and chapter structure",
    "description": "Scene, summary, and chapter structure.",
    "deliverable": "A chapter outline and a 1,500-word chapter or sequence of linked scenes",
    "resources": [
      {
        "id": "cw-structure",
        "title": "Aspects of the Novel",
        "creator": "E. M. Forster",
        "url": "https://search.worldcat.org/search?q=Aspects+of+the+Novel+E+M+Forster",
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
    "subtitle": "Feedback, structural revision, and line editing",
    "description": "Feedback, structural revision, and line editing.",
    "deliverable": "A revised portfolio with earlier drafts and a revision memo",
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
        "note": "Select a fiction piece, a nonfiction piece, and one or more poems. Save a draft and a revision of each."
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
    "title": "A 500-word scene and a brief account of two sentence-level choices",
    "readings": "Close Reading and the Sentence",
    "words": 500,
    "url": "./creative-writing-degree.html",
    "defaultDone": false
  },
  {
    "id": "a-cw-ii",
    "unit": "Part II",
    "track": "Creative Writing",
    "title": "A 1,000-word short story draft",
    "readings": "Fiction and Point of View",
    "words": 1000,
    "url": "./creative-writing-degree.html",
    "defaultDone": false
  },
  {
    "id": "a-cw-iii",
    "unit": "Part III",
    "track": "Creative Writing",
    "title": "A 1,000-word personal essay with a source and memory note",
    "readings": "Creative Nonfiction",
    "words": 1000,
    "url": "./creative-writing-degree.html",
    "defaultDone": false
  },
  {
    "id": "a-cw-iv",
    "unit": "Part IV",
    "track": "Creative Writing",
    "title": "A portfolio of three revised poems with a short craft note",
    "readings": "Poetry",
    "words": 0,
    "url": "./creative-writing-degree.html",
    "defaultDone": false
  },
  {
    "id": "a-cw-v",
    "unit": "Part V",
    "track": "Creative Writing",
    "title": "A chapter outline and a 1,500-word chapter or sequence of linked scenes",
    "readings": "Long-Form Narrative",
    "words": 1500,
    "url": "./creative-writing-degree.html",
    "defaultDone": false
  },
  {
    "id": "a-cw-vi",
    "unit": "Part VI",
    "track": "Creative Writing",
    "title": "A revised portfolio with earlier drafts and a revision memo",
    "readings": "Revision and Portfolio",
    "words": 0,
    "url": "./creative-writing-degree.html",
    "defaultDone": false
  }
];
