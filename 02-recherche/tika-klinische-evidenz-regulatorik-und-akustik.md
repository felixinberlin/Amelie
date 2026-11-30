# Tika: Vertiefte Klinische Evidenz, Medizinprodukte-Regulatorik (MDR/DiGA) & Akustisches Biofeedback

> **Stand 30.11.2026:** Tika ist ein eigenes Projekt von Félix Martínez und **keine Amélie-Dose** ([Repo](https://github.com/felixinberlin/atmende-schildkroete), MIT). Dieses Dokument ist eine **ungeprüfte Forschungsnotiz vom 06.11.2026**. Wirkungs-, Studien- und Rechtsangaben sind nicht unabhängig geprüft, sie belegen keine Wirkung von Tika und sind keine medizinische oder rechtliche Beratung. Nicht als Werbe- oder Produkttext verwenden. Die Mikrofon-Erkennung beruht auf [`@shiihaa/breath-detection`](https://github.com/shiihaa-app/breath-detection) von Felix Zeller / shii · haa (MIT).

**Projekt:** Tika – Die atmende Schildkröte (`felixinberlin/atmende-schildkroete`)  
**Datum:** 06. November 2026  
**Status:** Forschungsdossier Stufe 2 (Deep Research Cycle)  
**Referenz-Repository:** [https://github.com/felixinberlin/atmende-schildkroete](https://github.com/felixinberlin/atmende-schildkroete)  
**Kategorie:** Digitale Somatische Gesundheit / Neurodivergenz / Baroreflex-Regulation

---

## 1. Executive Summary

Dieses Dossier vertieft die wissenschaftliche Fundierung des Projekts *Tika* entlang von fünf kritischen Dimensionen:
1. **Klinische & Neuropsychiatrische Evidenz:** Wirksamkeit von Herzratenvariabilitäts- (HRV) und Atembiofeedback bei Angst- und Panikstörungen, insbesondere bei Kindern, Jugendlichen sowie neurodivergenten Individuen (ADHS, Autismus-Spektrum).
2. **Interozeption & Alexithymie:** Wie somatische kinetische Proxys (das viszerale Schildkrötenmodell) als interozeptive Prothesen wirken, wenn innere Körperwahrnehmung dysreguliert ist.
3. **Europäische & Deutsche Regulatorik (MDR Rule 11, DiGA, § 20 SGB V):** Die exakte Abgrenzung zwischen freier Wellness-/Präventionssoftware und zulassungspflichtigem Medizinprodukt (MDSW Klasse IIa), inklusive eines ungeprüften Vorschlags für zulässige Aussagen.
4. **Digitale Signalverarbeitung (DSP) & Web Audio:** Edge-Algorithmen für adaptive Schwellenwert-Atemerkennung (AudioWorklet, FFT-Spektralschwerpunkt, Schmitt-Trigger, minimale Rauschboden-Statistik) unter widrigen akustischen Bedingungen.
5. **Sensorische & Haptische Ergonomie:** Reizschutz nach Neurodivergenz-Kriterien (keine Flackereffekte, 1/f-Meeresrauschen, vibrationsbasierte Wendepunkt-Haptik).

---

## 2. Klinische Evidenz & Physiologische Wirkmechanismen

### 2.1 Metaanalytische Evidenz zu Atembiofeedback & Herzratenvariabilität (HRVB)
Große Metaanalysen belegen konsistent die signifikante Reduktion von Angst und sympathetic hyperarousal durch verlangsamtes Atmen und HRV-Biofeedback:
* **Lehrer et al. (2020, *Neuroscience & Biobehavioral Reviews*):** In einer umfassenden Metaanalyse über 58 Studien und 3.588 Probanden zeigte HRVB große bis mittlere Effektstärken ($g \approx 0.73 - 0.83$) bei der Reduktion von Angst- und Depressionssymptomen.
* **Goessl et al. (2017, *Applied Psychophysiology and Biofeedback*):** HRVB führte über klinische und nicht-klinische Populationen hinweg zu signifikanten Verbesserungen der autonomen Regulation und subjektiven Stressresilienz.
* **Pädiatrische & Adoleszente Populationen (Radaelli et al., 2021; Thabrew et al., 2018):** Systematische Übersichtsarbeiten bei Kindern und Jugendlichen zeigen, dass vereinfachte, visuell geführte Biofeedback-Interventionen Angstsymptome und somatische Beschwerden messbar senken. Standardisierte numerische Pacer überfordern jüngere Nutzer jedoch oft kognitiv; gefordert werden intuitive, metaphorische Visualisierungen ohne Leistungsdruck.

### 2.2 Die 0,1-Hz-Resonanzfrequenz (Mayer-Wellen & Baroreflex)
* Nach den Arbeiten von **Vaschillo, Lehrer & Rishe (2002, 2006)** besitzt der menschliche Baroreflexkreislauf (Blutdruck-Regulationsschleife) eine intrinsische Resonanzfrequenz um **0,1 Hz** ($\approx 6\,\text{Atemzüge pro Minute}$ bzw. ca. 5,0 bis 6,0 Sekunden Inhalation / Exhalation).
* Wenn die Atemfrequenz mit dieser Resonanz synchronisiert wird, schaukeln sich Herzratenvariabilität (RSA – Respiratory Sinus Arrhythmia) und Blutdruckschwankungen resonanzartig auf. Dies maximiert die vagale efferente Stimulation, senkt den Cortisolspiegel und normalisiert die Sympathikusaktivität.
* **Tikas Entsprechung:** Das voreingestellte Muster *Herz-Kohärenz* taktet mit exakt $0{,}091\,\text{Hz}$ ($5{,}5\,\text{s}$ Ein / $5{,}5\,\text{s}$ Aus) und trifft das Zentrum dieses Resonanzkorridors ohne jede Atemanhaltung.

### 2.3 Donald Kleins „Suffocation False Alarm“ & Hyperkapnie-Dynamik
* Donald F. Klein (1993, *Arch Gen Psychiatry*) postulierte, dass Panikattacken keine spontanen Angstreaktionen sind, sondern Fehlzündungen eines archaischen physiologischen Erstickungsmonitors im Hirnstamm.
* Bei Personen mit Panikdisposition führt ein rapider Anstieg von $PaCO_2$ (oder ein Abfall des arteriellen pH-Werts) zu akutem Lufthunger (*air hunger*), Hyperventilation und Todesangst.
* **Gefahr klassischer 4-Phasen-Pacer:** Übungen wie „Box Breathing“ (4-4-4-4) oder „4-7-8“ zwingen Anwender in akuter Aufregung zu langen Atemanhaltephasen. In einem bereits tachycardischen Zustand akkumuliert CO₂ rapide; der Erstickungsalarm schlägt an.
* **Tikas Sicherheitsarchitektur:** Alle Standardmodi von Tika basieren auf stetigen, differenzierbaren Sinuswellen ($f \in C^1$) ohne Totzeiten oder erzwungenes Halten.

---

## 3. Neurodivergenz: Interozeption, Alexithymie & Somatisches Anchoring

### 3.1 Das interozeptive Dilemma bei Autismus (ASD) & ADHS
* **Interozeption (der 8. Sinn):** Die Fähigkeit, innere Organsignale (Herzschlag, Magenspannung, Atemfrequenz) bewusst wahrzunehmen (Critchley & Garfinkel, 2013, 2015).
* Bei autistischen Personen und Menschen mit ADHS treten häufig ausgeprägte interozeptive Besonderheiten auf:
  - *Hypo-Sensitivität:* Frühe Vorboten von Überlastung oder Panik (zunehmende Atemflachheit, Muskelanspannung) werden nicht rechtzeitig registriert, bis ein plötzlicher Meltdown oder Shutdown eintritt.
  - *Hyper-Sensitivität / Chaotische Interozeption:* Jeder Herzschlag wird als bedrohlich und überfordernd wahrgenommen; herkömmliche Meditationen („spüre dein Herz schlagen“) lösen Panik aus.
* **Alexithymie-Prävalenz (50–80 % bei ASD):** Betroffene spüren zwar vage physiologische Erregung, können diese jedoch kognitiv keinem emotionalen Zustand zuordnen.

### 3.2 Die Schildkröte als externalisierter interozeptiver Proxy
* Anweisungen wie „Atme tief in den Bauch“ scheitern bei sensorisch überreizten oder alexithymen Nutzern oft an fehlender Körperassoziation.
* Das chelonische Modell von Tika bietet einen greifbaren **externalisierten Spiegel**:
  1. *Unveränderlicher Panzer:* Vermittelt Schutz und Stabilität („Ich muss mich nicht weiten, mein Kern ist geschützt“).
  2. *Weiche hydrostatische Bewegung:* Die Flossen und der Bauchbereich visualisieren das viszerale Absinken und Steigen im Wasser.
  3. *Entkopplung von Leistung:* Das Tier atmet in seinem eigenen Meeresrhythmus; der Nutzer synchronisiert sich durch passive Spiegelneuronen-Aktivierung (*Social Pacing*), nicht durch Erfüllung einer Messlatte.

---

## 4. Regulatorische Einordnung: MDR, DiGA & § 20 SGB V

### 4.1 Die EU-Medizinprodukte-Verordnung (MDR 2017/745) & Regel 11
Entscheidend für die rechtliche Einordnung von Software als Medizinprodukt (MDSW) ist die **Zweckbestimmung** (*Intended Purpose*, Art. 2 Nr. 12 MDR) und der Leitfaden **MDCG 2019-11 Rev. 1**:

```
                              Ist Software bestimmt für:
                       Diagnose / Therapie / Linderung / Prävention
                             einer konkreten Krankheit?
                                    /           \
                                  JA             NEIN
                                  /               \
                       MDSW (Medizinprodukt)    Lifestyle / Wellness /
                         unter MDR 2017/745     Entspannungssoftware
                                  |                      |
                        MDR Regel 11 greift:     Außerhalb des MDR-Scopes
                        - Therapiesteuerung       - Keine Benannte Stelle
                        - Diagnoseunterstützung   - Kein ISO 13485 QMS
                                  |               - Freie Open-Source-
                            Klasse IIa              Verteilung (MIT)
                        (Zertifizierungspflicht)
```

#### Warum Tika kein Medizinprodukt sein könnte (nicht rechtlich geprüft):
1. **Keine diagnostischen oder therapeutischen Claims:** Tika erhebt keinen Anspruch darauf, Panikstörungen (ICD-10 F41.0), generalisierte Angst (F41.1) oder Depressionen klinisch zu behandeln oder zu heilen.
2. **Keine individuelle Therapieanpassung:** Die App stellt keine Diagnosen und berechnet keine Dosierungen von Atemübungen basierend auf pathologischen Vitalparametern.
3. **Reine Lebensstil- und Achtsamkeitsunterstützung:** Gemäß MDCG 2019-11 sind allgemeine Entspannungs- und Atemführungswerkzeuge für gesundheitsbewusste Personen ausdrücklich von der Medizinprodukte-Definition ausgenommen.

### 4.2 Zulassungspfad DiGA (Digitale Gesundheitsanwendung) – Theoretische Anforderungen
Sollte Tika jemals in das DiGA-Verzeichnis des BfArM (§ 139e SGB V) aufgenommen werden, wären folgende Schritte zwingend erforderlich:
* CE-Kennzeichnung als Medizinprodukt der Klasse IIa (unter MDR Regel 11).
* Nachweis eines **Positiven Versorgungseffekts (PVE)** durch eine vergleichende, randomisierte kontrollierte Studie (RCT) im deutschen Versorgungskontext (mindestens patientenrelevante Struktur- und Verfahrensverbesserungen oder medizinischer Nutzen).
* Erfüllung der strengen Sicherheits- und Interoperabilitätsanforderungen des BSI (BSI TR-03161) und der DSGVO (keine Drittanbieter-Tracker, Datenhosting ausschließlich in der EU, Verschlüsselung at Rest und in Transit).

### 4.3 Präventionskurs nach § 20 SGB V (Zentrale Prüfstelle Prävention - ZPP)
Ein realistischerer, nicht-medizinischer Erstattungsweg im deutschen Gesundheitssystem ist die Zertifizierung nach § 20 SGB V:
* Gesetzliche Krankenkassen erstatten bis zu 80–100 % der Kosten für anerkannte Präventionskurse im Handlungsfeld *Stressbewältigung und Entspannung*.
* Nach dem *Leitfaden Prävention* des GKV-Spitzenverbandes können auch digitale IKT-basierte Selbstlernprogramme zertifiziert werden.
* Voraussetzungen: Ein festes modulares Curriculum (z. B. 8 Einheiten à 45 Minuten), didaktische Begleitmaterialien, asynchrone fachliche Beratungsmöglichkeit durch qualifizierte Fachkräfte (z. B. Psychologen, Sportwissenschaftler) und Ausschluss von Kontraindikationen.

### 4.4 Vorschlag für Aussagen und Disclaimer (nicht rechtlich geprüft)
Um Entwickler und Beitragsleistende vor Abmahnungen nach dem Gesetz gegen den unlauteren Wettbewerb (UWG § 3a) oder Heilmittelwerbegesetz (HWG § 3) zu schützen, muss Tika folgende Erklärung führen:

> **Rechtlicher Hinweis (Disclaimer):**  
> *Tika – Die atmende Schildkröte* ist ein interaktives Open-Source-Achtsamkeits- und Entspannungswerkzeug zur Förderung von Wohlbefinden und somatischer Ruhe. Tika ist **kein** Medizinprodukt im Sinne der EU-Verordnung 2017/745 (MDR) und dient weder der Diagnose, Überwachung, Linderung noch der Behandlung von Krankheiten (wie Panikstörungen, klinischer Angst oder Atemwegserkrankungen). Die Nutzung ersetzt keine ärztliche, psychotherapeutische oder psychiatrische Behandlung. Bei akuten Atembeschwerden oder Paniksymptomen ist unverzüglich medizinisches Fachpersonal zu konsultieren.

---

## 5. Akustische Signalverarbeitung (DSP) & Edge-Breath-Detection

### 5.1 Die physikalisch-akustische Signatur des Atems
Atemgeräusche über handelsübliche Endgerätemikrofone (Smartphones, Laptop-Mics, Earbuds) weisen spezifische spektrale und zeitliche Charakteristika auf:

| Parameter | Nasale Inspiration | Orale Exspiration | Umgebungsrauschen / Sprache |
|---|---|---|---|
| **Strömungsprofil** | Turbulent (Wirbelbildung an Nasenmuscheln) | Überwiegend laminar bis schwach turbulent | Formanten, Vokale, mechanische Transienten |
| **Frequenzbereich** | $800\,\text{Hz} - 2500\,\text{Hz}$ | $200\,\text{Hz} - 700\,\text{Hz}$ | Breitbandig ($50\,\text{Hz} - 8000\,\text{Hz}$) |
| **Spektralschwerpunkt (Centroid)** | Hoch ($> 900\,\text{Hz}$) | Niedrig ($300 - 600\,\text{Hz}$) | Variabel, oft harmonisch gerastert |
| **Spektraler Flux (Änderungsrate)** | Stetig ansteigend, weich gerundet | Sanft abfallende Flanke | Abrupte Sprünge bei Konsonanten / Tastenanschlag |

### 5.2 Mathematisches Modell der On-Device-Klassifikation

#### 1. Spektralschwerpunkt ($C_t$):
Gibt den Energie-Schwerpunkt des Frequenzspektrums im Zeitfenster $t$ an:
$$C_t = \frac{\sum_{k=k_{\min}}^{k_{\max}} f(k) \cdot |X(k)|}{\sum_{k=k_{\min}}^{k_{\max}} |X(k)|}$$
wobei $f(k) = k \cdot \frac{f_s}{N}$ die Frequenz des Bins $k$, $f_s$ die Abtastrate (z. B. $44{,}1\,\text{kHz}$) und $|X(k)|$ die Betragsamplitude der diskreten Fourier-Transformation (FFT) ist.

#### 2. Adaptiver Rauschboden via Minimum Statistics ($N_t$):
Um sich dynamisch an veränderte Raumakustik anzupassen, ohne auf manuelle Kalibrierung angewiesen zu sein, wird der Hintergrundrauschpegel über gleitende Minimum-Statistik geschätzt:
$$N_t = (1 - \alpha) \cdot N_{t-1} + \alpha \cdot \min_{\tau \in [t - W, t]} E_\tau$$
wobei $W$ ein Zeitfenster von $1{,}5$ bis $2{,}0\,\text{Sekunden}$ ist und $\alpha$ ein Glättungsfaktor ($\approx 0{,}05$).

#### 3. Dual-Threshold Schmitt-Trigger:
Verhindert prellende Phasenübergänge (*state fluttering*) an der Rauschgrenze:
* Umschalten auf **Atem aktiv (Inhale/Exhale)**, wenn:
  $$E_t > N_t + \Delta_{\text{high}}$$
* Rückfall auf **Ruhephase (Pause)**, wenn:
  $$E_t < N_t + \Delta_{\text{low}}$$
  (mit Hysterese: $\Delta_{\text{high}} > \Delta_{\text{low}}$).

### 5.3 Web Audio Architektur: AudioWorklet vs. ScriptProcessorNode
* Frühere Browser-Implementierungen litten unter Jitter und Audioaussetzern durch den veralteten `ScriptProcessorNode`, der im Haupt-UI-Thread lief.
* **Tikas Zielarchitektur:** Nutzung von `AudioWorkletNode` in einem dedizierten Render-Thread mit Shared Memory (`RingBuffer`). Dadurch bleibt die Visualisierung mit $60\,\text{fps}$ absolut flüssig, selbst wenn komplexe SVG-Interpolationen auf schwächeren Mobilgeräten berechnet werden.

---

## 6. Sensorische & Haptische Ergonomie

### 6.1 Visueller Reizschutz (Sensory Overload Mitigation)
* **Keine abrupten Schnitte:** Farbübergänge erfolgen ausschließlich über lineare Interpolation im LAB-Farbraum, um Farbblitz-Artefakte (*chromatic flash*) zu vermeiden.
* **Sanfte Meerespalette:** Verzicht auf grelles Reinweiß (`#ffffff`) oder gesättigtes Rot. Die Basispalette nutzt Tiefsee-Farbtöne:
  - Tiefsee-Hintergrund: `#090d16`
  - Carapax-Träger: `#1e293b`
  - Aktive Strömung: `#38bdf8` (sanftes Cyan) und `#2dd4bf` (Teal)
* **Mathematische Bewegungskurve:** Die Flossenbewegung folgt einer Cosinus-basierten S-Kurve ohne Beschleunigungssprünge:
  $$y(t) = y_0 + A \cdot \frac{1 - \cos(\omega t)}{2}, \quad \text{Ruck } j(t) = \frac{d^3 y}{dt^3} \text{ bleibt stetig}$$

### 6.2 Akustische Synthese: Warum 1/f-Meeresrauschen wirkt
* Synthetische Klangschalen oder Glöckchen triggern bei Personen mit Hyperakusis oder sensorischer Defensivität oft Schreckreaktionen (*startle response*).
* Tikas Synthesizer generiert gefiltertes **Rosa Rauschen ($1/f$)** und **Brownsches Rauschen ($1/f^2$)**:
  - Dämpft hohe, scharfe Frequenzen um $3\,\text{dB}$ bzw. $6\,\text{dB}$ pro Oktave.
  - Simuliert das physikalische Ausrollen und Brechen ozeanischer Dünung.
  - Verdeckt Tinnitus und störende Raumgeräusche durch stochastische Resonanz (*stochastic resonance*), ohne Aufmerksamkeit einzufordern.

### 6.3 Taktile Haptik (Web Vibration API)
* Für Nutzer, die während der Beruhigung die Augen schließen möchten, bietet Tika ein taktiles Feedback über die `navigator.vibrate`-Schnittstelle:
  - *Wendepunkt Einatmung $\to$ Ausatmung:* Sanfter, kurzer Haptik-Impuls ($15\,\text{ms}$, kaum hörbar, nur über Fingerkuppen spürbar).
  - *Wendepunkt Ausatmung $\to$ Einatmung:* Doppelter Mikrotick ($10\,\text{ms} - 30\,\text{ms} - 10\,\text{ms}$).
  - Verhindert Blickzwang auf den Bildschirm und ermöglicht rein somatisches Führen in der Hand.

---

## 7. Strategische Handlungsfelder für das Projekt

1. **Modularer Soundscape-Ausbau:**
   Bereitstellung von Profilen wie *Tiefsee-Kompression*, *Nordsee-Brandung* und *Lautlos-Modus*.
2. **AudioWorklet-Upgrade:**
   Refaktorisierung der bestehenden `BreathDetector`-Logik in einen autarken `AudioWorkletProcessor`.
3. **Pädagogische SEL-Materialien (Social-Emotional Learning):**
   Begleitendes PDF-Handbuch für Lehrkräfte und Schulsozialarbeiter („Tika im Ruheraum / Calm-Down-Corner“).
4. **Validierungsstudie mit Partnern:**
   Pilotierung mit einer kinder- und jugendpsychiatrischen Tagesklinik oder einem Ergotherapie-Netzwerk zur qualitativen Erfassung von Akzeptanz und subjektiver Entspannung.
