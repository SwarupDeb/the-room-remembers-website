
// Base path for GitHub Pages deployment
const BASE = import.meta.env.BASE_URL;

// Text and media for each section.
// Every mechanic and line comes from the game's design documentation.

export const mechanics = [
  {
    id: 'record',
    name: 'Record, then loop',
    text: 'Moving starts a recording of up to 12 seconds. Then the room rewinds: you are back on the start pad, and your Echo replays every step you recorded, on the same clock, while you move freely.',
    video: `${BASE}media/loops/record-loop.mp4`,
    poster: `${BASE}media/loops/record-loop.webp`,
    accent: 'gold',
  },
  {
    id: 'echo',
    name: 'SYNC and DESYNC',
    text: 'Space shifts your Echo. In SYNC it is harmless and holds plates. In DESYNC it turns hostile: it destroys Sentinels, but it can hurt you too, and it cannot hold a plate.',
    video: `${BASE}media/loops/echo-desync.mp4`,
    poster: `${BASE}media/loops/echo-desync.webp`,
    accent: 'pink',
  },
  {
    id: 'scars',
    name: 'Fault Lines leave Scars',
    text: 'Meet your Echo on a golden Fault Line. In SYNC you form an Anchor: a bridge or a wall. In DESYNC you tear a Rift that breaks walls and costs a life. Scars stay between attempts.',
    video: `${BASE}media/loops/scars.mp4`,
    poster: `${BASE}media/loops/scars.webp`,
    accent: 'cyan',
  },
  {
    id: 'watch',
    name: 'The Watch',
    text: 'Red Sentinels sleep while you record. Three seconds into the loop they wake and hunt you. Only a DESYNC Echo can destroy them.',
    video: `${BASE}media/loops/sentinels.mp4`,
    poster: `${BASE}media/loops/sentinels.webp`,
    accent: 'red',
  },
  {
    id: 'plates',
    name: 'Plates and doors',
    text: 'Only your Echo can hold a pressure plate. Record a path that ends on it, and the door opens while your past self stands there. Then get out before the loop ends.',
    video: `${BASE}media/loops/plates-doors.mp4`,
    poster: `${BASE}media/loops/plates-doors.webp`,
    accent: 'green',
  },
  {
    id: 'parry',
    name: 'Parry',
    text: 'Press Q just before a hit. No damage, the attacker is stunned and knocked back, and a stunned enemy takes a critical hit from your DESYNC Echo.',
    video: `${BASE}media/loops/parry.mp4`,
    poster: `${BASE}media/loops/parry.webp`,
    accent: 'cyan',
  },
];


// Memory fragments
export const memories = [
  {
    line: 'Every Sentinel was once a keeper | who rewound too often | and forgot their own name.',
    world: 'The Red Watch',
  },
  {
    line: 'The aurora is not light. | It is every failed attempt, | still trying to leave.',
    world: 'The Frozen Halls',
  },
  {
    line: 'Ghosts are only echoes | nobody came back | to meet.',
    world: 'The Haunted Manor',
  },
];


// Game worlds
export const worlds = [
  'The Mossy Atrium',
  'The Red Watch',
  'The Frozen Halls',
  'The Neon District',
  'The Ashen Cathedral',
  'The Sunken Temple',
  'The Sands of Ra',
  'The Haunted Manor',
  'The Crystal Caverns',
  'The Molten Forge',
  'The Overgrown Ruins',
  'The Data Grid',
  'The Sakura Shrine',
  'The Torn Realm',
  'The Frostbound Citadel',
  'The Toxic Labs',
  'The Abyssal Void',
  'The Celestial Library',
  'The Clockwork Eclipse',
  'The First Room',
];


// Game features
export const features = [
  {
    icon: 'Map',
    title: '100 rooms, 20 worlds',
    text: 'Five rooms per world, each world with its own look and score, from the Mossy Atrium to the First Room. The art style changes every five levels.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Every room is solvable',
    text: 'Each generated room was played to the exit by an automated solver on all three difficulties before it shipped.',
  },
  {
    icon: 'Swords',
    title: 'Fights with weight',
    text: 'Hit-stop, impact frames, comic KABOOM! words, damage numbers and combo counters. Parry, stun, then let your past self strike.',
  },
  {
    icon: 'Crown',
    title: 'A last Watcher',
    text: 'Level 100 ends with the First Watcher, a three-phase fight: it speeds up, burns the floor, then calls its guards.',
  },
  {
    icon: 'Box',
    title: '3D or flat 2D',
    text: 'Play in voxel 3D with four camera angles, or switch to the flat pixel-art view at any time.',
  },
  {
    icon: 'Gauge',
    title: 'Story, Normal, Hard',
    text: 'Pick how hard the Watch hits. Grades reward fewer scars, fewer attempts and every gold memory found.',
  },
  {
    icon: 'Music',
    title: 'A soundtrack of its own',
    text: 'Four composed themes and a victory jingle, played live by the game’s own synth in your browser.',
  },
  {
    icon: 'Accessibility',
    title: 'Made to be played',
    text: 'Remappable keys, touch controls for phones, a calm mode with fewer flashes, a hyperlegible font and a step-by-step video guide.',
  },
];
