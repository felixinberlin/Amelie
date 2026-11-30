#!/usr/bin/env node
/**
 * Geförderte Projekte des Prototype Fund durchsuchen (ohne KI).
 *   npm run fund -- update            Übersicht holen (rund 22 Seiten, 2 s Pause), nur lokal gespeichert
 *   npm run fund -- find <Wortteile>  alle Wortteile müssen in Titel, Untertitel oder Themen stehen; Exit 2 = Treffer
 *   npm run fund -- show <slug>       EINE Projektseite: Lizenz, Repo-Links, Textanfang (ohne Teamnamen)
 *   npm run fund -- status <slug>     Lebenszeichen der GitHub-Repos: letzter Push, archiviert, nicht erreichbar
 * Keine Aktivität ist kein Vorwurf: fertig, umgezogen oder Förderung beendet ist genauso möglich.
 * Ein Treffer ist ein Signal, kein „besetzt“. Kein Treffer heißt nie „frei“.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const BASE = 'https://www.prototypefund.de/projects';
const FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), '../06-suche/agent-runs/prototype-fund/projekte.json');
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ', shy: '' };
export const clean = (s) => s
  .replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&([a-z]+);/g, (m, n) => ENT[n] ?? m).replace(/\s+/g, ' ').replace(/ :/g, ':').trim();

export function parseList(html) {
  return (html.match(/<article[\s\S]*?<\/article>/g) ?? []).flatMap((a) => {
    const slug = a.match(/\/projects\/([a-z0-9][a-z0-9-]+)"/)?.[1];
    const h = a.match(/<h4[\s\S]*?<\/h4>/)?.[0];
    return slug && h ? [{ slug, titel: clean(h), themen: [...a.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => clean(m[1])) }] : [];
  });
}

export function parseProject(html) {
  const text = clean(html);
  const start = text.indexOf('Über das Projekt', text.lastIndexOf('Zuletzt aktualisiert'));
  // Teamnamen überspringen: erst ab Lizenz oder Förderzeitraum. Unbekannter Aufbau: lieber kein Text als Namen.
  const at = start < 0 ? -1 : text.slice(start).search(/(Lizenz|Förderzeitraum) /);
  const body = at < 0 ? '' : text.slice(start + at);
  const repos = [...html.matchAll(/href="\s*(https:\/\/(?:github\.com|gitlab\.com|codeberg\.org)\/[^"\s]+)/g)].map((m) => m[1]).filter((u) => !/github\.com\/prototypefund/i.test(u));
  return { lizenz: body.match(/^Lizenz (.+?) Förderzeitraum/)?.[1] ?? null, repos: [...new Set(repos)], text: body.slice(0, 1500) };
}

export function search(list, words) {
  const w = words.map((x) => x.toLowerCase());
  return w.length ? list.filter((p) => w.every((x) => `${p.titel} ${p.themen.join(' ')}`.toLowerCase().includes(x))) : [];
}

/** Nur Fakten aus der GitHub-API, keine Deutung. Bei einer Organisation zählt das zuletzt aktualisierte Repo. */
export async function repoStatus(url, fetchFn = fetch) {
  const m = url.match(/^https:\/\/github\.com\/([\w.-]+)(?:\/([\w.-]+))?/);
  if (!m) return `${url}: nicht geprüft (nur GitHub)`;
  const name = m[2]?.replace(/\.git$/, '');
  const api = name ? `https://api.github.com/repos/${m[1]}/${name}` : `https://api.github.com/users/${m[1]}/repos?sort=pushed&per_page=1`;
  let r;
  try { r = await fetchFn(api, { headers: { accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(20_000) }); } catch { return `${url}: nicht geprüft (keine Verbindung)`; }
  if (r.status === 404) return `${url}: nicht öffentlich erreichbar (gelöscht, umbenannt oder privat)`;
  if (!r.ok) return `${url}: nicht geprüft (HTTP ${r.status})`;
  const d = await r.json();
  const repo = Array.isArray(d) ? d[0] : d;
  if (!repo) return `${url}: keine öffentlichen Repos`;
  return `${repo.html_url}: letzter Push ${String(repo.pushed_at).slice(0, 10)}${repo.archived ? ', archiviert' : ''}, Lizenz laut GitHub: ${repo.license?.spdx_id ?? 'nicht erkannt'}`;
}

async function get(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!r.ok) throw new Error(`HTTP ${r.status} bei ${url}. Nicht umgehen; das heißt „nicht geprüft“, nie „frei“.`);
  return r.text();
}

async function main([cmd, ...args]) {
  if (cmd === 'update') {
    const all = new Map();
    const first = await get(BASE);
    const last = Math.max(1, ...[...first.matchAll(/\/projects\/p(\d+)"/g)].map((m) => Number(m[1])));
    if (last > 60) throw new Error(`Unerwartet viele Seiten (${last}), abgebrochen.`);
    for (let i = 1; i <= last; i++) {
      if (i > 1) await new Promise((r) => setTimeout(r, 2000));
      const rows = parseList(i === 1 ? first : await get(`${BASE}/p${i}`));
      if (!rows.length) throw new Error(`Seite ${i} ohne Projekte (Aufbau geändert oder Sperre?). Alter Stand bleibt.`);
      for (const p of rows) all.set(p.slug, p);
    }
    fs.mkdirSync(path.dirname(FILE), { recursive: true });
    fs.writeFileSync(`${FILE}.tmp`, JSON.stringify({ stand: new Date().toISOString().slice(0, 10), projekte: [...all.values()] }, null, 1));
    fs.renameSync(`${FILE}.tmp`, FILE);
    console.log(`${all.size} Projekte von ${last} Seiten lokal gespeichert.`);
    return 0;
  }
  if (cmd === 'find' && args.length) {
    if (!fs.existsSync(FILE)) throw new Error('Noch keine lokale Liste: zuerst `npm run fund -- update`.');
    const { stand, projekte } = JSON.parse(fs.readFileSync(FILE, 'utf8'));
    const hits = search(projekte, args);
    console.log(`Stand ${stand}: ${hits.length} von ${projekte.length}${hits.length > 25 ? ' (erste 25)' : ''}. ${hits.length ? 'Signal, kein Urteil.' : 'Kein Treffer heißt nicht „frei“.'}`);
    for (const p of hits.slice(0, 25)) console.log(`- ${p.slug}: ${p.titel} [${p.themen.join(', ')}]`);
    return hits.length ? 2 : 0;
  }
  if (cmd === 'show' && /^[a-z0-9][a-z0-9-]+$/.test(args[0] ?? '')) {
    const p = parseProject(await get(`${BASE}/${args[0]}`));
    console.log(`${BASE}/${args[0]}\nLizenz laut Seite: ${p.lizenz ?? 'nicht angegeben'} (vor Nutzung im Repo prüfen)\nRepos: ${p.repos.join(' ') || 'keine gefunden'}\n\n${p.text || 'Text nicht sicher lesbar, Seite selbst öffnen.'}`);
    return 0;
  }
  if (cmd === 'status' && /^[a-z0-9][a-z0-9-]+$/.test(args[0] ?? '')) {
    const { repos } = parseProject(await get(`${BASE}/${args[0]}`));
    for (const u of repos.slice(0, 5)) console.log(await repoStatus(u));
    console.log(repos.length ? 'Nur Repo-Daten, keine Aussage über Projekt oder Team. Website und Nachfolger selbst prüfen.' : 'Kein Repo auf der Seite gefunden: Zustand unbekannt.');
    return 0;
  }
  console.error('npm run fund -- update | find <Wortteile> | show <slug> | status <slug>');
  return 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).then((c) => { process.exitCode = c; }, (e) => { console.error(e.message); process.exitCode = 3; });
}
