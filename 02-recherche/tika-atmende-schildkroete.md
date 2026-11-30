# Tika – Die atmende Schildkröte

> **Stand 30.11.2026:** Tika ist ein eigenes Projekt von Félix Martínez und **keine Amélie-Dose** ([Repo](https://github.com/felixinberlin/atmende-schildkroete), MIT). Dieses Dokument ist eine **ungeprüfte Forschungsnotiz vom 06.11.2026**. Wirkungs-, Studien- und Rechtsangaben sind nicht unabhängig geprüft, sie belegen keine Wirkung von Tika und sind keine medizinische oder rechtliche Beratung. Nicht als Werbe- oder Produkttext verwenden. Die Mikrofon-Erkennung beruht auf [`@shiihaa/breath-detection`](https://github.com/shiihaa-app/breath-detection) von Felix Zeller / shii · haa (MIT).

*(englisch: Tika the Breathing Turtle — Low-Pressure Chelonian Respiration & Biofeedback)*

**Ein Satz:** Ein druckfreier, mathematisch stetig synchronisierter Atembegleiter für Jugendliche bei Angstzuständen und sensorischer Reizüberflutung, der das biologische Prinzip der Schildkrötenatmung (viszeraler Pendelschwung statt krampfhafter Brustkorbdehnung) mit generativen Meeresmandalas, lokaler Mikrofon-Atemerkennung und einer autarken Web-Audio-Engine verbindet.

**Stand:** 6. November 2026 · **Öffentlicher Quellcode:** [felixinberlin/atmende-schildkroete](https://github.com/felixinberlin/atmende-schildkroete)  
**Entwickler:** Félix Martínez  
**Test-Status:** 90 Unit-Tests (Vitest, 100% grün), Strict TypeScript, automatisierte GitHub Actions CI.

---

## 1. Das Problem mit konventionellen Atem-Apps

Klassische kommerzielle Entspannungs- und Atem-Apps (*Calm*, *Headspace*, *Apple Mindfulness*) scheitern bei akuter Panik, dissoziativen Zuständen oder neurodivergenter Reizüberflutung regelmäßig an vier kardinalen Konstruktionsfehlern:

1. **Metronomischer Zwang & Lufthunger (*Pseudodyspnoe*):**  
   Starre 4-4-4-4 Box-Breathing-Zähler oder schrumpfende Kreise zwingen den Nutzer zu künstlichen Atempausen. In akuter Erregung löst willkürliches Anhalten bei vollen oder leeren Lungen sofortige Hyperkapnie-Alarme (*false suffocation alarm*) aus. Der Nutzer glaubt zu ersticken und bricht panisch ab.
2. **Interozeptive Hypervigilanz:**  
   Die Aufforderung „Konzentriere dich ganz auf deine Brust und deinen Herzschlag“ verstärkt katastrophisierende Selbstbeobachtung („Schlägt mein Herz zu schnell? Bekomme ich genug Luft?“).
3. **Photophobie & Reizbombardement:**  
   Grelle pulsierende Neonkreise auf dunklen OLED-Displays überfordern pupillenerweiterte Augen im Sympathikotonus zusätzlich.
4. **Streak-Guilt & Gamification-Zwang:**  
   Tageszähler, Flammen-Icons und Push-Benachrichtigungen erzeugen Leistungsdruck. Verpasste Tage führen zu Schamgefühl und endgültigem Abbruch.

---

## 2. Der chelonische Durchbruch: Viszerale Hydrostatik

Meeresschildkröten (*Cheloniidae*) verkörpern die perfekte biologische Lösung für respiratorische Entlastung bei körperlicher Erstarrung:

- **Starrer Panzer (Carapace):** Da Rippen und Wirbelsäule fest mit dem Panzer verwachsen sind, **kann eine Schildkröte ihren Brustkorb nicht dehnen**.
- **Viszeraler Kolbenschwung:** Die Atmung erfolgt ausschließlich durch sanftes Vor- und Zurückschwingen der Bauchorgane (Eingeweide) über spezialisierte Zwerchfell- und Flankenmuskeln.
- **Hydrostatischer Schwebezustand:** Das Lungenvolumen steuert unmittelbar die Tauchtiefe im Wasser. Einatmen bedeutet sanftes Aufsteigen; Ausatmen lässt die Schildkröte schwerelos auf den Meeresgrund sinken.

Für den menschlichen Anwender bedeutet dies: Wenn die Brustmuskulatur in der Angst erstarrt (*thoracic gripping*), muss der Brustkorb nicht mit Gewalt geweitet werden. Das sanfte Loslassen des Bauches und die viszerale Schaukelbewegung genügen vollkommen.

---

## 3. Was im Projekt bereits implementiert ist

Das Repository **`atmende-schildkroete`** enthält eine produktionsreife, modulare Architektur:

1. **Reine parametrische Respirations-Engine (`src/breathing/core`):**  
   Mathematisch stetige, differenzierbare Abbildung der Zeitachse ($V(t) \in [0, 1]$). Null Ruckeln, null Sprünge bei Phasen- oder Geschwindigkeitswechseln.
2. **Kinematischer Schildkröten-Rig (Tika):**  
   12 bewegliche Gelenk-Pivots (Flossenrudern, Kehlsack-Pumpen, kraniale Streckung, Panzerhebung, Augenblinzeln).
3. **Anatomischer menschlicher Guide:**  
   Sichtbare Absenkung der Zwerchfellkuppel, Drehung der Rippenbogen, Flankendehnung und Luftstrom-Partikel.
4. **shii·haa Mikrofon-Biofeedback (`src/breathing/mic`):**  
   Lokale Audioanalyse via Web Audio API (FFT 4096, Frequenzband 150–2500 Hz, Spektralschwerpunkt-Klassifikation von Ein- und Ausatmung). Keine Audiodaten verlassen das Endgerät.
5. **Generative Meeresmuster (Sacred Geometry):**  
   Parametrische Spirographen-Pfade (*Gezeiten-Rosette, Box-Kristall, Nautilus-Mondspirale, Kelp-Blüte, Gleichklang-Acht, Seestern-Kranz*).
6. **Reisetagebuch & Mandala-Vektorexport:**  
   Lokale, nicht-bewertende Speicherung mit direktem Download der gewobenen Meeresmuster als SVG-Kunstwerk.
7. **Prozedurale Web-Audio-Synthese:**  
   Meeresrauschen (Pink Noise Filter), Sub-Bass-Ozeanbrandung, Klangschalen und Atemluft ohne externe Sample-Abhängigkeit.
8. **Autarker Standalone Single-File Player (`standalone/index.html`):**  
   Läuft ohne Node/Build-Server sofort in jedem Webbrowser.
9. **Extensible Plugin Registries:**  
   `CharacterRigRegistry`, `SoundProfileRegistry`, und `BreathingPatternBuilder` (Fluent-API).

---

## 4. Konkreter Forschungsauftrag an Amélie & Amélie-Lab

Amélie und das Amélie-Lab (Multi-Agenten-Suite: Independent Researcher, Blind Reviewer, Lacunar, Inversion, Scarcity, Mark) werden beauftragt, eigenständige Recherchen zu folgenden Vektoren durchzuführen:

### Vektor 1: Klinische Evidenz & Physiologie
- Welche empirischen Studien belegen den Vorteil viszeral/diaphragmal fokussierter Interventionen gegenüber forcierter Thoraxexpansion bei akuter Angst und Panikstörungen?
- Wie interagiert der *False Suffocation Alarm* (Klein 1993) mit den Parametern von Atem-Apps (Atempausen > 3s)?
- Gibt es quantitative Studien zur Herzratenvariabilität (HRV) und zum Baroreflex bei kontinuierlichen (ungehaltenen) Sinuswellen (z. B. Herz-Kohärenz 5.5s/5.5s)?

### Vektor 2: Sensorische & Neurodivergenz-freundliche UX
- Welche empirischen Erkenntnisse existieren zu *Streak Guilt* und Abbruchquoten bei Jugendlichen mit ADHS oder Autismus-Spektrum?
- Wie wirkt sich die visuelle Reduktion (gedämpfte Ozean-Palette, fließende biologische Bewegungen statt abstrakter Geometrie) auf die sensorische Reizfilterung aus?

### Vektor 3: Lokale Biofeedback-Audioanalyse & Regulatorik
- Abgrenzung von Wellness-Atemtraining zu Medizinprodukten nach EU-MDR (Klasse I / IIa): Wo genau verläuft die Trennlinie bei reiner Visualisierung des Atemflusses ohne diagnostische Klassifikation?
- Welche Genauigkeit erreichen Web-Audio-basierte Spektralschwerpunkt-Analysen bei nasaler vs. oraler Atmung im Feldversuch unter Alltags-Hintergrundgeräuschen?

### Vektor 4: Kommerzielle & Gemeinnützige Verankerung (Mark-Perspektive)
- Welche Förderprogramme (z. B. Jugendhilfeträger, Krankenkassen-Präventionsparagraf § 20 SGB V, Stiftungen für seelische Gesundheit) unterstützen Open-Source-Atemhilfen für Jugendliche?
- Welche Partnerschaften mit Schulen, Jugendzentren oder Beratungsstellen bieten sich für eine feldnahe Erprobung an?

---

## 5. Ergebnisse der vertieften Forschungsrunde 2 (06.11.2026)

Das Amélie-Lab und die Forschungsredaktion haben das Projekt in Runde 2 als Recherche bearbeitet, **nicht validiert** (siehe [ausführliche Notiz](tika-klinische-evidenz-regulatorik-und-akustik.md)):

1. **Metaanalytische Bestätigung (HRVB):**
   Große Metaanalysen (Lehrer et al. 2020: 58 Studien, $n=3.588$; Goessl et al. 2017) belegen mittlere bis große Effektstärken ($g \approx 0{,}73 - 0{,}83$) für Herzratenvariabilitäts- und Atembiofeedback bei Angststörungen.
2. **0,1-Hz-Baroreflex-Resonanz:**
   Vaschillo & Lehrer wiesen nach, dass die Taktung um 0,1 Hz ($5{,}5\,\text{s}$ Ein / $5{,}5\,\text{s}$ Aus, exakt Tikas Modus *Herz-Kohärenz*) die Eigenschwingung des menschlichen Blutdruck-Regelkreises trifft, die RSA-Amplitude maximiert und den Sympathikotonus senkt.
3. **Interozeptions-Brücke bei Autismus & ADHS:**
   50–80 % aller Autisten weisen Alexithymie und atypische Interozeption auf. Die visuelle Projektion auf Tikas hydrostatische Bewegung fungiert als externalisierte interozeptive Prothese, die innere Zustände erfahrbar macht, ohne Reizüberflutung durch Introspektion auszulösen.
4. **Mögliche Abgrenzung zum Medizinprodukt (nicht rechtlich geprüft; EU-MDR Regel 11 & MDCG 2019-11):**
   Solange Tika keine diagnostischen oder therapeutischen Heilversprechen abgibt, bleibt die Software nach dieser ungeprüften Annahme außerhalb des Medizinprodukte-Geltungsbereichs. Eine spätere Kassenförderung kann über § 20 SGB V (ZPP-Präventionskurs) ohne MDR-Zertifizierung erfolgen.
5. **Edge-DSP-Spezifikation (Web Audio AudioWorklet):**
   Dual-Threshold-Schmitt-Trigger und Minimum-Statistics-Rauschschätzung sichern verlässliche Atemerkennung ohne Serverübertragung ab.

