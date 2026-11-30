import { describe, it, expect } from 'vitest';
// @ts-ignore reines JS-Skript
import { parseList, parseProject, repoStatus, search } from '../../scripts/prototype-fund.mjs';

const CARD = '<article><a href="https://www.prototypefund.de/projects/mein-projekt"><h4><span>Mein &amp; Projekt</span>: Wir helfen</h4><ul><li>Runde 5</li><li>Gesundheit</li></ul></a></article>';

describe('prototype-fund', () => {
  it('liest Karten und sucht mit allen Wortteilen', () => {
    const list = parseList(CARD + '<article>ohne Link</article>');
    expect(list).toEqual([{ slug: 'mein-projekt', titel: 'Mein & Projekt: Wir helfen', themen: ['Runde 5', 'Gesundheit'] }]);
    expect(search(list, ['PROJ', 'gesund'])).toHaveLength(1);
    expect(search(list, ['proj', 'fehlt'])).toHaveLength(0);
    expect(search(list, [])).toHaveLength(0);
  });
  it('meldet Repo-Fakten; Fehler heißen nicht geprüft', async () => {
    const f = (status: number, body: unknown = {}) => async () => ({ ok: status === 200, status, json: async () => body });
    const repo = { html_url: 'https://github.com/a/b', pushed_at: '2021-03-04T00:00:00Z', archived: true, license: { spdx_id: 'MIT' } };
    expect(await repoStatus('https://github.com/a/b.git', f(200, repo))).toMatch(/2021-03-04, archiviert.*MIT/);
    expect(await repoStatus('https://github.com/a/', f(200, [repo]))).toMatch(/letzter Push/);
    expect(await repoStatus('https://github.com/a/b', f(404))).toMatch(/nicht öffentlich erreichbar/);
    expect(await repoStatus('https://github.com/a/b', f(403))).toMatch(/nicht geprüft \(HTTP 403\)/);
    expect(await repoStatus('https://codeberg.org/a/b', f(200))).toMatch(/nicht geprüft/);
  });
  it('liefert Lizenz und Repo, aber nie Teamnamen', () => {
    const head = '<a href="https://github.com/prototypefund">x</a><a href="https://github.com/a/b">Code</a><p>Zuletzt aktualisiert: 1/1/2026</p><p>Über das Projekt</p><p>Team-Mitglieder Erika Muster</p>';
    const p = parseProject(`${head}<p>Lizenz</p><p>MIT</p><p>Förderzeitraum</p><p>2026 Text</p>`);
    expect(p.lizenz).toBe('MIT');
    expect(p.repos).toEqual(['https://github.com/a/b']);
    expect(p.text).toContain('Text');
    expect(p.text).not.toContain('Erika');
    expect(parseProject(`${head}<p>anderer Aufbau</p>`).text).toBe('');
  });
});
