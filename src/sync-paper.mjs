// Use a CSS export of the KinTaoRai file's Paper token collection.
// Export only the dependencies of website styles, including nested aliases.
import { readFileSync, writeFileSync } from 'node:fs';

const path = process.argv[2];
if (!path) throw new Error('Pass the path to the Paper CSS export.');
const docs = new URL('../docs/', import.meta.url);
const raw = readFileSync(path, 'utf8');
const tokens = new Map(
  Array.from(raw.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm), ([, name, value]) => [name, value.trim()]),
);
const refs = (s) => Array.from(s.matchAll(/var\(\s*(--[\w-]+)/g), (m) => m[1]);
const styles = ['site.css', 'home.css'].map((file) => readFileSync(new URL(file, docs), 'utf8')).join('\n');
const local = new Set(Array.from(styles.matchAll(/(--[\w-]+)\s*:/g), (m) => m[1]));
// The two dynamic percentages are supplied by the demos at runtime.
local.add('--n');
local.add('--q');
const used = new Set();
function include(name, chain = []) {
  if (chain.includes(name)) throw new Error('Circular Paper token ' + name);
  if (used.has(name)) return;
  if (!tokens.has(name)) throw new Error('Missing Paper token ' + name);
  for (const dep of refs(tokens.get(name))) include(dep, [...chain, name]);
  used.add(name);
}
for (const name of refs(styles)) if (!local.has(name)) include(name);
const definitions = Array.from(tokens)
  .filter(([name]) => used.has(name))
  .map(([name, value]) => '  ' + name + ': ' + value + ';');
if (!definitions.length) throw new Error('No matching tokens in the export.');
const css = ['/* KinTaoRai · Paper design tokens in use on the website. */', ':root {', ...definitions, '}', ''].join('\n');
writeFileSync(new URL('paper.css', docs), css);
console.log('Exported ' + definitions.length + ' website tokens.');
