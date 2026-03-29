export const EMOJIS = [
  '🤠','🐂','🌵','🏈','⚾','🎬','🎸','🌮','🔥','💀','🦇','🐍',
  '🤖','👽','🎯','🪐','🍕','🧪','🎰','🦂','🌋','💥','🎪',
];

export const LEVEL_EMOJIS = {
  arcade:    ['🕹️','📺','🎮','👾','🏆'],
  surf:      ['🏄','🌊','🐠','🌴','🦈'],
  gta:       ['🚗','🚔','💰','🏎️','🚨'],
  terraria:  ['⛏️','💎','🦇','🍄','🕷️'],
  geocities: ['📧','🖱️','📎','🚧','📁'],
};

export function getEmojiPool(theme) {
  return [...EMOJIS, ...(LEVEL_EMOJIS[theme] || [])];
}
