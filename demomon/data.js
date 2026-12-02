window.DM = {
  "rules": {
    "spawnLevel": "Base level = 2 + 1 per 15 m from the village, clamped 2 to 12. Tall grass adds +2.",
    "retune": "When the fight starts: max(base, lead level - 1 + 0..2). No cap.",
    "population": [
      5,
      7
    ],
    "respawnSec": 12,
    "hiddenGrass": 0.06,
    "shiny": 0.0001,
    "shinyBoost": 0.1,
    "trainerRevivesMin": 10,
    "coinsWild": 2,
    "coinsTrainer": 10,
    "packWild": 0.1,
    "packTrainer": 0.35,
    "run": 0.8,
    "cooldown": "(1.2 s + 0.009 x power) x 2",
    "foeClock": [
      6.2,
      7.6
    ],
    "crit": [
      0.0625,
      1.5
    ],
    "stab": 1.5,
    "roll": [
      0.85,
      1.0
    ],
    "wildMods": "In wild fights your hits x1.4, theirs x0.4. First three fights before your first win: foe damage 30% and slower swings. Home ground +20%.",
    "damage": "floor(((2 x level / 5 + 2) x power x ATK / DEF) / 50) + 2, then x resonance x type x crit, x 0.85 to 1.00, min 1 unless immune.",
    "stat": "floor(2 x base x level / 100) + 5 (ATK, DEF, SPD). HP has its own formula, rounded to the nearest 5.",
    "xpGain": "floor(XP yield x foe level / 6), x1.5 for trainers. Party 20%, farm 5%, duo helper half.",
    "xpNeed": "floor(hook x (30 + 9 x level^1.85)), hook = 0.45 + 0.07 x level for Lv 1 to 7, else 1.",
    "catchStart": "min(0.95, catch rate x status (asleep 1.6, other 1.25, none 1) x HP factor (0.30 full to 1.15 at 0) + 0.05). Possessor +0.25, cap 0.95.",
    "catchFinal": "min(0.98, start x 0.35 / 0.80 / 1.35 / 2.20 for 0 to 3 good pulls, +0.25 if all three).",
    "pullMult": [
      0.35,
      0.8,
      1.35,
      2.2
    ]
  },
  "types": {
    "infernal": "#FF2FA8",
    "abyssal": "#3FE0FF",
    "fungal": "#2F8F5B",
    "arc": "#9BFBFB",
    "spectral": "#E8D9FF",
    "occult": "#6B3FA0",
    "chaos": "#FF3B4E",
    "divine": "#FFB6DE",
    "void": "#3404CB",
    "primal": "#D9B9A6"
  },
  "typeOrder": [
    "infernal",
    "abyssal",
    "fungal",
    "arc",
    "spectral",
    "occult",
    "chaos",
    "divine",
    "void",
    "primal"
  ],
  "chart": {
    "infernal": {
      "infernal": 0.5,
      "abyssal": 0.5,
      "fungal": 2,
      "occult": 2,
      "divine": 0.5
    },
    "abyssal": {
      "infernal": 2,
      "abyssal": 0.5,
      "fungal": 0.5,
      "arc": 0.5,
      "primal": 2
    },
    "fungal": {
      "infernal": 0.5,
      "abyssal": 2,
      "fungal": 0.5,
      "void": 0.5,
      "primal": 2
    },
    "arc": {
      "abyssal": 2,
      "fungal": 0.5,
      "arc": 0.5,
      "spectral": 2,
      "void": 0
    },
    "spectral": {
      "spectral": 2,
      "occult": 2,
      "divine": 0.5,
      "primal": 0
    },
    "occult": {
      "arc": 2,
      "occult": 0.5,
      "chaos": 0.5,
      "divine": 2
    },
    "chaos": {
      "chaos": 0.5,
      "divine": 2,
      "void": 0.5,
      "primal": 2
    },
    "divine": {
      "infernal": 2,
      "occult": 0.5,
      "chaos": 2,
      "divine": 0.5,
      "void": 2
    },
    "void": {
      "arc": 2,
      "spectral": 2,
      "divine": 0.5,
      "void": 0
    },
    "primal": {
      "infernal": 0.5,
      "arc": 2,
      "spectral": 0,
      "chaos": 0.5,
      "void": 2
    }
  },
  "statuses": [
    [
      "Burned",
      "ATK x1/2, chip 1/8 max HP each foe swing",
      "No timer found",
      "Shrine only (Hot Sauce doesn't)"
    ],
    [
      "Spored",
      "Chip 1/8 max HP, no stat cut",
      "No timer found",
      "Shrine only"
    ],
    [
      "Shocked",
      "SPD x1/2, 25% chance to skip a strike",
      "No timer found",
      "Shrine only"
    ],
    [
      "Asleep",
      "Skips strikes",
      "1 to 3 actions",
      "Wakes on its own, or shrine"
    ],
    [
      "Hexed",
      "DEF x1/2, chip 1/16 max HP",
      "No timer found",
      "Shrine only"
    ]
  ],
  "habitats": [
    {
      "id": "shore",
      "slots": 8,
      "center": 4,
      "cap": 6
    },
    {
      "id": "hills",
      "slots": 8,
      "center": 5,
      "cap": 7
    },
    {
      "id": "slopes",
      "slots": 6,
      "center": 5,
      "cap": 6
    },
    {
      "id": "wood",
      "slots": 8,
      "center": 5,
      "cap": 7
    },
    {
      "id": "labpoint",
      "slots": 6,
      "center": 4,
      "cap": 5
    }
  ],
  "items": [
    {
      "name": "Spectral Charge",
      "use": "Fires the Spectral Cannon and starts the three-pull seal.",
      "start": 5,
      "get": "Shrine restocks to at least 5. Wild loot."
    },
    {
      "name": "Hot Sauce",
      "use": "Heals 20 HP in battle. Does not cure status.",
      "start": 3,
      "get": "Shrine restocks to at least 3. Wild loot."
    },
    {
      "name": "Pentacoins",
      "use": "Buy packs in the Market.",
      "start": 0,
      "get": "2 per wild win, 10 per trainer win, quests, loot."
    },
    {
      "name": "Card packs",
      "use": "Open for a demon from the pack's type path (or the island pool) and a rarity. Starters are never in packs.",
      "start": 0,
      "get": "10% per wild win, 35% per trainer win, wild loot, bounties (a common pack 10 min later), Market."
    }
  ],
  "shop": [
    [
      "Starter Edition pack (Miregill, Fritzel, Brimkin or Thornling path)",
      100
    ],
    [
      "Isles 1 Booster",
      50
    ]
  ],
  "demons": [
    {
      "id": "embrimp",
      "no": 1,
      "name": "Brimkin",
      "types": [
        "infernal"
      ],
      "base": [
        40,
        52,
        43,
        65
      ],
      "bst": 200,
      "vice": "wrath",
      "up": "atk",
      "down": "spa",
      "xp": 62,
      "catch": 0.45,
      "starter": 1,
      "evoFrom": "",
      "evoInto": "brimbrawl",
      "evoLv": 16,
      "moves": [
        [
          1,
          "Claw"
        ],
        [
          1,
          "Ember"
        ],
        [
          5,
          "Devil Leer"
        ],
        [
          8,
          "Hellspark"
        ]
      ],
      "habitats": [],
      "dex": "Born in a lava vent. Fights harder when someone's watching. The grin stays on while its cracks go white-hot.",
      "art": "/demomon/assets/card-brimkin.webp",
      "big": "assets/card-brimkin.webp"
    },
    {
      "id": "brimbrawl",
      "no": 2,
      "name": "Brimbrawl",
      "types": [
        "infernal",
        "primal"
      ],
      "base": [
        60,
        72,
        55,
        80
      ],
      "bst": 267,
      "vice": "wrath",
      "up": "atk",
      "down": "spa",
      "xp": 142,
      "catch": 0.2,
      "starter": 0,
      "evoFrom": "embrimp",
      "evoInto": "",
      "evoLv": 16,
      "moves": [
        [
          1,
          "Claw"
        ],
        [
          1,
          "Ember"
        ],
        [
          5,
          "Devil Leer"
        ],
        [
          8,
          "Hellspark"
        ],
        [
          16,
          "Frenzy"
        ]
      ],
      "habitats": [],
      "dex": "Brimkin grown into its fists. It wraps them in its own fire and swings first."
    },
    {
      "id": "drowlet",
      "no": 3,
      "name": "Miregill",
      "types": [
        "abyssal"
      ],
      "base": [
        45,
        48,
        55,
        50
      ],
      "bst": 198,
      "vice": "sloth",
      "up": "def",
      "down": "spd",
      "xp": 63,
      "catch": 0.45,
      "starter": 1,
      "evoFrom": "",
      "evoInto": "miresnap",
      "evoLv": 16,
      "moves": [
        [
          1,
          "Bite"
        ],
        [
          1,
          "Brine Jet"
        ],
        [
          5,
          "Abyss Gaze"
        ],
        [
          8,
          "Undertow"
        ]
      ],
      "habitats": [],
      "dex": "A drowned little monk. Carries its own puddle of deep sea and hums dirges in it.",
      "art": "/demomon/assets/card-miregill.webp",
      "big": "assets/card-miregill.webp"
    },
    {
      "id": "miresnap",
      "no": 4,
      "name": "Miresnap",
      "types": [
        "abyssal",
        "void"
      ],
      "base": [
        65,
        66,
        68,
        60
      ],
      "bst": 259,
      "vice": "spite",
      "up": "atk",
      "down": "hp",
      "xp": 142,
      "catch": 0.2,
      "starter": 0,
      "evoFrom": "drowlet",
      "evoInto": "",
      "evoLv": 16,
      "moves": [
        [
          1,
          "Bite"
        ],
        [
          1,
          "Brine Jet"
        ],
        [
          5,
          "Abyss Gaze"
        ],
        [
          8,
          "Undertow"
        ],
        [
          16,
          "Curse"
        ]
      ],
      "habitats": [],
      "dex": "It stands up out of the tide pool on its hind legs, and every tooth is a needle."
    },
    {
      "id": "thornkin",
      "no": 5,
      "name": "Thornling",
      "types": [
        "fungal",
        "primal"
      ],
      "base": [
        45,
        49,
        49,
        45
      ],
      "bst": 188,
      "vice": "spite",
      "up": "atk",
      "down": "hp",
      "xp": 64,
      "catch": 0.45,
      "starter": 1,
      "evoFrom": "",
      "evoInto": "thorncrown",
      "evoLv": 16,
      "moves": [
        [
          1,
          "Tackle"
        ],
        [
          1,
          "Thorn Lash"
        ],
        [
          5,
          "Spore Cloud"
        ],
        [
          8,
          "Bramble Crush"
        ]
      ],
      "habitats": [],
      "dex": "Hears everything the mycelium whispers. Waves at everyone. Never blinks.",
      "art": "/demomon/assets/card-thornling.webp",
      "big": "assets/card-thornling.webp"
    },
    {
      "id": "thorncrown",
      "no": 6,
      "name": "Thorncrown",
      "types": [
        "fungal",
        "divine"
      ],
      "base": [
        60,
        64,
        64,
        58
      ],
      "bst": 246,
      "vice": "pride",
      "up": "spa",
      "down": "spd",
      "xp": 142,
      "catch": 0.2,
      "starter": 0,
      "evoFrom": "thornkin",
      "evoInto": "",
      "evoLv": 16,
      "moves": [
        [
          1,
          "Tackle"
        ],
        [
          1,
          "Thorn Lash"
        ],
        [
          5,
          "Spore Cloud"
        ],
        [
          8,
          "Bramble Crush"
        ],
        [
          16,
          "Smite"
        ]
      ],
      "habitats": [],
      "dex": "Thornling on stilts with a crown of antlers. The forest goes quiet when it walks."
    },
    {
      "id": "voltrix",
      "no": 7,
      "name": "Fritzel",
      "types": [
        "arc"
      ],
      "base": [
        35,
        55,
        40,
        80
      ],
      "bst": 210,
      "vice": "envy",
      "up": "spd",
      "down": "hp",
      "xp": 64,
      "catch": 0.45,
      "starter": 1,
      "evoFrom": "",
      "evoInto": "fraywire",
      "evoLv": 16,
      "moves": [
        [
          1,
          "Claw"
        ],
        [
          1,
          "Static Nip"
        ],
        [
          5,
          "Hex Bolt"
        ],
        [
          8,
          "Volt Pounce"
        ]
      ],
      "habitats": [],
      "dex": "A ball of live TV static in a rubber skin. Glitches between poses. Chews cables.",
      "art": "/demomon/assets/card-fritzel.webp",
      "big": "assets/card-fritzel.webp"
    },
    {
      "id": "fraywire",
      "no": 8,
      "name": "Fraywire",
      "types": [
        "arc",
        "occult"
      ],
      "base": [
        55,
        76,
        52,
        96
      ],
      "bst": 279,
      "vice": "deceit",
      "up": "spa",
      "down": "atk",
      "xp": 142,
      "catch": 0.2,
      "starter": 0,
      "evoFrom": "voltrix",
      "evoInto": "",
      "evoLv": 16,
      "moves": [
        [
          1,
          "Claw"
        ],
        [
          1,
          "Static Nip"
        ],
        [
          5,
          "Hex Bolt"
        ],
        [
          8,
          "Volt Pounce"
        ],
        [
          16,
          "Bone Rattle"
        ]
      ],
      "habitats": [],
      "dex": "Fritzel after it chewed through the mains. The static on its chest shows you things you didn't ask about."
    },
    {
      "id": "batling",
      "no": 9,
      "name": "Swoopimp",
      "types": [
        "spectral",
        "void"
      ],
      "base": [
        30,
        40,
        35,
        70
      ],
      "bst": 175,
      "vice": "deceit",
      "up": "spa",
      "down": "atk",
      "xp": 45,
      "catch": 0.7,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Bite"
        ],
        [
          1,
          "Shadow Nip"
        ],
        [
          4,
          "Grave Wail"
        ]
      ],
      "habitats": [
        {
          "h": "shore",
          "w": 1,
          "cap": 6
        },
        {
          "h": "hills",
          "w": 1,
          "cap": 7
        },
        {
          "h": "slopes",
          "w": 1,
          "cap": 6
        }
      ],
      "dex": "One eye, two grudges. Hangs under bridges at dusk.",
      "art": "/demomon/assets/card-swoopimp.webp",
      "big": "assets/card-swoopimp.webp"
    },
    {
      "id": "skulkit",
      "no": 10,
      "name": "Chainimp",
      "types": [
        "occult"
      ],
      "base": [
        40,
        46,
        45,
        55
      ],
      "bst": 186,
      "vice": "greed",
      "up": "atk",
      "down": "def",
      "xp": 50,
      "catch": 0.6,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Claw"
        ],
        [
          1,
          "Bone Rattle"
        ],
        [
          4,
          "Curse"
        ]
      ],
      "habitats": [
        {
          "h": "shore",
          "w": 1,
          "cap": 6
        },
        {
          "h": "wood",
          "w": 1,
          "cap": 7
        },
        {
          "h": "hills",
          "w": 1,
          "cap": 7
        }
      ],
      "dex": "Wears the skull of something bigger. Nobody asks what.",
      "art": "/demomon/assets/card-chainimp.webp",
      "big": "assets/card-chainimp.webp"
    },
    {
      "id": "hexhog",
      "no": 11,
      "name": "Sandhop",
      "types": [
        "infernal",
        "chaos"
      ],
      "base": [
        55,
        60,
        55,
        35
      ],
      "bst": 205,
      "vice": "gluttony",
      "up": "hp",
      "down": "spd",
      "xp": 80,
      "catch": 0.3,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Tackle"
        ],
        [
          1,
          "Ember"
        ],
        [
          4,
          "Frenzy"
        ],
        [
          6,
          "Rune Charge"
        ]
      ],
      "habitats": [
        {
          "h": "slopes",
          "w": 2,
          "cap": 6
        }
      ],
      "dex": "Its runes glow hotter the angrier it gets. They are always glowing.",
      "art": "/demomon/assets/card-sandhop.webp",
      "big": "assets/card-sandhop.webp"
    },
    {
      "id": "haloth",
      "no": 12,
      "name": "Emptycoat",
      "types": [
        "divine"
      ],
      "base": [
        40,
        50,
        48,
        60
      ],
      "bst": 198,
      "vice": "pride",
      "up": "spa",
      "down": "spd",
      "xp": 70,
      "catch": 0.5,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Claw"
        ],
        [
          1,
          "Smite"
        ],
        [
          4,
          "Grave Wail"
        ]
      ],
      "habitats": [
        {
          "h": "wood",
          "w": 1,
          "cap": 7
        },
        {
          "h": "hills",
          "w": 1,
          "cap": 7
        }
      ],
      "dex": "Fell out of a halo nobody misses. It still thinks it's holy.",
      "art": "/demomon/assets/card-emptycoat.webp",
      "big": "assets/card-emptycoat.webp"
    },
    {
      "id": "hermitch",
      "no": 13,
      "name": "Hermitch",
      "types": [
        "abyssal"
      ],
      "base": [
        50,
        38,
        62,
        30
      ],
      "bst": 180,
      "vice": "sloth",
      "up": "def",
      "down": "spd",
      "xp": 58,
      "catch": 0.55,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Tackle"
        ],
        [
          1,
          "Brine Jet"
        ],
        [
          4,
          "Curse"
        ]
      ],
      "habitats": [
        {
          "h": "shore",
          "w": 2,
          "cap": 6
        }
      ],
      "dex": "A hermit crab that moved into a cursed conch. The lantern on its stalk lures swimmers out past the reef.",
      "art": "/demomon/assets/card-hermitch.webp",
      "big": "assets/card-hermitch.webp"
    },
    {
      "id": "specimite",
      "no": 14,
      "name": "Specimite",
      "types": [
        "occult"
      ],
      "base": [
        35,
        52,
        40,
        58
      ],
      "bst": 185,
      "vice": "vanity",
      "up": "spd",
      "down": "atk",
      "xp": 55,
      "catch": 0.6,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Bite"
        ],
        [
          1,
          "Bone Rattle"
        ],
        [
          4,
          "Frenzy"
        ]
      ],
      "habitats": [
        {
          "h": "labpoint",
          "w": 1,
          "cap": 5
        },
        {
          "h": "wood",
          "w": 1,
          "cap": 7
        }
      ],
      "dex": "A lab sample that ate its label. It still carries its jar around, in case anyone wants to put it back.",
      "art": "/demomon/assets/card-specimite.webp",
      "big": "assets/card-specimite.webp"
    },
    {
      "id": "needlimp",
      "no": 15,
      "name": "Needlimp",
      "types": [
        "occult",
        "void"
      ],
      "base": [
        30,
        54,
        34,
        72
      ],
      "bst": 190,
      "vice": "spite",
      "up": "atk",
      "down": "hp",
      "xp": 52,
      "catch": 0.6,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Bite"
        ],
        [
          1,
          "Bone Rattle"
        ],
        [
          4,
          "Curse"
        ]
      ],
      "habitats": [
        {
          "h": "labpoint",
          "w": 1,
          "cap": 5
        }
      ],
      "dex": "The lab's intro imp. Its tail is a syringe and it never says what's in it.",
      "art": "/demomon/assets/card-needlimp.webp",
      "big": "assets/card-needlimp.webp"
    },
    {
      "id": "rivetick",
      "no": 16,
      "name": "Rivetick",
      "types": [
        "arc",
        "primal"
      ],
      "base": [
        35,
        44,
        64,
        40
      ],
      "bst": 183,
      "vice": "greed",
      "up": "atk",
      "down": "def",
      "xp": 54,
      "catch": 0.65,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Tackle"
        ],
        [
          1,
          "Static Nip"
        ],
        [
          4,
          "Hex Bolt"
        ]
      ],
      "habitats": [
        {
          "h": "labpoint",
          "w": 2,
          "cap": 5
        }
      ],
      "dex": "A riveted tick from the lab vents. One cyan eye, always counting."
    },
    {
      "id": "sparkroach",
      "no": 17,
      "name": "Sparkroach",
      "types": [
        "arc"
      ],
      "base": [
        30,
        46,
        38,
        78
      ],
      "bst": 192,
      "vice": "gluttony",
      "up": "hp",
      "down": "spd",
      "xp": 50,
      "catch": 0.7,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Bite"
        ],
        [
          1,
          "Static Nip"
        ],
        [
          4,
          "Volt Pounce"
        ]
      ],
      "habitats": [
        {
          "h": "labpoint",
          "w": 2,
          "cap": 5
        }
      ],
      "dex": "Lives in the lab's wiring. The sparks on its antennae are the only lights left on."
    },
    {
      "id": "flotsoul",
      "no": 18,
      "name": "Flotsoul",
      "types": [
        "abyssal",
        "spectral"
      ],
      "base": [
        45,
        40,
        50,
        44
      ],
      "bst": 179,
      "vice": "envy",
      "up": "spd",
      "down": "hp",
      "xp": 60,
      "catch": 0.5,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Tackle"
        ],
        [
          1,
          "Brine Jet"
        ],
        [
          4,
          "Grave Wail"
        ]
      ],
      "habitats": [
        {
          "h": "shore",
          "w": 2,
          "cap": 6
        }
      ],
      "dex": "A drowned spirit caught in a fishing float. It drifts in with the tide and won't leave."
    },
    {
      "id": "gullgrim",
      "no": 19,
      "name": "Gullgrim",
      "types": [
        "spectral",
        "chaos"
      ],
      "base": [
        50,
        56,
        42,
        58
      ],
      "bst": 206,
      "vice": "greed",
      "up": "atk",
      "down": "def",
      "xp": 66,
      "catch": 0.45,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Bite"
        ],
        [
          1,
          "Shadow Nip"
        ],
        [
          4,
          "Frenzy"
        ]
      ],
      "habitats": [
        {
          "h": "shore",
          "w": 1,
          "cap": 6
        }
      ],
      "dex": "Steals charms off the dead and wears them. Grumpy about all of it.",
      "art": "/demomon/assets/card-gullgrim.webp",
      "big": "assets/card-gullgrim.webp"
    },
    {
      "id": "maggling",
      "no": 20,
      "name": "Maggling",
      "types": [
        "fungal"
      ],
      "base": [
        40,
        34,
        46,
        30
      ],
      "bst": 150,
      "vice": "gluttony",
      "up": "hp",
      "down": "spd",
      "xp": 44,
      "catch": 0.75,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Tackle"
        ],
        [
          1,
          "Spore Cloud"
        ],
        [
          4,
          "Thorn Lash"
        ]
      ],
      "habitats": [
        {
          "h": "wood",
          "w": 2,
          "cap": 7
        }
      ],
      "dex": "A grub that never hatched into anything. It is fine with that."
    },
    {
      "id": "nibblit",
      "no": 21,
      "name": "Nibblit",
      "types": [
        "primal",
        "occult"
      ],
      "base": [
        30,
        44,
        34,
        72
      ],
      "bst": 180,
      "vice": "deceit",
      "up": "spa",
      "down": "atk",
      "xp": 46,
      "catch": 0.7,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Bite"
        ],
        [
          1,
          "Claw"
        ],
        [
          4,
          "Curse"
        ]
      ],
      "habitats": [
        {
          "h": "hills",
          "w": 2,
          "cap": 7
        }
      ],
      "dex": "Chews through lab cables for the taste. The tail is the only part that glows."
    },
    {
      "id": "nutnoggin",
      "no": 22,
      "name": "Nutnoggin",
      "types": [
        "fungal",
        "void"
      ],
      "base": [
        40,
        42,
        48,
        40
      ],
      "bst": 170,
      "vice": "pride",
      "up": "spa",
      "down": "spd",
      "xp": 52,
      "catch": 0.6,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Tackle"
        ],
        [
          1,
          "Thorn Lash"
        ],
        [
          4,
          "Abyss Gaze"
        ]
      ],
      "habitats": [
        {
          "h": "wood",
          "w": 2,
          "cap": 7
        }
      ],
      "dex": "A root that walked off. The leaves on its head point at whoever is lying."
    },
    {
      "id": "stoopowl",
      "no": 23,
      "name": "Stoopowl",
      "types": [
        "spectral",
        "occult"
      ],
      "base": [
        45,
        50,
        44,
        56
      ],
      "bst": 195,
      "vice": "sloth",
      "up": "def",
      "down": "spd",
      "xp": 60,
      "catch": 0.55,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Claw"
        ],
        [
          1,
          "Shadow Nip"
        ],
        [
          4,
          "Devil Leer"
        ]
      ],
      "habitats": [
        {
          "h": "wood",
          "w": 1,
          "cap": 7
        },
        {
          "h": "hills",
          "w": 1,
          "cap": 7
        }
      ],
      "dex": "Stares from porch rails all night. If it blinks first, you were never there.",
      "art": "/demomon/assets/card-stoopowl.webp",
      "big": "assets/card-stoopowl.webp"
    },
    {
      "id": "teethlet",
      "no": 24,
      "name": "Teethlet",
      "types": [
        "chaos",
        "primal"
      ],
      "base": [
        55,
        58,
        60,
        22
      ],
      "bst": 195,
      "vice": "gluttony",
      "up": "hp",
      "down": "spd",
      "xp": 70,
      "catch": 0.4,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Bite"
        ],
        [
          1,
          "Frenzy"
        ],
        [
          5,
          "Rune Charge"
        ]
      ],
      "habitats": [
        {
          "h": "slopes",
          "w": 2,
          "cap": 6
        }
      ],
      "dex": "A rock with a mouth where the cracks meet. Hikers sit on it once.",
      "art": "/demomon/assets/card-teethlet.webp",
      "big": "assets/card-teethlet.webp"
    },
    {
      "id": "armlet",
      "no": 25,
      "name": "Armlet",
      "types": [
        "chaos",
        "primal"
      ],
      "base": [
        50,
        60,
        45,
        72
      ],
      "bst": 227,
      "vice": "spite*",
      "up": "atk",
      "down": "hp",
      "xp": 90,
      "catch": 0.35,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Claw"
        ],
        [
          1,
          "Bite"
        ],
        [
          5,
          "Frenzy"
        ]
      ],
      "habitats": [],
      "dex": "What a Teethlet grows when it chews long enough. It walks on its fingers and its grin runs the length of the arm.",
      "art": "/demomon/assets/tok-armlet.webp",
      "big": "assets/scene-armlet.webp"
    },
    {
      "id": "anchorback",
      "no": 26,
      "name": "Anchorback",
      "types": [
        "abyssal",
        "chaos"
      ],
      "base": [
        60,
        52,
        70,
        24
      ],
      "bst": 206,
      "vice": "wrath",
      "up": "atk",
      "down": "spa",
      "xp": 74,
      "catch": 0.35,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Tackle"
        ],
        [
          1,
          "Brine Jet"
        ],
        [
          5,
          "Undertow"
        ]
      ],
      "habitats": [
        {
          "h": "shore",
          "w": 1,
          "cap": 6
        }
      ],
      "dex": "Drags itself up the beach at low tide. The shell cracks glow when it's hungry.",
      "art": "/demomon/assets/card-anchorback.webp",
      "big": "assets/card-anchorback.webp"
    },
    {
      "id": "geckindle",
      "no": 27,
      "name": "Geckindle",
      "types": [
        "infernal"
      ],
      "base": [
        35,
        50,
        36,
        70
      ],
      "bst": 191,
      "vice": "vanity",
      "up": "spd",
      "down": "atk",
      "xp": 52,
      "catch": 0.6,
      "starter": 0,
      "evoFrom": "",
      "evoInto": "",
      "evoLv": 0,
      "moves": [
        [
          1,
          "Claw"
        ],
        [
          1,
          "Ember"
        ],
        [
          4,
          "Devil Leer"
        ]
      ],
      "habitats": [
        {
          "h": "hills",
          "w": 2,
          "cap": 7
        },
        {
          "h": "slopes",
          "w": 1,
          "cap": 6
        }
      ],
      "dex": "Its spots are embers. Touch one and it decides who you are.",
      "art": "/demomon/assets/card-geckindle.webp",
      "big": "assets/card-geckindle.webp"
    }
  ],
  "tagline": {
    "embrimp": "Plays to the crowd.",
    "drowlet": "Sings you under.",
    "thornkin": "Waves. Never blinks.",
    "voltrix": "Always moves first.",
    "specimite": "Ate its own label.",
    "teethlet": "Don't sit on it."
  }
};
