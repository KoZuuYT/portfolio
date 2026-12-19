const SPRITE={cell:400,cols:8};
const MODELS=[
 {
  "slug": "sebosum",
  "name": "Sebosum",
  "category": "creature",
  "note": "",
  "cubes": 50,
  "texture": "256×256",
  "totalAnimations": 14,
  "animations": [
   {
    "id": "idle",
    "label": "Idle",
    "frames": 64,
    "length": 4,
    "loop": true
   },
   {
    "id": "walk",
    "label": "Walk",
    "frames": 22,
    "length": 1.2,
    "loop": true
   },
   {
    "id": "run",
    "label": "Run",
    "frames": 13,
    "length": 0.7,
    "loop": true
   },
   {
    "id": "attack_punch",
    "label": "Punch",
    "frames": 21,
    "length": 1.1,
    "loop": false
   },
   {
    "id": "attack_smash",
    "label": "Smash",
    "frames": 28,
    "length": 1.5,
    "loop": false
   },
   {
    "id": "attack_neck",
    "label": "Neck attack",
    "frames": 26,
    "length": 1.4,
    "loop": false
   },
   {
    "id": "skill_sit_slam",
    "label": "Sit slam",
    "frames": 46,
    "length": 2.5,
    "loop": false
   },
   {
    "id": "skill_tongue_lash",
    "label": "Tongue lash",
    "frames": 41,
    "length": 2.2,
    "loop": false
   },
   {
    "id": "skill_dance",
    "label": "Dance",
    "frames": 64,
    "length": 4,
    "loop": true
   },
   {
    "id": "skill_greasy_start",
    "label": "Greasy dash (start)",
    "frames": 32,
    "length": 1.7,
    "loop": false
   },
   {
    "id": "skill_greasy_run",
    "label": "Greasy dash",
    "frames": 16,
    "length": 0.9,
    "loop": true
   },
   {
    "id": "skill_breakdance_start",
    "label": "Breakdance (start)",
    "frames": 17,
    "length": 0.9,
    "loop": false
   },
   {
    "id": "skill_breakdance_spin",
    "label": "Breakdance spin",
    "frames": 14,
    "length": 0.8,
    "loop": true
   },
   {
    "id": "skill_breakdance_end",
    "label": "Breakdance (end)",
    "frames": 24,
    "length": 1.3,
    "loop": false
   }
  ]
 },
 {
  "slug": "diamondhead",
  "name": "Diamondhead",
  "category": "player",
  "note": "Fan art of a Ben 10 character",
  "cubes": 217,
  "texture": "256×256",
  "totalAnimations": 90,
  "animations": [
   {
    "id": "idle",
    "label": "Idle",
    "frames": 58,
    "length": 3.2,
    "loop": true
   },
   {
    "id": "walk",
    "label": "Walk",
    "frames": 22,
    "length": 1.2,
    "loop": true
   },
   {
    "id": "run",
    "label": "Run",
    "frames": 12,
    "length": 0.66,
    "loop": true
   },
   {
    "id": "punch3",
    "label": "Punch combo",
    "frames": 20,
    "length": 1.05,
    "loop": false
   },
   {
    "id": "heavy_punch",
    "label": "Heavy punch",
    "frames": 30,
    "length": 1.6,
    "loop": false
   },
   {
    "id": "shard_throw",
    "label": "Shard throw",
    "frames": 15,
    "length": 0.8,
    "loop": false
   },
   {
    "id": "blade_form",
    "label": "Blade form",
    "frames": 12,
    "length": 0.6,
    "loop": false
   },
   {
    "id": "blade_slash3",
    "label": "Blade slash",
    "frames": 18,
    "length": 0.95,
    "loop": false
   },
   {
    "id": "mace_form",
    "label": "Mace form",
    "frames": 14,
    "length": 0.7,
    "loop": false
   },
   {
    "id": "mace_smash",
    "label": "Mace smash",
    "frames": 24,
    "length": 1.3,
    "loop": false
   },
   {
    "id": "spike_form",
    "label": "Spike form",
    "frames": 9,
    "length": 0.45,
    "loop": false
   },
   {
    "id": "ground_spikes",
    "label": "Ground spikes",
    "frames": 24,
    "length": 1.3,
    "loop": false
   }
  ]
 },
 {
  "slug": "fourarms",
  "name": "Four Arms",
  "category": "player",
  "note": "Fan art of a Ben 10 character",
  "cubes": 103,
  "texture": "256×256",
  "totalAnimations": 33,
  "animations": [
   {
    "id": "idle",
    "label": "Idle",
    "frames": 58,
    "length": 3.2,
    "loop": true
   },
   {
    "id": "walk",
    "label": "Walk",
    "frames": 22,
    "length": 1.2,
    "loop": true
   },
   {
    "id": "run",
    "label": "Run",
    "frames": 13,
    "length": 0.72,
    "loop": true
   },
   {
    "id": "punch3",
    "label": "Punch combo",
    "frames": 21,
    "length": 1.1,
    "loop": false
   },
   {
    "id": "heavy_punch",
    "label": "Heavy punch",
    "frames": 30,
    "length": 1.6,
    "loop": false
   },
   {
    "id": "mega_punch",
    "label": "Mega punch",
    "frames": 38,
    "length": 2.05,
    "loop": false
   },
   {
    "id": "clap_wave",
    "label": "Clap shockwave",
    "frames": 33,
    "length": 1.75,
    "loop": false
   },
   {
    "id": "charge_smash",
    "label": "Charge smash",
    "frames": 64,
    "length": 3.8,
    "loop": false
   },
   {
    "id": "rock_pull",
    "label": "Rock pull",
    "frames": 35,
    "length": 1.9,
    "loop": false
   },
   {
    "id": "rock_throw",
    "label": "Rock throw",
    "frames": 27,
    "length": 1.45,
    "loop": false
   },
   {
    "id": "high_jump",
    "label": "High jump",
    "frames": 25,
    "length": 1.35,
    "loop": false
   }
  ]
 },
 {
  "slug": "graymatter",
  "name": "Grey Matter",
  "category": "player",
  "note": "Fan art of a Ben 10 character",
  "cubes": 42,
  "texture": "64×64",
  "totalAnimations": 34,
  "animations": [
   {
    "id": "idle",
    "label": "Idle",
    "frames": 43,
    "length": 2.4,
    "loop": true
   },
   {
    "id": "walk",
    "label": "Walk",
    "frames": 14,
    "length": 0.8,
    "loop": true
   },
   {
    "id": "run",
    "label": "Run",
    "frames": 9,
    "length": 0.5,
    "loop": true
   },
   {
    "id": "swim",
    "label": "Swim",
    "frames": 18,
    "length": 1,
    "loop": true
   },
   {
    "id": "punch3",
    "label": "Punch",
    "frames": 12,
    "length": 0.62,
    "loop": false
   },
   {
    "id": "scan",
    "label": "Scan",
    "frames": 30,
    "length": 1.6,
    "loop": false
   },
   {
    "id": "hack_omnitrix",
    "label": "Hack",
    "frames": 64,
    "length": 3.5,
    "loop": false
   },
   {
    "id": "wall_climb",
    "label": "Wall climb",
    "frames": 16,
    "length": 0.9,
    "loop": true
   },
   {
    "id": "gadget_deploy",
    "label": "Gadget deploy",
    "frames": 19,
    "length": 1,
    "loop": false
   },
   {
    "id": "leap_stomp",
    "label": "Leap stomp",
    "frames": 19,
    "length": 1,
    "loop": false
   },
   {
    "id": "overdrive_start",
    "label": "Overdrive",
    "frames": 23,
    "length": 1.2,
    "loop": false
   }
  ]
 },
 {
  "slug": "skinwalker",
  "name": "Skinwalker",
  "category": "creature",
  "note": "",
  "cubes": 63,
  "texture": "128×128",
  "totalAnimations": 4,
  "animations": [
   {
    "id": "idle",
    "label": "Idle",
    "frames": 64,
    "length": 4,
    "loop": true
   },
   {
    "id": "walk",
    "label": "Walk",
    "frames": 18,
    "length": 1,
    "loop": true
   },
   {
    "id": "attack",
    "label": "Attack",
    "frames": 10,
    "length": 0.5,
    "loop": false
   },
   {
    "id": "death",
    "label": "Death",
    "frames": 64,
    "length": 4,
    "loop": false
   }
  ]
 },
 {
  "slug": "wraithguard",
  "name": "Wraithguard",
  "category": "creature",
  "note": "",
  "cubes": 20,
  "texture": "128×128",
  "totalAnimations": 4,
  "animations": [
   {
    "id": "idle",
    "label": "Idle",
    "frames": 64,
    "length": 4,
    "loop": true
   },
   {
    "id": "walk",
    "label": "Walk",
    "frames": 36,
    "length": 2,
    "loop": true
   },
   {
    "id": "run",
    "label": "Run",
    "frames": 27,
    "length": 1.5,
    "loop": true
   },
   {
    "id": "attack",
    "label": "Attack",
    "frames": 15,
    "length": 0.75,
    "loop": false
   }
  ]
 },
 {
  "slug": "mothok",
  "name": "Mothok",
  "category": "creature",
  "note": "",
  "cubes": 53,
  "texture": "256×256",
  "totalAnimations": 4,
  "animations": [
   {
    "id": "idle",
    "label": "Idle",
    "frames": 36,
    "length": 2,
    "loop": true
   },
   {
    "id": "walk",
    "label": "Walk",
    "frames": 18,
    "length": 1,
    "loop": true
   },
   {
    "id": "run",
    "label": "Run",
    "frames": 18,
    "length": 1,
    "loop": true
   },
   {
    "id": "attack",
    "label": "Attack",
    "frames": 19,
    "length": 1,
    "loop": false
   }
  ]
 },
 {
  "slug": "vankyu",
  "name": "Vankyu",
  "category": "creature",
  "note": "",
  "cubes": 182,
  "texture": "256×256",
  "totalAnimations": 0,
  "animations": []
 },
 {
  "slug": "monarch-lurker",
  "name": "Monarch Lurker of the Ice Kingdom",
  "category": "creature",
  "note": "",
  "cubes": 148,
  "texture": "512×512",
  "totalAnimations": 0,
  "animations": []
 },
 {
  "slug": "megahorn",
  "name": "Megahorn",
  "category": "creature",
  "note": "",
  "cubes": 70,
  "texture": "256×256",
  "totalAnimations": 0,
  "animations": []
 },
 {
  "slug": "minotaurus",
  "name": "Minotaurus",
  "category": "creature",
  "note": "",
  "cubes": 106,
  "texture": "512×512",
  "totalAnimations": 0,
  "animations": []
 },
 {
  "slug": "lumishrew",
  "name": "Lumishrew",
  "category": "mob",
  "note": "",
  "cubes": 27,
  "texture": "64×64",
  "totalAnimations": 3,
  "animations": [
   {
    "id": "idle",
    "label": "Idle",
    "frames": 36,
    "length": 1.95833,
    "loop": false
   },
   {
    "id": "walk",
    "label": "Walk",
    "frames": 36,
    "length": 2,
    "loop": true
   },
   {
    "id": "attack",
    "label": "Attack",
    "frames": 18,
    "length": 0.95833,
    "loop": false
   }
  ]
 },
 {
  "slug": "skinwalker-wolf",
  "name": "Skinwalker Wolf",
  "category": "mob",
  "note": "",
  "cubes": 21,
  "texture": "64×32",
  "totalAnimations": 4,
  "animations": [
   {
    "id": "idle",
    "label": "Idle",
    "frames": 64,
    "length": 4,
    "loop": true
   },
   {
    "id": "walk",
    "label": "Walk",
    "frames": 18,
    "length": 1,
    "loop": true
   },
   {
    "id": "attack",
    "label": "Attack",
    "frames": 11,
    "length": 0.54167,
    "loop": false
   },
   {
    "id": "death",
    "label": "Death",
    "frames": 37,
    "length": 2,
    "loop": false
   }
  ]
 },
 {
  "slug": "skinwalker-sheep",
  "name": "Skinwalker Sheep",
  "category": "mob",
  "note": "",
  "cubes": 23,
  "texture": "64×64",
  "totalAnimations": 4,
  "animations": [
   {
    "id": "idle",
    "label": "Idle",
    "frames": 64,
    "length": 4,
    "loop": true
   },
   {
    "id": "walk",
    "label": "Walk",
    "frames": 18,
    "length": 1,
    "loop": true
   },
   {
    "id": "attack",
    "label": "Attack",
    "frames": 10,
    "length": 0.5,
    "loop": false
   },
   {
    "id": "death",
    "label": "Death",
    "frames": 37,
    "length": 2,
    "loop": false
   }
  ]
 },
 {
  "slug": "skinwalker-cow",
  "name": "Skinwalker Cow",
  "category": "mob",
  "note": "",
  "cubes": 15,
  "texture": "64×64",
  "totalAnimations": 4,
  "animations": [
   {
    "id": "idle",
    "label": "Idle",
    "frames": 36,
    "length": 2,
    "loop": true
   },
   {
    "id": "walk",
    "label": "Walk",
    "frames": 18,
    "length": 1,
    "loop": true
   },
   {
    "id": "attack",
    "label": "Attack",
    "frames": 10,
    "length": 0.5,
    "loop": false
   },
   {
    "id": "death",
    "label": "Death",
    "frames": 37,
    "length": 2,
    "loop": false
   }
  ]
 },
 {
  "slug": "skeleton-wolf",
  "name": "Skeleton Wolf",
  "category": "mob",
  "note": "",
  "cubes": 11,
  "texture": "65×64",
  "totalAnimations": 0,
  "animations": []
 },
 {
  "slug": "wrench",
  "name": "Omnitrix Wrench",
  "category": "item",
  "note": "Fan art of a Ben 10 item",
  "cubes": 25,
  "texture": "256×256",
  "totalAnimations": 3,
  "animations": [
   {
    "id": "idle",
    "label": "Idle",
    "frames": 54,
    "length": 3,
    "loop": true
   },
   {
    "id": "equip",
    "label": "Equip",
    "frames": 17,
    "length": 0.9,
    "loop": false
   },
   {
    "id": "turn",
    "label": "Turn",
    "frames": 26,
    "length": 1.4,
    "loop": false
   }
  ]
 },
 {
  "slug": "heatblast",
  "name": "Heatblast",
  "category": "player",
  "note": "Fan art of a Ben 10 character",
  "cubes": 38,
  "texture": "128×128",
  "totalAnimations": 0,
  "animations": []
 },
 {
  "slug": "monstrous-sashes",
  "name": "Monstrous Sashes Armor",
  "category": "item",
  "note": "",
  "cubes": 16,
  "texture": "64×64",
  "totalAnimations": 0,
  "animations": []
 }
];
