# Prototype Fund: Abgleich mit unseren Ideen (30.11.2026)

**Status: ausgewertet am 30.11.2026 (zweiter Durchgang).** Ergebnis direkt hier. Der Vorfilter weiter unten ist der erste Durchgang; gilt etwas anderes, zählt dieses Ergebnis.

## Ergebnis (Auftrag Félix: Doppeltes auf den Friedhof)

Alle 433 Titel gelesen (einige am Ende gekürzt) und mit den Namen unserer ungepackten Ideen verglichen. Neun ähnliche Projekte direkt mit unseren Ideen verglichen, dazu die drei Vorab-Kandidaten. Projektseiten in Auszügen gelesen, **keine Abschlussberichte, kein Praxistest**. Kein Treffer heißt weiterhin nicht `frei`. Totenscheine in `src/data/graeber.json`.

| Begraben | Grund |
|---|---|
| `private-voice-memo-transcriber` | Transcribee-Desktop (in Entwicklung, wird gefördert) |
| `local-offline-ai-docs` | DocDialog |
| `neighborhood-tool-lending-tracker` | CommonsBooking (wird gepflegt) |
| `encrypted-p2p-backup-mesh` | Cobox (ruht, Spur für Constraint Release) |
| `rural-fire-brigade-water-map` | Waldbrand-App-Baukasten |
| `balcony-solar-shading-simulator` | eigenes Duplikat des Grabs `balkonsolar-verschattung` |

| Nicht begraben | Unterschied |
|---|---|
| `klarlokal` (Dose) | Open Legal Tech ist ein regelbasiertes Werkzeug, das Beratungen selbst hosten; KlarLokal übersetzt offline im Browser. **Näher dran ist Zetteln** (steht schon in der Dose, aber mit Cloud). **Félix: keine weitere Prüfung**, die Dose soll durch MappingTheLaw abgelöst werden; noch nicht begraben |
| `pantry-expiration-recipe-optimizer` | Food Rescue App beurteilt die Haltbarkeit per Barcode; unsere Idee verwaltet Vorräte und schlägt Rezepte vor |
| `local-food-pantry-demand-board` | OpenFoodBank vermittelt Überschüsse (Angebot), unsere Idee zeigt den Bedarf: naher Nachbar |
| `hearing-aid-frequency-balance-tester` | ConversationFit und Open Hearing Project passen den Klang an, unsere Idee testet das Hören: naher Nachbar |
| `medical-report-jargon-translator` | Symp-lator übersetzt Symptome, keine Arztbriefe |
| `self-hosted-family-vault` | memoorje regelt den digitalen Nachlass, keine Fotosammlung |

## MappingTheLaw (Amélie-Idee, eigenes Projekt)

**Einordnung (Félix, 30.11.2026):** MappingTheLaw zählt zu den Amélie-Ideen. Félix setzt es selbst um, es wird nicht verschenkt: **keine Dose und kein Grab**.

[MappingTheLaw](https://github.com/felixinberlin/MappingTheLaw) ist ein offener Wissensgraph zum Sozialrecht mit Fundstellen und Geltungszeitraum. Code unter Apache-2.0, Daten unter CC BY 4.0, **fachlich noch nicht geprüft**. Die Stichwortsuche in Dosen, Kandidaten, Gräbern und 201 Beschreibungen von Lab-Ideen fand **keine Idee mit demselben Kern, also kein Grab**.

* **Für neue Ideen:** Ein offener Wissensgraph oder ein Normenregister zum Sozialrecht ist ab jetzt `besetzt` durch den eigenen Bestand.
* **Anwendungen sind kein Duplikat.** `meldeversaeumnis-zaehler` zählt Termine, `kdu-grenzen-register` sammelt kommunale Mietgrenzen. Beide könnten auf MappingTheLaw aufbauen (der Zähler als Teil der Jobcenter-Hilfe). Der Zähler wurde außerdem schon als Modul der Jobcenter-Hilfe gebaut; er ist deshalb seit 30.11.2026 als **selbst gebaut** begraben, nicht als gescheitert.
* **Recherche gehört ins Projekt:** Standards und Anbindungen stehen im [Standards-Plan](https://github.com/felixinberlin/MappingTheLaw/blob/main/docs/standards-plan.md) und in `docs/` dort. In Amélie nicht doppelt recherchieren. Projekte wie OpenLegalData sollen dort eingebunden werden (Félix, 30.11.2026).
* Beim Nachnutzen die Lizenzen und Quellenangaben beachten. Es ersetzt keine Rechtsberatung.

## Was gemacht wurde (erster Durchgang)

* [Projektliste](https://www.prototypefund.de/projects) vollständig durchgeblättert (22 Seiten, `robots.txt` erlaubt es, normaler Abruf). Die Seite nennt 436 Projekte, ausgelesen sind **433**; die Lücke von 3 ist nicht geklärt. In der Maurer-Runde war die Liste noch durch eine Sicherheitsprüfung gesperrt.
* Verglichen mit 46 Dosen und 164 ungepackten Kandidaten, nur über **Titel, Untertitel und Kurztexte**. Die 77 automatischen Treffer sind überwiegend Rauschen, der Zahlenwert sagt nichts über Ähnlichkeit. Dazu Stichwortsuche in den Titeln und Sichtung von Hand. **Kein Treffer heißt nicht `frei`.** Der Friedhof wurde nicht systematisch verglichen.
* Von sieben Projektseiten wurde nur der **Anfang** gelesen. Abschlussberichte, Code und heutiger Zustand sind ungeprüft.
* Die ausgelesene Liste (Titel, Kürzel, Runde, Themen; ohne Personen) liegt nur lokal in `06-suche/agent-runs/prototype-fund-2026-11-30/projekte.json` (git-ignoriert). Auf anderen Rechnern einmal `npm run fund -- update` ausführen.

## Für alle Forscher: der Fund als Wissensspeicher

```sh
npm run fund -- update              # Übersicht holen, nur lokal; bei Bedarf, höchstens monatlich
npm run fund -- find transkri       # Wortteile; mehrere = alle müssen passen; Exit 2 = Treffer
npm run fund -- show <slug>         # eine Projektseite: Lizenz, Repos, Textanfang
npm run fund -- status <slug>       # GitHub: letzter Push, archiviert, nicht erreichbar
```

Die API-Agenten (`npm run agent`) haben dieses Werkzeug noch nicht. Dort führt der Orchestrator die Abfrage aus.

1. **Schon gemacht?** Vor jeder neuen Idee `find` mit mehreren kurzen Wortteilen. Gesucht wird nur in Titel, Untertitel und Themen. Ein Treffer ist ein Signal; kein Treffer heißt nicht `frei`.
2. **Ideen mischen:** Ein Projekt kann als Anregung dienen (Bisoziation: nur als zweiter Rahmen B). Was ist neu, und für wen? Das Ursprungsprojekt immer nennen.
3. **Code nutzen:** Es gilt die Lizenz **im Repo**, nicht nur die auf der Projektseite. Auch MIT-Code bleibt MIT und behält Vermerk und Lizenztext, er wird nie CC0. GPL- und AGPL-Code nicht in Amélie einbauen, sondern verlinken oder im Ursprungsprojekt mitarbeiten. Ohne klare Lizenz keinen Code übernehmen.
4. **Eingeschlafene Projekte:** gute Spuren für Constraint Release (Engine 4). Was hat das Projekt gestoppt, und **was hat sich seitdem nachweislich geändert**? Erst nach Nachfolger, neuem Repo und Website suchen. Vor einer Wiederbelebung Félix fragen. Gibt es noch ein Team, ist es der erste mögliche Empfänger, nicht ein Konkurrent.

**Keine Vorwürfe:** Ein altes oder verschwundenes Repo beweist keinen Missbrauch. Das Projekt kann fertig, umgezogen oder umbenannt sein, und die Förderung ist zeitlich begrenzt. Nur Fakten mit Datum festhalten („letzter Push …, geprüft am …“), keine Rangliste, keine Liste „gescheiterter“ Projekte und keine Aussagen über Personen.

## Zuerst prüfen

| Unsere Idee | Gefördertes Projekt | Was bekannt ist | Prüffrage |
|---|---|---|---|
| `private-voice-memo-transcriber` (Kandidat) | [Transcribee-Desktop](https://www.prototypefund.de/projects/transcribee-desktop), Jahrgang 02, gefördert seit 01.06.2026 | transkribiert Audio und Video lokal | **Stärkstes Signal.** Bleibt nur das Formatieren als Notiz oder Liste? Reicht das? |
| `klarlokal` (Dose) | [Open Legal Tech](https://www.prototypefund.de/projects/open-legal-tech), 2021, MIT | hilft bei der Kommunikation mit Behörden, nennt unverständliche Bescheide als Problem | Überschneidung und Stand der Dose prüfen. Ist der MIT-Baustein `django-legal-advice-builder` nutzbar? |
| `pantry-expiration-recipe-optimizer` (Kandidat) | [Food Rescue App](https://www.prototypefund.de/projects/die-realmhd-app), 2020, MIT | zeigt, wie lange Lebensmittel haltbar sind | Haltbarkeit überschneidet sich. Sind Kassenbon und Rezepte eine echte Restlücke? Läuft die App noch? |

## Danach, eher Nachbarn oder Bausteine

| Unsere Idee | Gefördertes Projekt | Einschätzung ohne Urteil |
|---|---|---|
| `medical-report-jargon-translator` (Kandidat) | [Symp-lator](https://www.prototypefund.de/projects/symp-lator), 2023, GPL-3.0 | übersetzt **Symptome** in andere Sprachen, erklärt keine Arztbriefe: wohl andere Aufgabe |
| `local-offline-ai-docs` (Kandidat) | [SemanticDocuments](https://www.prototypefund.de/projects/semanticdocuments), 2024 | will Dokumente mit strukturierten Informationen versehen; ob es private Dokumente befragen kann, ist offen |
| `kartierlotse`, `eichflaechen-trainer` (Dosen) | [StayAlive – Insektencounter](https://www.prototypefund.de/projects/stayalive-insektencounter), 2019/20 | nur thematischer Nachbar (Insekten zählen mit KI) |
| `balkonsolar-verschattung` (hat schon ein Grab) | [OpenPV](https://www.prototypefund.de/projects/openpv), 2024, AGPL-3.0 | Solarpotenzial im Browser. Nur prüfen, ob es als weiterer Beleg ins Grab passt, **kein neues Grab** |

## Auftrag an den Bibliothekar (überholt, siehe Ergebnis)

1. **Keine neue Quelle anlegen.** Der Fund steht als `prototype-fund` im Register, bisher nur mit `https://bewerben.prototypefund.de` als URL. Die Projektliste als URL ergänzen und den Vorfilter im Verlauf vermerken. `quellen match` findet die Projektliste bisher nicht. Als Zugang eintragen: 22 Übersichtsseiten, `/projects` und `/projects/p2` bis `/p22`.
2. Den Status ehrlich halten: **Übersicht ausgelesen, Einzelprojekte nicht durchsucht.** `[Seite]` gilt nur für gelesene Abschnitte.
3. Die drei Ideen oben vom `idea-reviewer` prüfen lassen: Projektseite samt Abschlussbericht und Code öffnen. Das sind bekannte Adressen, dafür ist keine Suche nötig. Reicht das nicht, gilt die Grenze von 2 bis 3 Suchen, der Rest kommt in den JSON-Suchauftrag.
4. Vorher `npm run bib -- find --stamm <Begriff>`, dann Urteile mit `--dry-run` vorbereiten. Ohne klaren Beleg bleibt es `unklar`. Eine Dose wird nicht automatisch begraben.
5. Erst danach entscheiden, ob sich die zweite Tabelle lohnt. **Nicht alle 433 Seiten abrufen.**

**Sparsam:** ein Reviewer, danach ein Bibliothekar. Keine Teamrunde.
