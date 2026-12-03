export const villages = [
  ['Konohagakure', 'Hidden Leaf', '#e58c50', 'Cedar bridges and lantern-lit streets shelter a village built around ancient trees.'],
  ['Sunagakure', 'Hidden Sand', '#e4bd67', 'Courtyards and wind towers rise from the ochre dunes.'],
  ['Kirigakure', 'Hidden Mist', '#67c8cd', 'Fishing boats cross the blue canals before the morning fog lifts.'],
  ['Kumogakure', 'Hidden Cloud', '#a0a5ff', 'The village’s bridges link observatories above the cloud line.'],
  ['Iwagakure', 'Hidden Stone', '#c98b72', 'Terraces and workshops are carved directly into the red cliffs.'],
]
export const clans = [
  ['Uchiha', 'Intensity', 'Keepers of stories about courage and conviction.'],
  ['Hyuga', 'Discipline', 'A family that values patience and careful observation.'],
  ['Uzumaki', 'Resolve', 'Spiral emblems recall generations of resilient travelers.'],
  ['Senju', 'Adaptability', 'Their traditions celebrate cooperation and renewal.'],
  ['Nara', 'Curiosity', 'Strategists who find inspiration in quiet woodland paths.'],
  ['Yamanaka', 'Empathy', 'Flower gardens serve as gathering places for this clan.'],
  ['Aburame', 'Patience', 'Stewards of a long relationship with the insect world.'],
  ['Inuzuka', 'Loyalty', 'Many of their legends feature faithful animal companions.'],
  ['Original Clan', 'Independence', 'A lineage whose traditions you get to define.'],
  ['No Clan', 'Self-reliance', 'Your character makes their own way.'],
]
export const elements = [
  ['Fire', 'Katon', '#ff774e', 'A warm, expressive affinity that flickers like a lantern.', 'M12 2Q19 9 16 12Q20 11 21 9Q24 21 12 22Q1 22 4 11Q6 15 8 13Q7 8 12 2Z'],
  ['Water', 'Suiton', '#56b8f0', 'A flowing affinity that adapts to the space around it.', 'M12 2C10 7 4 11 4 15A8 8 0 0 0 20 15C20 11 14 7 12 2Z'],
  ['Wind', 'Futon', '#76daa9', 'A free-moving affinity with a light, restless rhythm.', 'M2 8H16Q23 8 20 3M2 12H21M2 16H13Q19 16 16 21'],
  ['Lightning', 'Raiton', '#b1a0ff', 'An affinity that gathers into quick bursts of light.', 'M14 1L3 14H11L10 23L22 9H14Z'],
  ['Earth', 'Doton', '#e0b672', 'A steady affinity with the quiet weight of stone.', 'M2 19L8 7L12 13L16 4L23 19ZM6 19H19'],
]
export const stats = ['Ninjutsu', 'Taijutsu', 'Genjutsu', 'Intelligence', 'Speed', 'Stamina']
export const motivations = ['Protecting friends', 'Exploring the world', 'Discovering ancient secrets', 'Restoring a family legacy', 'Becoming a village leader', 'Creating a new clan', 'Finding a lost artifact']
export const themes = ['Classic Scroll', 'Dark Legendary', 'Golden Elite', 'Chakra Elemental']
export const appearance = {
  hair: ['Kaze', 'Crown', 'Sweep', 'Hime', 'Quill', 'Silk', 'Halo', 'Frost', 'Wolf', 'Wave'],
  hairColor: ['#202233', '#45445d', '#a5a3b9', '#e7dbcf', '#543140', '#904554', '#bc7550', '#7363a2', '#346375', '#756c41'],
  face: ['Tapered', 'Rounded', 'Angular'],
  brows: ['Neutral', 'Arched', 'Straight', 'Furrowed'],
  mouth: ['Smile', 'Neutral', 'Determined', 'Smirk'],
  eyes: ['Focused', 'Bright', 'Soft', 'Sharp', 'Calm', 'Wide'],
  eyeColor: ['#e68d53', '#79c5ad', '#69bceb', '#bbabfa', '#b76269', '#6c5847', '#a0a9af', '#daa755'],
  skin: ['#ffdbbd', '#f2b693', '#dfa17d', '#bd805e', '#985d48', '#774938'],
  outfit: ['Ash Cloak', 'Dune Wrap', 'Mist Jacket', 'Cloud Coat', 'Stone Vest', 'Forest Robe', 'Crimson Mantle', 'Night Collar'],
  headband: ['Crest', 'Low Band', 'Side Plate', 'Gold Plate', 'Cloth Tie', 'None'],
  accessory: ['None', 'Earring', 'Scarf', 'Face Paint', 'Glasses', 'Charm', 'Mask', 'Hair Pin'],
  backdrop: ['Moon', 'Sunrise', 'Storm', 'Forest', 'Dusk'],
}
export const defaults = {
  first: '', last: '', title: '', pronouns: 'They/them', personality: 'Curious', motto: '',
  face: 0, brows: 0, mouth: 0, hair: 0, hairColor: 0, eyes: 0, eyeColor: 0, skin: 1, outfit: 0, headband: 0, accessory: 0, backdrop: 0, aura: true,
  village: 0, clan: 'No Clan', primary: 0, secondary: -1, points: [5, 5, 5, 5, 5, 5],
  motivation: motivations[0], biography: '', theme: 3,
}
export const personalities = ['Curious', 'Reserved', 'Playful', 'Determined', 'Thoughtful', 'Adventurous']
export const fullName = character => [character.first.trim(), character.last.trim()].filter(Boolean).join(' ')
export const uid = () => globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12)
export const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem('shinobi.' + key)) ?? fallback } catch { return fallback }
}
export const write = (key, value) => localStorage.setItem('shinobi.' + key, JSON.stringify(value))
export const total = points => points.reduce((sum, point) => sum + point, 0)
export function allocate(points, index, value) {
  return points.map((point, i) => i === index ? Math.max(0, Math.min(10, 30 - total(points) + point, Math.round(Number(value)))) : point)
}
export function pick(options) {
  return options[Math.floor(Math.random() * options.length)]
}
export function randomPoints() {
  const points = [0, 0, 0, 0, 0, 0]
  for (let i = 0; i < 30; i++) {
    const index = pick(points.flatMap((point, j) => point < 10 ? [j] : []))
    points[index]++
  }
  return points
}
export function archetype(points) {
  if (points.every(point => point === 5)) return 'The Balanced Shinobi'
  return ['The Chakra Specialist', 'The Guardian', 'The Illusionist', 'The Strategist', 'The Wanderer', 'The Sentinel'][points.indexOf(Math.max(...points))]
}
export const randomName = () => ({
  first: pick(['Akari', 'Reika', 'Kaito', 'Iori', 'Mio', 'Itsuki', 'Suzu', 'Haru']),
  last: pick(['Amatsuki', 'Kazamori', 'Hoshino', 'Tsukisawa', 'Mizunoe', 'Sorayama']),
})
export const randomAppearance = () => Object.fromEntries(Object.entries(appearance).map(([key, choices]) => [key, Math.floor(Math.random() * choices.length)]))
export function story(character) {
  const name = fullName(character) || 'This shinobi'
  const village = villages[character.village][0]
  const opening = pick([
    `${name} grew up in ${village}, copying distant landmarks into a small notebook.`,
    `Before the lanterns were lit in ${village}, ${name} could usually be found listening to travelers in the marketplace.`,
    `The oldest roads out of ${village} are still marked on the map ${name} inherited as a child.`,
  ])
  const lineage = character.clan === 'No Clan' ? 'They built their own traditions.' : `The traditions of ${character.clan} shaped their early years.`
  const goal = pick(['draw a map that would help future travelers', 'keep a promise made years ago', 'record a story the village has forgotten'])
  return `${opening} ${lineage}\n\n${character.personality} by nature and attuned to ${elements[character.primary][0].toLowerCase()}, they earned the name ${archetype(character.points)}. Motivated by ${character.motivation.toLowerCase()}, they set out to ${goal}.\n\n“${character.motto || 'Even a small light can guide someone home.'}”`
}

export const quizPrompts = [
  'What draws you to a new village?', 'What do friends rely on you for?', 'How do you handle a sudden change?',
  'What would you take on a long journey?', 'Where do you feel most at home?',
]
export const quizOptions = [
  ['A lively festival', 'The riverside', 'The open trails', 'An unexpected challenge', 'The old workshops'],
  ['Encouragement', 'Listening', 'Fresh ideas', 'Quick decisions', 'Steadiness'],
  ['Act with conviction', 'Adapt and observe', 'Explore other paths', 'Decide on instinct', 'Make a plan'],
  ['A lantern', 'A canteen', 'A kite', 'A compass', 'A field journal'],
  ['A warm hearth', 'Beside a lake', 'An open meadow', 'On a stormy hill', 'In a quiet garden'],
]
export const recommend = answers => elements.map((_, index) => answers.filter(answer => answer === index).length)
  .reduce((best, count, index, scores) => count > scores[best] ? index : best, 0)
