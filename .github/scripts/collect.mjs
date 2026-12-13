#!/usr/bin/env node
// Zero-dependency corpus collector for the NullRejected Actions.
//
//   --mode validate   emit changed incident/model files (from git diff against origin/main) plus
//                      every models/** file (so cross-references validate), as
//                      { files:[{path, content, change}], prAuthor }.
//   --mode sync        emit every incidents/** and models/** file plus the HEAD commit + commit date, as
//                      { commit, committedAt, files:[{path, content}], allowMassWithdraw }.
//
// Files whose name starts with `_` (e.g. incidents/_TEMPLATE.md) are skipped. JSON is written to stdout.
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep, basename } from 'node:path';

const ROOT = process.cwd();
const TOP_DIRS = ['incidents', 'models'];

function arg(name, fallback) {
  const i = process.argv.indexOf(name);
  if (i !== -1 && process.argv[i + 1]) return process.argv[i + 1];
  const eq = process.argv.find((a) => a.startsWith(`${name}=`));
  return eq ? eq.slice(name.length + 1) : fallback;
}

function git(args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

function isCorpusFile(p) {
  return /\.md$/.test(p) && TOP_DIRS.some((d) => p === d || p.startsWith(`${d}/`)) && !basename(p).startsWith('_');
}

function walk(dir, out) {
  let entries;
  try {
    entries = readdirSync(dir);
  } catch {
    return;
  }
  for (const name of entries) {
    if (name.startsWith('_')) continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (st.isFile() && name.endsWith('.md')) out.push(relative(ROOT, full).split(sep).join('/'));
  }
}

function allFiles() {
  const out = [];
  for (const d of TOP_DIRS) walk(join(ROOT, d), out);
  return out.sort();
}

function read(path) {
  return { path, content: readFileSync(join(ROOT, path), 'utf8') };
}

function collectValidate() {
  // Changed files vs the merge base with origin/main.
  let diff = '';
  try {
    diff = git(['diff', '--name-status', 'origin/main...HEAD']);
  } catch {
    diff = '';
  }
  const changed = new Map(); // path -> change
  for (const line of diff.split('\n').filter(Boolean)) {
    const [status, ...rest] = line.split('\t');
    const path = rest[rest.length - 1];
    if (!isCorpusFile(path)) continue;
    if (status.startsWith('D')) continue; // deletions aren't validated as content
    changed.set(path, status.startsWith('A') ? 'added' : 'modified');
  }
  // Always include every model file so incident→model references resolve.
  const modelPaths = allFiles().filter((p) => p.startsWith('models/'));
  const paths = new Set([...changed.keys(), ...modelPaths]);
  const files = [...paths].sort().map((p) => {
    const { content } = read(p);
    const change = changed.get(p) ?? 'modified';
    return { path: p, content, change };
  });
  const prAuthor = arg('--pr-author', process.env.PR_AUTHOR || undefined);
  const payload = { files };
  if (prAuthor) payload.prAuthor = prAuthor;
  return payload;
}

function collectSync() {
  const files = allFiles().map(read);
  const commit = git(['rev-parse', 'HEAD']);
  const committedAt = git(['log', '-1', '--format=%cI']);
  const allowMassWithdraw = /^(1|true|yes)$/i.test(arg('--allow-mass-withdraw', process.env.ALLOW_MASS_WITHDRAW || ''));
  return { commit, committedAt, files, allowMassWithdraw };
}

const mode = arg('--mode');
if (mode === 'validate') process.stdout.write(JSON.stringify(collectValidate()));
else if (mode === 'sync') process.stdout.write(JSON.stringify(collectSync()));
else {
  process.stderr.write('usage: collect.mjs --mode <validate|sync>\n');
  process.exit(2);
}
