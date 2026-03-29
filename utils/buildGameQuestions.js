import { QUESTION_BANK } from '@/data/questions';

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildGameQuestions() {
  const cats = Object.keys(QUESTION_BANK);
  const pools = {};
  cats.forEach(cat => { pools[cat] = shuffleArray([...QUESTION_BANK[cat]]); });

  const all = [];
  const pullIdx = {};
  cats.forEach(c => { pullIdx[c] = 0; });

  for (let i = 0; i < 50; i++) {
    const cat = cats[i % cats.length];
    if (pullIdx[cat] < pools[cat].length) {
      all.push({ category: cat, ...pools[cat][pullIdx[cat]] });
      pullIdx[cat]++;
    } else {
      const big = cats.reduce((a, b) =>
        (pools[a].length - pullIdx[a]) > (pools[b].length - pullIdx[b]) ? a : b
      );
      all.push({ category: big, ...pools[big][pullIdx[big]] });
      pullIdx[big]++;
    }
  }
  shuffleArray(all);
  const levels = [];
  for (let i = 0; i < 5; i++) levels.push(all.slice(i * 10, i * 10 + 10));
  return levels;
}
