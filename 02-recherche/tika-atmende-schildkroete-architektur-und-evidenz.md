# Tika die atmende Schildkröte: Architektur, Biofeedback & Evidenz-Handoff

> **Stand 30.11.2026:** Tika ist ein eigenes Projekt von Félix Martínez und **keine Amélie-Dose** ([Repo](https://github.com/felixinberlin/atmende-schildkroete), MIT). Dieses Dokument ist eine **ungeprüfte Forschungsnotiz vom 06.11.2026**. Wirkungs-, Studien- und Rechtsangaben sind nicht unabhängig geprüft, sie belegen keine Wirkung von Tika und sind keine medizinische oder rechtliche Beratung. Nicht als Werbe- oder Produkttext verwenden. Die Mikrofon-Erkennung beruht auf [`@shiihaa/breath-detection`](https://github.com/shiihaa-app/breath-detection) von Felix Zeller / shii · haa (MIT).

**Datum:** 06.11.2026  
**Quelle:** [https://github.com/felixinberlin/atmende-schildkroete](https://github.com/felixinberlin/atmende-schildkroete)  
**Kategorie:** Respiratorische Biofeedback-Systeme, Evidenzbasierte Achtsamkeit, Neurodivergenz-freundliche UX

---

## 1. Technischer Steckbrief

- **Repository:** `felixinberlin/atmende-schildkroete` (Public, MIT)
- **Technologie-Stack:** TypeScript 5.9, React 19, Vite 7, Vitest 4, Web Audio API, Web Animations API / SVG Kinematics.
- **Architektur:**
  - `src/breathing/core/`: Zero-Dependency mathematische Respirations-Engine (stetige Zeitabbildung $f(t) \to \text{Sample}$).
  - `src/breathing/turtle/`: 12-Pivot kinematischer Schildkröten-Rig.
  - `src/breathing/human/`: Menschlicher Querschnitt mit Zwerchfellabsenkung und Rippendrehung.
  - `src/breathing/mic/`: shii·haa Web Audio API Atemerkenner (FFT 4096, Frequenzband 150–2500 Hz, Spektralschwerpunkt).
  - `src/breathing/seaPattern.ts`: 6 parametrische Sacred-Geometry Meeresmuster (Rosette, Box-Crystal, Nautilus, Lotus, Lissajous-Eight, Starburst).
  - `src/breathing/audio/`: Synthesizer für Meereswellen (Pink Noise), Klangschalen und Atemgeräusche.
  - `standalone/`: Autarkes HTML5-Bundle (`turtle_breathing_player.html` / `turtle_breathing_engine.js`), lauffähig ohne Node.
- **Test-Coverage:** 90 Unit-Tests, 100% grün, GitHub Actions CI.

---

## 2. Kernhypothesen für die Forschung

1. **Viszerale Entlastungshypothese:**  
   Die Fokussierung auf das vegetative Schwingen des Bauches (analog zur viszeralen Kolbenatmung der Schildkröte) senkt im Vergleich zur forcierten thorakalen Dehnung bei Jugendlichen in Panikzuständen das Risiko einer Lufthunger-Attacke (*False Suffocation Alarm*) signifikant.
2. **Anti-Coercion-Adhärenzhypothese:**  
   Die Elimination von Streaks, Ranglisten und strafenden Push-Benachrichtigungen zugunsten eines lokalen, kreativen Reisetagebuchs mit downloadbaren Vektor-Mandalas führt bei neurodivergenten Nutzern (ADHS, Autismus) zu einer höheren langfristigen Wiederkehrrate.
3. **Lokale Privacy-Garantie:**  
   Die lokale clientseitige Auswertung des Mikrofonsignals (Energie + Centroid) ohne Speicherung oder Netzübertragung erfüllt strengste Datenschutz- und Schutzraumkriterien für Minderjährige.
