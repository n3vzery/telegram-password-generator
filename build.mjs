// Builds dist/index.html: inlines the EFF large wordlist (7776 words) into the
// Mini App so passphrase generation works fully on-device, with no network.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const wordlist = readFileSync(
  new URL('./node_modules/eff-diceware-passphrase/wordlist.json', import.meta.url),
  'utf8',
);
const words = JSON.parse(wordlist);
if (words.length !== 7776) {
  throw new Error(`Expected 7776 EFF words, got ${words.length}`);
}
if (!words.every((w) => typeof w === 'string' && /^[a-z]+(-[a-z]+)*$/.test(w))) {
  throw new Error('Wordlist contains an entry that is not a plain lowercase word');
}

const html = readFileSync(new URL('./src/index.html', import.meta.url), 'utf8');
if (!html.includes('__WORDLIST__')) {
  throw new Error('src/index.html has no __WORDLIST__ placeholder');
}

mkdirSync(new URL('./dist/', import.meta.url), { recursive: true });
const built = html.replace('__WORDLIST__', JSON.stringify(words));
writeFileSync(new URL('./dist/index.html', import.meta.url), built);
// Root copy is what GitHub Pages serves until Telegram Serverless access
// is granted and the same build moves to tgcloud hosting.
writeFileSync(new URL('./index.html', import.meta.url), built);
console.log(`dist/index.html and index.html built, ${words.length} words inlined`);
