export const words = [
  { id: 'w0001', word: 'algorithm', meaning: 'アルゴリズム', pos: 'noun', level: 'N3', examples: ['We improved the search algorithm.'], tags: ['cs','exam'] },
  { id: 'w0002', word: 'compile', meaning: 'コンパイルする', pos: 'verb', level: 'N3', examples: ['Please compile the program.'], tags: ['cs'] },
  { id: 'w0003', word: 'database', meaning: 'データベース', pos: 'noun', level: 'N3', examples: ['The data is stored in a database.'], tags: ['cs'] },
  { id: 'w0004', word: 'encrypt', meaning: '暗号化する', pos: 'verb', level: 'N2', examples: ['Encrypt the file before sending.'], tags: ['security'] },
  { id: 'w0005', word: 'redundancy', meaning: '冗長性', pos: 'noun', level: 'N2', examples: ['Normalization reduces redundancy.'], tags: ['db'] },
  { id: 'w0006', word: 'bandwidth', meaning: '帯域幅', pos: 'noun', level: 'N2', examples: ['Bandwidth is limited.'], tags: ['network'] },
  { id: 'w0007', word: 'latency', meaning: '遅延', pos: 'noun', level: 'N2', examples: ['High latency affects UX.'], tags: ['network'] },
  { id: 'w0008', word: 'cache', meaning: 'キャッシュ', pos: 'noun', level: 'N3', examples: ['Clear the browser cache.'], tags: ['web'] },
  { id: 'w0009', word: 'thread', meaning: 'スレッド', pos: 'noun', level: 'N2', examples: ['The app uses multiple threads.'], tags: ['os'] },
  { id: 'w0010', word: 'protocol', meaning: 'プロトコル', pos: 'noun', level: 'N3', examples: ['HTTP is an application protocol.'], tags: ['network','web'] }
];

export function getAllWords() {
  return words.slice();
}

export function getWordsByLevel(level) {
  return words.filter(w => w.level === level);
}

export function searchWords(query, { level, pos, tags } = {}) {
  const q = (query || '').toLowerCase();
  return words.filter(w => {
    const matchQ = !q || w.word.toLowerCase().includes(q) || (w.meaning || '').toLowerCase().includes(q);
    const matchLevel = !level || w.level === level;
    const matchPos = !pos || w.pos === pos;
    const matchTags = !tags || (Array.isArray(tags) && tags.every(t => w.tags?.includes(t)));
    return matchQ && matchLevel && matchPos && matchTags;
  });
}
