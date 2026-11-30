# Werkzeugplan ohne Vertex: Abos, Gratis-Schlüssel, Browser-Dienste

Stand 30.11.2026. **Erste Anlaufstelle für jede Sitzung, die Modelle oder Suche braucht.** Ersetzt überall die Annahme „warten, bis Vertex wieder da ist“.

Evidenz: `[Test]` = am 30.11.2026 mit unserem Schlüssel aufgerufen · `[lokal]` = Hilfe oder Status der installierten CLI · `[Seite]` = offizielle Seite gelesen · `[Zusammenfassung]` = nur maschinelle Zusammenfassung der Seite, vor Nutzung prüfen. Kontingente ändern sich oft: vor jeder Entscheidung, die Geld kostet, die Seite neu lesen.

## 1. Lage und Grundregeln

* **Das Vertex-Kontingent ist aufgebraucht (Félix, 30.11.2026).** Keine Vertex-Aufrufe, auch nicht für die geerdete Suche. Kein `"vertex": true`, kein `vertex-claude`, kein `GOOGLE_GENAI_USE_VERTEXAI=true`. Die Adapter bleiben im Code, werden aber nicht benutzt.
* **Vorhanden:** Google AI Pro, Claude Pro und ChatGPT Plus (je etwa 20 €) sowie Gratis-Stufen einzelner Anbieter.
* **Reihenfolge:** 1. native Agenten über die Abos (Denken, Suche, Orchestrierung). 2. Gratis-Schlüssel für kleine, prüfbare Aufgaben. 3. Browser-Dienste für lange Recherchen. Bezahltes nur nach ausdrücklichem Ja von Félix.
* **Ein Abo ist kein API-Schlüssel.** Claude Pro enthält keine API-Nutzung `[Seite]`. Keine Abo-Anmeldung an fremde Werkzeuge geben.
* **Kostenfalle:** Ist `ANTHROPIC_API_KEY` gesetzt, rechnet Claude Code über die API ab statt über das Abo `[Seite]`. Vor Abo-Läufen prüfen, ob die Variable leer ist. Angebote für Zusatzguthaben oder „overage“ ablehnen.
* **Google Maps und Places bleiben gesperrt** (`AGENTS.md`), auch wenn Google dafür Gratis-Kontingente nennt.

## 2. Was unser Gemini-Schlüssel wirklich kann

Schlüssel aus `.env`, Gratis-Stufe. Je eine kleine Anfrage, `[Test]`:

| Aufruf | Ergebnis |
|---|---|
| Modelle auflisten | 200; die Liste enthält auch Modelle, die der Schlüssel **nicht** nutzen darf |
| `gemini-2.5-flash`, `gemini-2.5-flash-lite` | **404**, „no longer available to new users“ |
| `gemini-3.1-pro-preview` | **429**, Kontingent mit der Kennung `FreeTier`; laut Modellseite keine Gratis-Stufe `[Seite]` |
| `gemini-3.8-flash` mit Google-Suche | **429**; laut Preisseite keine Suche in der Gratis-Stufe `[Seite]` |
| `gemini-3.8-flash` ohne Werkzeuge und mit `url_context` | **503** (überlastet): weder bestätigt noch widerlegt, noch einmal testen. Gratis-Tokens laut Preisseite `[Seite]` |

Folgen:

* **Mit diesem Schlüssel gibt es derzeit keine geerdete Google-Suche.** Die 500 Gratis-Suchen pro Tag auf 2.5 Flash und Flash-Lite `[Seite]` helfen nicht, weil der Schlüssel beide Modelle nicht nutzen darf.
* **Ab 01.12.2026** leitet Google `gemini-2.5-flash` auf `gemini-3.5-flash-lite` um und `gemini-2.5-pro` auf `gemini-3.8-flash` `[Seite]`. Im Lab stehen die 2.5er-Modelle noch als Standard (u. a. Research, Lacunar, Mark, Suchdienst).
* **Der Lab-Zähler „5000 frei“ (`runner.py --status`) zählt nur lokal und beweist kein Guthaben.** 5.000 freie Suchen im Monat gibt es ab Gemini 3 nur in der **bezahlten** Stufe. Sie gelten für alle Modelle gemeinsam und zählen je Suchanfrage, danach kosten 1.000 Anfragen 14 USD `[Seite]`. Die bezahlte Stufe verlangt ein Abrechnungskonto und mindestens 5 USD Vorauszahlung `[Seite]`.
* Grenzen gelten **je Projekt, nicht je Schlüssel** `[Seite]`. Weitere Schlüssel im selben Projekt bringen nichts. Keine zusätzlichen Konten oder Projekte anlegen, um Grenzen zu umgehen.
* Neue AI-Studio-Schlüssel sind seit 28.05.2026 „auth keys“; uneingeschränkte alte Schlüssel lehnt die API ab `[Seite]`.

**Rechtliche Punkte (vor Ausbau klären):**

* Die Bedingungen verbieten unter anderem, geerdete Ergebnisse zu cachen oder auszuwerten, und erlauben das Speichern nur in aufgezählten Fällen `[Seite]`. Das Lab archiviert Rohantworten. **Félix muss klären, ob das zulässig ist, bevor die geerdete Suche wieder läuft.** Für Belege die Originalseite selbst lesen und zitieren.
* Für Nutzer im EWR gelten laut Bedingungen auch bei kostenloser Nutzung die Datenregeln der bezahlten Dienste. Eine API-Anwendung für Nutzer im EWR darf aber nur bezahlte Dienste verwenden `[Seite]`. Die öffentliche Amélie-Seite ruft deshalb keine Gratis-API auf.

## 3. Die drei Abos

| Abo | CLI `[lokal]` | Nutzen für Amélie | Grenze |
|---|---|---|---|
| **Claude Pro** | `claude` 2.1.332 (`-p`, `--json-schema`) | Orchestrator, Reviewer, Bibliothekar, Code | 5-Stunden- und Wochenlimit, **gemeinsam** für App und Claude Code `[Seite]` |
| **ChatGPT Plus** | `codex` 0.172.0, mit ChatGPT angemeldet (`codex exec`, `--output-schema`, `-o`) | zweite unabhängige Engine, Gegenprüfung, Code | Codex und ChatGPT Work teilen sich ein Kontingent `[Seite]`; Deep Research hat einen Zähler in der App, Monatszahl nicht genannt `[Seite]` |
| **Google AI Pro** | `agy` 1.4.2 (`-p`, `--json-schema`, `--mode plan`) | dritte Engine, breite Recherche, lange Dokumente | 5-Stunden- und Wochenlimit; ob App und `agy` denselben Topf nutzen, ist nicht geklärt `[Seite]` |

* **`agy` statt `gemini`:** Für Gratis- und Google-One-Nutzer hat die Antigravity CLI die Gemini CLI am 18.06.2026 abgelöst `[Seite]`. `gemini` 0.65.0 ist noch installiert, aber nicht als Weg einplanen. Anmeldung und Websuche von `agy` sind **nicht getestet**.
* **Codex:** OpenAI empfiehlt für Automatisierung API-Schlüssel und rät bei öffentlichen Repos vom ChatGPT-Login in CI ab `[Zusammenfassung]`. Das Abo also nur lokal nutzen, von Hand gestartet, nie in GitHub Actions.
* **Orchestrieren kann jeder der drei.** Pro Runde führt aber nur **einer**. Wer gerade am meisten Kontingent hat, übernimmt die Leitung; die anderen liefern zu.

## 4. Google-Extras, die sich lohnen könnten

| Angebot | Bedingung | Wofür in Amélie | Rat |
|---|---|---|---|
| **10 USD Cloud-Guthaben im Monat** über das Google Developer Program, in AI Pro enthalten `[Seite]` | Guthaben abrufen. Genannt werden AI Studio, „Gemini platform“ und alle Google-Produkte; ob es die Suche und die 5 USD Vorauszahlung deckt, ist **offen** | bezahlte Gemini-Stufe mit 5.000 freien Suchen | **zuerst prüfen**, siehe §8 |
| BigQuery: 1 TiB Abfragen und 10 GiB Speicher im Monat `[Seite]` | öffentliche Datensätze; Abrechnung nur, wenn man über die Gratis-Menge hinausgeht `[Seite]` | Datentests, z. B. Patente als Besetzt-Signal | bei Bedarf; vor jeder Abfrage die Datenmenge per `--dry_run` schätzen und `--maximum_bytes_billed` setzen |
| Earth Engine Community: 150 EECU-Stunden im Monat, keine Abrechnung `[Seite]` | nur nichtkommerziell, jährliche Bestätigung | Geo- und Umwelt-Dosen | bei passender Dose; **nie** für Ventures |
| Data Commons API `[Seite]` | eigener Schlüssel, Quellenangabe Pflicht; Grenze nicht genannt | Statistik als Ground Truth | gut geeignet |
| Fact Check Tools API, Books API `[Seite]` | Schlüssel; Grenzen nicht genannt | vorhandene Faktenchecks, Literatur | bei Bedarf |
| YouTube Data API: 100 Suchen am Tag, 10.000 Einheiten für die übrigen Endpunkte `[Seite]` | Cloud-Projekt und Schlüssel | Besetzt-Prüfung bei Spielen und Lehrvideos | bei Bedarf |
| Vision (1.000 Einheiten im Monat), Natural Language (5.000) `[Seite]` | **Abrechnungskonto**, Mehrverbrauch kostet | OCR-Test mit wenigen Scans | nachrangig; Abo-Modelle lesen Bilder auch |
| Cloud Run, Firestore, e2-micro u. a. `[Seite]` | Abrechnungskonto, teils nur US-Regionen | Hosting | **nicht nötig**, Amélie ist statisch |

**Nicht einplanen:** Custom Search JSON API (für Neukunden geschlossen, Ende 01.01.2027) `[Seite]` · 300-USD-Willkommensguthaben (gilt nicht für Gemini API und AI Studio) `[Seite]` · Knowledge Graph Search API (wird abgelöst) `[Seite]` · Maps/Places (gesperrt). Für die Vertex-Suche („Agent Search“) ließ sich kein Gratis-Kontingent belegen.

**Vor jedem neuen Google-Dienst mit Abrechnungskonto:** Félix fragen, harte Nutzungsgrenzen setzen, dann erst aktivieren. Eine Budget-Warnung allein stoppt keine Kosten.

## 5. Gratis-Schlüssel: neue Anbieterliste

Namen aus `.env` (Werte nie ausgeben). „Schlüssel da“ heißt nur: Eintrag vorhanden. Getestet sind bisher nur Gemini und Tavily.

| Anbieter | Schlüssel da | Befund | Nächster Schritt |
|---|---|---|---|
| Gemini API | ja | siehe §2 | `gemini-3.8-flash` ohne Werkzeuge noch einmal testen |
| OpenRouter | ja | `:free`-Modelle: 20 Anfragen/min, 50/Tag; 1.000/Tag, sobald insgesamt 10 Credits gekauft wurden `[Seite]` | `npm run credits`, dann ein kleiner Testlauf |
| Mistral | ja | Laut Seite enthält der Gratis-Modus **keinen API-Zugang** `[Seite]`. Das widerspricht `models.local.json` (Experiment-Stufe mit Training-Opt-in) | in der Konsole klären; bis dahin nur Öffentliches senden |
| Hugging Face | ja | Gratis-Konten bekommen kein Monatsguthaben `[Seite]` | nicht einplanen |
| xAI (`GROK_API_KEY`) | ja | nicht recherchiert; das Lab nutzt ihn als **automatischen Ersatz** bei 429 | Guthaben und Kosten vor dem nächsten Lab-Lauf klären |
| DeepSeek API | nein (nur `DEEPSEEK_PROVIDER`) | keine Gratis-Stufe genannt, die Such-API kostet `[Seite]` | nur der Chat im Browser (§6) |
| Groq (nicht xAI Grok) | nein | Seite gelesen, Zahlen keiner Stufe sicher zuzuordnen | möglicher Neuzugang, im Konto prüfen |
| Cerebras | nein | nur 5 USD Testguthaben für 30 Tage, Zahlungsmittel nötig `[Seite]` | nicht einplanen |
| GitHub Models | – | am 30.07.2026 eingestellt `[Seite]` | streichen |

**Such-APIs** (nur für Tavily ist ein Schlüssel da):

| Dienst | Gratis | Karte |
|---|---|---|
| **Tavily (eingerichtet)** | Tarif „Researcher“, 1.000 Credits im Monat, kein Nachkauf eingerichtet `[Test]`; einfache Suche 1, erweiterte 2 Credits `[Seite]` | nein `[Seite]` |
| **Exa** | 10 USD Guthaben im Monat (bis 2.500 Lite-Suchen) | nein `[Seite]` |
| Serper | 2.500 Anfragen; ob einmalig oder monatlich, ist nicht belegt | nein `[Seite]` |
| Brave | Angaben widersprechen sich (20 oder 5 USD im Monat) | vermutlich ja `[Zusammenfassung]` |

### Tavily: eingerichtet am 30.11.2026

* **In Claude Code:** CLI `tvly` 1.0.2 und sechs Tavily-Skills, global nur für Claude Code installiert. Anmeldung in `~/.tavily/config.json` (Rechte 600). Testsuche mit 10 Treffern `[Test]`.
* **API-Agenten:** `web_search` in `scripts/agent-kit.mjs` nutzt Tavily, sobald `TAVILY_API_KEY` in `.env` steht, und hat Vorrang vor dem Lab-Suchdienst. Immer einfache Suche (1 Credit). Fehler heißen „nicht geprüft“. Tests können den Schlüssel nicht verwenden (`vitest.config.ts`).
* **Nicht ausführen:** `tvly set-default` (schaltet die eingebaute Websuche von Claude Code und Codex ab). `tvly research`, `crawl`, wiederkehrende Suchen (`tavily-monitor`) und große Listen nur nach Ja von Félix. Verbrauch im Tavily-Konto ansehen.
* **Bedingungen** (Stand 04.05.2026, teils nur `[Zusammenfassung]`): Nutzung für eigene interne Zwecke, auch in KI-Werkzeugen. Zum **Speichern oder Veröffentlichen von Ergebnissen wurde keine klare Regel gefunden**. Deshalb keine Rohantworten und keine Trefferauszüge ins Repo, sondern die Originalseite öffnen und diese zitieren. Laufakten bleiben lokal (`06-suche/agent-runs/`, git-ignoriert).
* **Grenzen der Bedingungen:** Ergebnisse nicht für medizinische Diagnosen oder Behandlungen und nicht für Rechtsberatung nutzen `[Seite]`. Das betrifft Tika und Jobcenter-Themen.
* **Datenschutz** (Stand 24.11.2025): US-Anbieter, darf Suchanfragen zur Verbesserung nutzen und an Drittanbieter wie Google weitergeben `[Seite]`. Nur öffentliche, neutrale Fragen senden, nichts Persönliches und nichts aus Ventures.

### Viele Suchen: JSON-Auftrag an Félix

Regel von Félix (30.11.2026): **2 bis 3 Suchen macht ein Agent selbst. Mehr wird ein JSON-Auftrag.** Im Kit ist das eine harte Grenze von 3 `web_search`-Aufrufen je Lauf, auch für Unter-Agenten. Für native Agenten gilt sie als Regel. Sie geht älteren Suchbudgets in Skills und Agentendefinitionen vor.

1. Zuerst `bib find`, dann die wichtigsten 2 bis 3 Fragen selbst suchen.
2. Den Rest in **eine** Datei je Runde schreiben: `06-suche/agent-runs/<runde>/suchauftrag.json` nach `06-suche/suchauftrag.vorlage.json`. Doppelte Fragen zusammenfassen, nach `prioritaet` ordnen (1 zuerst). CLI-Agenten können nicht schreiben und listen die Fragen im Bericht auf; der Orchestrator legt die Datei an.
3. Félix den vollständigen Pfad nennen und **anhalten**. Keine Urteile vorwegnehmen: Ungesuchtes bleibt `unklar`.
4. Félix füllt die Datei aus. Danach sind die Treffer unbestätigte Spuren: Die wichtigen Links selbst öffnen, erst dann gilt `[Seite]`. `ohne_treffer` allein reicht nicht für `frei`.

**Reserve:** Exa als zweiter Index, falls Tavily nicht reicht. Vorher die Bedingungen lesen.

### Werkzeuge für Anbieter und Schlüssel

| Werkzeug | Was es kann | Rat |
|---|---|---|
| **`npm run vergleich -- models --check`**, **`npm run credits`** | schon da: Konfiguration prüfen (ohne Modellaufruf) und Verbrauch anzeigen; der genaue Stand kommt nur von OpenRouter | **jetzt nutzen** |
| OpenRouter | ein Schlüssel für viele Modelle | **jetzt nutzen**, Schlüssel ist da |
| SOPS (MPL-2.0) | verschlüsselt `.env`-Dateien, z. B. mit age; kein Server `[Seite]` | nur wenn Schlüssel auf mehrere Rechner müssen. Bis dahin: `.env` (git-ignoriert) plus Passwortmanager |
| `llm` von Simon Willison (Apache-2.0) | Schlüsselverwaltung, Plugins und Protokoll auf der Kommandozeile `[Seite]` | optional, für Einzelfragen |
| LiteLLM Proxy (MIT) | ein Endpunkt mit Budgets und Ausweichmodellen; eigener Server `[Seite]` | **noch nicht**: zu viel Betrieb für eine Person |

Die oft zitierte Liste `cheahjs/free-llm-api-resources` liefert 404. Kopien davon nicht ungeprüft übernehmen.

**Regeln für Schlüssel:** Nie in Chat, Browser-KI, Git, Logs oder Prompts. Im Register stehen nur Anbieter, Variablenname, Zweck, Grenze und Prüfdatum. Nicht mehr genutzte Schlüssel beim Anbieter widerrufen.

## 6. Browser-Dienste (ohne Konsole)

| Dienst | Stärke | Einsatz |
|---|---|---|
| **NotebookLM / Gemini Notebook** | arbeitet auf ausgewählten Quellen; AI Pro: 500 Notebooks mit je 300 Quellen `[Seite]` | lange Normen, PDFs und Antworten **nach** der Quellenwahl |
| **Gemini Deep Research** | breite Websuche; keine feste Tageszahl, gilt als teuer fürs Kontingent `[Seite]` | Feldüberblick am Anfang, Empfängersuche |
| **ChatGPT Deep Research** | zweiter, unabhängiger Bericht | Gegenprobe zur **stärksten** Idee |
| **Claude (App)** | Prüfung, Text; Verfügbarkeit von „Research“ in Pro nicht belegt | teilt das Limit mit Claude Code, deshalb sparsam |
| **DeepSeek (Chat)** | zusätzliche Perspektive; Bedingungen und Datenschutz nicht geprüft | nur Öffentliches, z. B. Gegenargumente zu einer Idee |

**Übergabe mit nur einem Kopierschritt:**

1. Der Orchestrator schreibt **einen** fertigen Auftrag: Frage, Suchgrenzen, gewünschtes Format. Ohne Amélie-Interna, fremde Personendaten oder Schlüssel.
2. Félix startet ihn im Browser und speichert **das ganze Ergebnis mit Links** als Datei im Rundenordner (§7), Name `<dienst>-<thema>.md`. Geht ein Export, dann diesen statt Kopieren.
3. Ein Agent liest die Datei als **unbestätigte Spur**. Er öffnet die wichtigen Links selbst. Ein Browser-Bericht zählt nie allein als `[Seite]` und fällt kein Existenzurteil.

Browser-Dienste nicht mit Skripten fernsteuern, bevor die Bedingungen geprüft sind.

**Nie in Gratis- oder Browser-Dienste:** Ventures-Material, Empfängerdaten, Mailentwürfe, private Lab-Inhalte, Gesundheitsdaten. Die Gemini-Bedingungen verbieten außerdem den Einsatz der API in klinischer Praxis und für medizinischen Rat `[Seite]`; das ist für Tika wichtig.

## 7. Parallel forschen ohne Branches

**Empfehlung: Dateien statt Chat. Viele schreiben je ihr eigenes Ergebnis, einer führt zusammen.** Git-Branches bleiben für Code. Für Recherche sind sie unpraktisch: Alle Läufe hängen an dieselben Protokolle an und erzeugen Konflikte. Außerdem sehen sich getrennte Branches nicht.

Während der Suche sollen die Agenten **nicht** miteinander reden. Ein Doppelfund zählt in Amélie nur, weil die Engines unabhängig suchen. Reden sie vorher, ist er wertlos.

```
1 Auftrag (Orchestrator)       auftrag.md + Schema, höchstens 3 Suchen je Agent
                               mehr nötig: suchauftrag.json an Félix (§5)
      ├─ claude → claude.json
      ├─ codex  → codex.json    parallel, unabhängig, nur lesend
      ├─ agy    → agy.json
      └─ Browser → gemini-….md, notebooklm-….md
2 Merge                        erst wenn alle fertig oder abgelaufen sind
3 Gegenprüfung                 ein anderer Anbieter als der Finder
4 Bibliothekar                 einziger Schreiber, bib mit --dry-run
5 Ein Commit                   Ergebnis, nicht Zwischenstände
```

* **Ort:** `06-suche/agent-runs/<runde>/` (git-ignoriert, also **nicht gesichert**). Was bleiben soll, überführt der Bibliothekar in die Register. Ventures gehören nicht hierher.
* **Eine Datei je Agent und Lauf**, erst als `.tmp` schreiben und fertig umbenennen, nie überschreiben. Im Kopf: Agent, Anbieter, Modell, Start, Ende, Suchen, gelesene Seiten, Status (`ok`, `limit`, `fehler`). Limit oder Fehler heißt nie „nichts gefunden“.
* **Nur lesend starten.** Die Ausgabe speichert der Starter, nicht der Agent. Niemals `--dangerously-skip-permissions` oder ein Gegenstück: Agenten, die fremde Webseiten lesen, können eingeschleuste Anweisungen ausführen.
* **Den Vertrag gibt es schon:** `candidates` in `scripts/crew/contracts.mjs`. Für die CLIs daraus ein JSON-Schema ableiten, keinen zweiten Vertrag erfinden.
* **Lab → Amélie:** Den Eingang gibt es schon (`docs/lab-intake.md`): unveränderliche Belege plus `bib lab claim` mit Frist. Er verteilt fertige Chargen zur Prüfung. **Die Sperre gilt nur innerhalb einer Arbeitskopie**, nicht zwischen Rechnern oder Klonen.
* **Zwischen Rechnern oder Cloud-Sitzungen:** jede Aufgabe als GitHub-Issue mit genau einem Verantwortlichen, das Ergebnis als eine neue Datei per PR. Private Inhalte nicht ins öffentliche Repo.

### Fertige Projekte für Agenten-Kommunikation

| Projekt | Befund `[Seite]` | Rat |
|---|---|---|
| Claude Code Agent Teams | experimentell, Postfächer und Aufgabenliste mit Sperre; andere Anbieter nicht beschrieben, nicht mit `-p` | nur für reine Claude-Runden; hoher Verbrauch |
| `RobertTLange/headless-cli` (Apache-2.0) | startet Claude, Codex, Antigravity u. a. einheitlich; hat `--allow read-only`. Vorsicht: `--billing auto` kann nach dem Abo-Limit auf bezahlte Abrechnung wechseln | **bester Kandidat** für einen späteren Versuch, ohne `--billing auto`; Code vorher lesen |
| `zetbrush/multiagents` (MIT) | echte Nachrichten über einen Server; startet `agy` mit `--dangerously-skip-permissions` und gibt Codex-Aktionen pauschal frei | **nicht nutzen** |
| `AllanFeosar/agent-team-scaffold` (MIT) | dateibasiert wie unser Plan; Worker laufen mit umgangenen Freigaben | nur als Ideenquelle |
| `mcp_agent_mail` (Python abgelöst, Rust aktuell) | Postfächer und Datei-Reservierungen, die nur Hinweise sind. **Lizenz: MIT mit Zusatz, der OpenAI, Anthropic und für sie Handelnden keine Rechte gibt**, mit weitem Nutzungsbegriff | **nicht installieren**, solange die Lizenzfrage offen ist |
| A2A (Apache-2.0) | Protokoll für Dienste über HTTP, nicht für lokale CLIs | zu groß für unseren Zweck |

Ein Nachrichtendienst lohnt sich erst, wenn Agenten **während** der Arbeit aufeinander reagieren müssen. Das betrifft eher Code als Recherche.

## 8. Plan

**Kontingent einteilen:** ein Thema je Runde. Höchstens ein Feldüberblick per Deep Research, drei unabhängige Suchen und eine Gegenprüfung der besten ein bis zwei Ideen. Die Teamrunde hat vier Engines: Je Runde drei auswählen, je eine für Claude, Codex und `agy`, und wechseln. Die teuerste Arbeit kommt erst nach dem Besetzt-Test. Bei einem Limit wird pausiert oder sichtbar der Anbieter gewechselt, nie automatisch bezahlt.

| Schritt | Wer | Fertig, wenn |
|---|---|---|
| 1 | Félix | In AI Studio und im Developer Program geklärt: Ist das 10-USD-Guthaben abrufbar? Deckt es Gemini API und Suche? Braucht es trotzdem 5 USD? **Noch nichts bezahlen** |
| 2 | Félix | Anbieterliste in §5 durchgesehen: behalten, widerrufen oder neu. Tavily ist entschieden und eingerichtet |
| 3 | Agent | Jeder behaltene Anbieter mit **einer** kleinen Anfrage getestet, Ergebnis mit Datum in §5 |
| 4 | Agent | Kleiner Startversuch: ein Thema, `claude`, `codex` und `agy` nur lesend, je ein gültiges `candidates`-JSON. Suche und Freigaben jeder CLI geprüft. **Keine Buchung** |
| 5 | Agent | Nur wenn Schritt 4 klappt: kleiner Starter mit Zeitlimit und Tests. Sonst `headless-cli` prüfen |
| 6 | Agent | **Erledigt am 30.11.2026:** `web_search` läuft über Tavily, mit Grenze und Tests |
| 7 | Agent, Lab-Repo | 2.5er-Standards ersetzen, Suchdienst auf den gewählten Weg umstellen, Suchzähler und Grok-Ersatz prüfen, Lab-Anleitungen angleichen |
| 8 | alle | Nach drei Runden vergleichen: bestätigte neue Quellen, Doppelfunde, falsche „frei“-Urteile, Handgriffe von Félix. Dann die Aufteilung anpassen |

**Offene Entscheidungen (Félix):** bezahlte Gemini-Stufe ja oder nein · Archivierung geerdeter Antworten · Verfahren für Mark und Ventures ohne Vertex (nicht in Gratis- oder Browser-Dienste).

## 9. Quellen (gelesen am 30.11.2026)

* Gemini: [Preise](https://aistudio.google.com/docs/pricing) (teils nur Zusammenfassung; oben stehen nur wörtlich belegte Angaben) · [Grenzen](https://aistudio.google.com/docs/rate-limits) · [Suche](https://aistudio.google.com/docs/google-search) · [Abrechnung](https://aistudio.google.com/docs/billing) · [Abschaltungen](https://aistudio.google.com/docs/deprecations) · [Schlüssel](https://aistudio.google.com/docs/api-key) · [Bedingungen](https://aistudio.google.com/docs/terms) · Modellseiten [2.5 Flash](https://aistudio.google.com/docs/models/gemini-2.5-flash), [2.5 Flash-Lite](https://aistudio.google.com/docs/models/gemini-2.5-flash-lite), [3.1 Pro](https://aistudio.google.com/docs/models/gemini-3.1-pro-preview)
* Google Cloud und Daten: [Free Tier](https://docs.cloud.google.com/free/docs/free-cloud-features) · [BigQuery Public Data](https://docs.cloud.google.com/bigquery/public-data) · [Custom Search](https://developers.google.com/custom-search/v1/overview) · [Earth Engine](https://developers.google.com/earth-engine/guides/noncommercial_tiers) · [Data Commons](https://docs.datacommons.org/api/) · [Fact Check](https://developers.google.com/fact-check/tools/api) · [Books](https://developers.google.com/books/docs/v1/using) · [YouTube](https://developers.google.com/youtube/v3/determine_quota_cost) · [Knowledge Graph](https://developers.google.com/knowledge-graph). Die Preisseiten von BigQuery, Vision, Translate und Agent Search waren **nicht lesbar**.
* Abos: [Google AI](https://one.google.com/about/google-ai-plans/) · [Developer Program](https://developers.google.com/program/plans-and-pricing) · [Gemini-App](https://support.google.com/gemini/answer/16275805) · [NotebookLM](https://support.google.com/notebooklm/answer/16213268) · [Antigravity](https://antigravity.google/docs/plans) · [Gemini CLI](https://geminicli.com/docs/resources/quota-and-pricing/) · [Claude Pro](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan) · [Claude Code im Abo](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan) · [ChatGPT/Codex](https://learn.chatgpt.com/docs/pricing) · [Codex nicht interaktiv](https://learn.chatgpt.com/docs/non-interactive-mode) · [Deep Research](https://help.openai.com/en/articles/10500283-deep-research-faq)
* Anbieter: [OpenRouter](https://openrouter.ai/docs/api/reference/limits) · [Mistral](https://docs.mistral.ai/deployment/ai-studio/tier) · [Hugging Face](https://huggingface.co/docs/inference-providers/pricing) · [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing) · [Groq](https://console.groq.com/docs/rate-limits) · [Cerebras](https://inference-docs.cerebras.ai/support/rate-limits) · [GitHub Models](https://docs.github.com/en/github-models/use-github-models/prototyping-with-ai-models) · Tavily ([Credits](https://docs.tavily.com/documentation/api-credits), [Suche](https://docs.tavily.com/documentation/api-reference/endpoint/search), [Bedingungen](https://www.tavily.com/terms), [Datenschutz](https://www.tavily.com/privacy)) · [Exa](https://exa.ai/pricing) · [Serper](https://serper.dev) · [Brave](https://brave.com/search/api/)
* Werkzeuge: [LiteLLM](https://docs.litellm.ai/docs/simple_proxy) · [SOPS](https://github.com/getsops/sops) · [llm](https://github.com/simonw/llm) · [Agent Teams](https://code.claude.com/docs/en/agent-teams) · [headless-cli](https://github.com/RobertTLange/headless-cli) · [multiagents](https://github.com/zetbrush/multiagents) · [agent-team-scaffold](https://github.com/AllanFeosar/agent-team-scaffold) · [mcp_agent_mail_rust](https://github.com/Dicklesworthstone/mcp_agent_mail_rust) · [A2A](https://github.com/a2aproject/A2A)
