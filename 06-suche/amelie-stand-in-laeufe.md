# Stand-in-Läufe: native Agenten statt Vertex-Modell

Stand 30.11.2026: **Vertex fällt dauerhaft weg**, die Suche ist neu geregelt. Ursprung 14.10.2026 (Félix hat die Übernahme der Lab-Methode freigegeben). Vorlage: `Amelie-lab/docs/STAND-IN-RUNS.md` (Lab-Commit 3bb78ee2).

## Wann

Da Vertex nicht mehr verfügbar ist (`AGENTS.md` §4, „Ohne Vertex“), ein Engine-Lauf aber gewünscht ist: `ideen-scout` / `amelie-ideenrunde` (Existenzprüfung), `bisoziations-kollider`, `inversions-agent`, `constraint-release-agent`, `idea-reviewer`. Ein Claude-Subagent (oder ein anderer nativer Agent) übernimmt das Denken Stufe für Stufe und folgt dem Skill- bzw. Direktiventext der Engine. Er schreibt nur seine Ergebnisdatei bzw. seinen Logabschnitt, keinen Code.

**Nicht für Mark / Ventures:** Dort müssen alle zitierten Seiten geholt und Fakten geprüft werden; ein Stand-in würde das vortäuschen. Nicht auf Vertex warten: Félix entscheidet das neue Verfahren (`amelie-werkzeugplan.md` §8).

## Regeln

1. **Ein Stand-in ersetzt nie einen Live-Lauf.** Wählt Félix einen neuen Live-Weg (z. B. einen API-Schlüssel mit Suche), kann dieselbe Absicht dort wiederholt und verglichen werden.
2. **Kennzeichnung:** Im Lab-Lauf steht `stand-in` im Feld `model` (`"claude-subagent (stand-in; searches: WebSearch)"`). In Amélie-Logs und im Prüfprotokoll steht `[stand-in]` im Beleg bzw. in der Abschnittseinleitung der Runde.
3. **Zitierbar als `[Seite]` / `evidenz=seite` ist nur, was eine Suche tatsächlich als Seite geliefert hat.** Jede Suche behält ihre Seiten im Protokoll. Keine Seite, kein `seite`: dann `schnipsel`.
4. **Keine Interna in Suchfragen** (Vokabular, Urteile, Pfade von Amélie): Bei der eigenen Websuche prüft das keine Schranke mehr, also selbst darauf achten. Fragen einfach, klar, in sich verständlich formulieren.
5. **Existenzurteile (`frei`/`besetzt`/…) fällt Amélie**, nicht der Lab-Lauf. Suchtreffer sind Spuren, keine Urteile.

## Suche

* **Höchstens 2 bis 3 Suchen je Agent**, der Rest wird ein Suchauftrag als JSON (`amelie-werkzeugplan.md` §5).
* **Standard: die eigene Websuche des Agenten** (Claude: WebSearch/WebFetch oder Tavily; Codex und `agy` erst, wenn ihr Suchweg geprüft ist). Jede Suche mit ihren gelieferten Seiten festhalten, weil sie sonst nirgends archiviert oder gezählt wird. Im Beleg steht `[stand-in, <Anbieter>, Suche: <Weg>]`.
* **Der geerdete Suchdienst des Labs ruht.** Er lief über Vertex. Unser Gemini-Schlüssel hat keine geerdete Suche (Test vom 30.11.2026), und der Zähler „5000 frei“ in `runner.py --status` beweist kein Guthaben. Weder die alten Vertex-Variablen setzen noch zusätzliche Schlüssel ausprobieren. Er läuft erst wieder, wenn Félix den Weg und die Archivierung geklärt hat: `amelie-werkzeugplan.md` §2 und §8.

## Tore vor der Übergabe (wie bei einem Live-Lauf)

* Lab-Seite: `cd /home/felix/amelie/Amelie-lab && .venv/bin/python -m agents.standin_check results/<engine>/<run_id>.json` bis 0 Probleme (vor dem Eintragen in Amélie, sonst meldet der „schon versucht"-Test das eigene Paar).
* Amélie-Seite: jeden Kandidaten mit `npm run bib -- find --stamm <Begriffe>` gegen den Bestand halten (Exit 2 = Nachprüfung); `protokoll add` mit `--evidenz seite|schnipsel` und `[stand-in]` im Beleg; `npm run check:protokoll`; Quellenmeldungen im Format von `bib quellen formate`, Import erst mit `--dry-run`; zum Schluss `npm run bib -- abschluss`.

## Lab-Chargen annehmen (Lehre vom 14.10.2026)

Erzeugte Läufe (AI-Studio-Jobcenter-Suite) rutschten als Lab-Chargen herein. Eine Lab-Charge nur annehmen, wenn
1. die **Rohantworten archiviert** sind (Archiv unter `data/archive/<run_id>/` vorhanden, Anfrage und Antwort je Suche) und
2. **Stichproben-URLs auflösen** (mindestens einige zitierte Seiten selbst holen; tote oder erfundene Adressen = ablehnen).

Fehlt eines davon, ist der Lauf nicht belegbar: nicht buchen, Befund in der Prüfung festhalten.
