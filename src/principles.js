// The 23 principles come straight from the canonical markdown so titles and
// explanations stay word for word with context/ide-principles.md.
import source from '../context/ide-principles.md?raw';

const ITEM = /^(\d+)\.\s+\*\*(.+?)\*\*\s+—\s+(.+)$/;
const SECTION = /^##\s+(.+)$/;

export function parsePrinciples(markdown) {
  const principles = [];
  let section = '';
  for (const raw of markdown.split('\n')) {
    const line = raw.trim();
    const heading = line.match(SECTION);
    if (heading) {
      section = heading[1].trim();
      continue;
    }
    const item = line.match(ITEM);
    if (item) {
      principles.push({
        number: Number(item[1]),
        title: item[2].trim(),
        explanation: item[3].trim(),
        section,
      });
    }
  }
  return principles;
}

export const PRINCIPLES = parsePrinciples(source);
