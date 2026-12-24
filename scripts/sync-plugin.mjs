#!/usr/bin/env node
// Copy the plugin's skills from their source folders into plugins/karigor/skills.
//
//   node scripts/sync-plugin.mjs           writes the copies
//   node scripts/sync-plugin.mjs --check   writes nothing, fails if a copy differs
//
// The skill folders at the repository root are the source. A plugin can only ship files
// inside its own folder, and the directory refuses symbolic links, so the copies are real files.
// Edit the source, run this, and raise "version" in plugins/karigor/.claude-plugin/plugin.json.

import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PLUGIN = join(ROOT, 'plugins', 'karigor');
const SKILLS = ['business-email-english', 'customer-replies-bangla', 'post-captions-bangla', 'decision-log'];

const files = [['LICENSE', 'LICENSE'], ...SKILLS.map((s) => [join(s, 'SKILL.md'), join('skills', s, 'SKILL.md')])];
const check = process.argv.includes('--check');
const problems = [];

for (const [from, to] of files) {
  const source = readFileSync(join(ROOT, from));
  const target = join(PLUGIN, to);
  if (existsSync(target) && lstatSync(target).isFile() && readFileSync(target).equals(source)) continue;
  if (check) problems.push(`${to} differs from ${from}`);
  else {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, source);
    console.log(`wrote plugins/karigor/${to}`);
  }
}

const skillsDir = join(PLUGIN, 'skills');
const present = existsSync(skillsDir) ? readdirSync(skillsDir) : [];
for (const name of present) if (!SKILLS.includes(name)) problems.push(`skills/${name} has no source in the list; remove it or add it`);
for (const s of SKILLS) {
  const dir = join(skillsDir, s);
  for (const f of existsSync(dir) ? readdirSync(dir) : []) if (f !== 'SKILL.md') problems.push(`skills/${s}/${f} is not copied from a source; remove it`);
}

if (problems.length) {
  for (const p of problems) console.error(`ERROR  ${p}`);
  process.exit(1);
}
console.log(`The plugin's ${SKILLS.length} skills match their sources.`);
