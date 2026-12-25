---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: code
prePushFailures: 0
failedChecks: { checks-pass: 2 }
---

# Plan: chemie-stoffe, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

Lernende untersuchen Stoffe im virtuellen Labor, erkennen sie am Steckbrief, trennen und ordnen sie und erklären Zustände und Lösen mit dem Kugelteilchenmodell (lernapps/apps#418).


## Key decisions

- Archetyp `explainer`: Stoffe und Modelle müssen erklärt werden, bevor geübt wird; jeder Baustein passt in Seiten mit Text, Bild und Plattform-Übungen (Issue #418).
- Format 2, `strand: chemie/stoffe-und-teilchen`, Deutsch und Englisch.
- 4 Kapitel, je Baustein eine Seite (15), keine Wiederholungsseite: alle `requires` der 15 Bausteine liegen in der App (Karte geprüft).
- Kein Interview: #418 ist "fertig entworfen und kann ohne Rückfrage umgesetzt werden"; offene Fragen entscheidet die bauende Session (epic/regeln.md). Die Haltepunkte Recherche und Plan hat der Orchestrator am 2026-12-23 im Auftrag des Menschen genehmigt (Nachtrag 1, Commit 48b876a).
- Abschnitts-IDs auf allen Seiten wie auf den alten: `warum`, `regel`, `beispiel`, `uebung` (Titel je Seite passend). Links und Lernfortschritt der alten Seiten ziehen trotzdem nicht in die neue App um; das steht im PR.
- Kein Temperatur-Druck-Regler (Issue: "Ein Regler für Temperatur und Druck"): Tabelle, Bild und Übungen mit Blöcken zeigen den Zusammenhang; eine eigene Komponente bräuchte es nur für das Verschieben. (Vom Orchestrator genehmigt.)
- Kein "Gasnachweis" als Steckbrief-Zeile (Issue zählt ihn auf): die Zeilenfolge aus den Konventionen gilt, und die fünf Laborstoffe sind keine Gase.
- Übungs-IDs der alten Seiten bleiben; `zustand-bestimmen` bekommt eine neue Aufgabenform: "Welcher dieser vier Stoffe ist bei … °C flüssig?" statt fest/flüssig/gasförmig. Grund: bei nur drei festen Antworten ist eine davon in mindestens 33 % richtig, die Regel erlaubt höchstens 30 %.
- Auflagen des Orchestrators (2026-12-23):
  - Mindestens eine Übung sagt den Zustand aus Temperatur und Ort/Druck vorher (Wasser bei 95 °C auf der Zugspitze, bei 110 °C im Schnellkochtopf).
  - Lösen wird in Kapitel 4 mit Teilchen erklärt und geübt.
  - Kapitel 2 bis 4 beginnen mit einem Versuch (C-02).
  - Gips: fest leitet nicht, in destilliertem Wasser schwach. Die Lampe zeigt das überall gleich (`lampe: "schwach"`, der Satz sagt "schwach"); Übungen werten Gipswasser als leitend.
  - Knallgas ohne Mengen und ohne Anleitung.
  - Phase Commit: Veröffentlichen, Listing, Push auf `main` und Katalog-PR werden nicht ausgeführt. Ende ist der PR `work` → `main`.
  - Die Musterseite prüft ein frischer Agent als Lernender. Vor dem PR zwei Prüfungen, je ein neuer Agent: Kind der Zielstufe (de und en); Chemie, Sicherheit, Bildrechte.

## Notes

### Quellen (Stand 2026-12-23; "geöffnet" heißt: Text selbst gelesen)

Geöffnet:
- Lernlandkarte Chemie, https://lernapps.net/apps/map/chemie.json (`explainerFocus: strand`, `status: draft`, noch nicht begutachtet): alle 15 Bausteine, `iCan`, `requires`.
- KMK, Weiterentwickelte Bildungsstandards Chemie MSA, 13.06.2024, https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/2024/2024_06_13-WeBiS_Chemie_MSA.pdf, PDF-S. 9 (S 1.1–1.4: Reinstoffe/Gemische, Elemente/Verbindungen, Eigenschaften, äußere Bedingungen) und S. 15 (Inhalte: Leitfähigkeit, Löslichkeit, Sicherheit, Modelle). Löst die 2004er Fassung ab, die die alte App verlinkt.
- Bayern, LehrplanPLUS Gymnasium Chemie 8 (NTG), https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/chemie/ch-ntg, Lernbereiche 1 und 2: Gefahrstoffe/Laborregeln, Teilchenmodell, Aggregatzustände, Schmelz-/Siedetemperatur, Dichte, Löslichkeit, Trennverfahren, Gasnachweise, Modellgrenzen.
- Niedersachsen, Kerncurriculum Gymnasium 5–10 Naturwissenschaften (2015), https://cuvo.nibis.de/cuvo.php?p=download&upload=18, PDF-S. 52–53 ff.: Trennverfahren, Reinstoff/Gemisch, Teilchenmodell, Diffusion, Siedetemperatur, Dichte.
- Hessen, Kerncurriculum Gymnasium Sek. I Chemie, https://www.fortbildung.kultus.hessen.de/sites/kultus.hessen.de/files/2021-06/kerncurriculum_chemie_gymnasium-1.pdf: Trennverfahren (PDF-S. 23–24), Modell- und Realitätsebene (S. 20).
- KMK, RiSU, Stand 21.09.2023, https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/1994/1994_09_09-Sicherheit-im-Unterricht.pdf: keine Geschmacksproben bei Gefahrstoffen und Unbekanntem (PDF-S. 15), Geruchsproben zufächeln (S. 104), Schutzausrüstung tragen.
- de.wikipedia.org (Rohtext der Infoboxen): Wasser, Saccharose, Natriumchlorid, Calciumsulfat, Gips, Ethanol, Kupfer, Eisen, Sauerstoff, Calciumhydroxid, Schnellkochtopf, Siedepunkt, Elektrische Leitfähigkeit.

Nicht geprüft:
- Lehrplan NRW (Server: 503 / Verbindung abgebrochen) und die übrigen Länder.
- Gefahren: siehe "Gefahren" unten; GESTIS wird nicht benutzt.
- Stickstoff, Wasserstoff, Kohlenstoffdioxid, Iod, Schwefel, Zink, Aluminium, Quecksilber und weitere Werte aus `daten/stoffe.yaml`, soweit oben nicht genannt.
- Siedetemperatur von Wasser auf dem Berg (etwa 90 °C auf der Zugspitze, etwa 70 °C auf dem Mount Everest): aus dem Wissen, keine Quelle geöffnet.
- Kein zweiter Erklärartikel je Baustein (Serlo o. Ä.) geöffnet; die Kapitelbauer öffnen je Seite einen, bevor sie verlinken.

### Gefahren (belegt, Dokumente geöffnet 2026-12-23)

| Stoff | H-Sätze, Zeichen | Beleg |
|---|---|---|
| Ethanol (rein) | H225, H319; GHS02, GHS07 | SDB Panreac, Rev. 04.07.2025, https://deca.upc.edu/en/laboratories/latem/security/reactius-quimics/ehanol-absolute-panreac.pdf |
| Sauerstoff (verdichtet) | H270, H280; GHS03, GHS04 | SDB Air Liquide, 26.02.2020, https://at.airliquide.com/statics/2022-09/sauerstoff_verdichtet.pdf |
| Calciumhydroxid (fest) | H315, H318, H335; GHS05, GHS07 | SDB winlab, Juni 2019, https://www.winlab.de/media/pdf/24/38/4f/Calciumhydroxid.pdf |
| Kalkwasser (gesättigt) | H315, H318; GHS05 | SDB winlab, Juni 2019, https://www.winlab.de/media/pdf/c3/2f/a9/Calciumhydroxidloesung-gesaettigt.pdf |
| Strom, Geschmacksproben | bis 25 V AC / 60 V DC; keine Proben von Unbekanntem | RiSU (Adresse oben), III-7.2 und II-1.9 |

Alle anderen Gefahren sind ungeprüft: erst belegen, sonst weglassen. Spiritus (Gemisch) braucht sein eigenes SDB.

### Stoffwerte: geprüft und Befunde

Übereinstimmend mit Wikipedia: Wasser 0 / 100 °C, 0,998 g/cm³; Kochsalz 801 / 1461 °C, 358 g/L, 2,16; Ethanol −114,5 / 78 °C, 0,789; Kupfer 1085 / 2595 °C, 8,96; Eisen 1539 / 2861 °C (Siedetemperatur nach der Elementtabelle von Klett 2023, https://www.klett.de/inhalt/media_fast_path/32/Chemische_Elemente.108397.pdf), 7,87; Zucker 1,57; Gips 2,31, Mohshärte 2; Sauerstoff −218 / −183 °C.

Befunde zu `daten/stoffe.yaml` (an den Orchestrator, nicht selbst geändert):
1. Gips `leitet: nein` ist für die Lösung falsch oder mindestens irreführend: gesättigtes Gipswasser (gut 2 g/L) leitet; grobe Schätzung aus Ionenleitfähigkeiten um 2 mS/cm, mehr als Leitungswasser (0,05–0,5 mS/cm nach Wikipedia). Nicht gemessen. Steckbrief: "fest: nein · in Wasser: ja, schwach"; vor dem Bau der Seite bestätigen.
2. Zucker `schmelz: 185`: zersetzt sich ab etwa 160 °C. Im Steckbrief "zersetzt sich", keine Schmelztemperatur. Gips ebenso (gibt beim Erhitzen Wasser ab).
3. Gips-Löslichkeit: Calciumsulfat-Artikel 2,4 g/L, Gips-Artikel 2,1 g/L. Im Text "etwa 2 g je Liter".
4. Spiritus ist ein Gemisch (vor allem Ethanol, dazu Wasser und Vergällungsmittel). Werte im Steckbrief heißen "Ethanol, Hauptteil"; Kapitel 3 greift das auf und nennt Spiritus nie Reinstoff.
5. "Wasser leitet kaum" gilt nur für destilliertes Wasser. Jeder Versuch nennt die Wassersorte.

Fachfallen für die Kapitelbauer:
- Iod nicht als Beispiel für Sublimieren (schmilzt bei Normaldruck bei 114 °C); Trockeneis nehmen.
- Sieden (im ganzen Stoff, bei der Siedetemperatur) und Verdunsten (an der Oberfläche, auch darunter) trennen.
- Schnellkochtopf: etwa 1,8 bar, rund 117 °C (Wikipedia); "etwa 120 °C" nur bei 2 bar.
- Modelle: KMK unterscheidet Denkmodell, sächliche Darstellung eines Denkmodells (Kugelbaukasten) und Sachmodell (z. B. Modell einer Kläranlage). Die Seite darf das Kugelbild nicht "Sachmodell" nennen.
- Elemente/Verbindungen: "durch chemische Verfahren zerlegbar", nicht durch Filtrieren oder Destillieren.

### Bausteine je Kapitel, Weg und Begründung

Reihenfolge nach `requires` der Karte und dem Issue (erst beobachten, dann deuten). Vorwissen, das die App nicht übt: keines aus der Karte; Lesen von Tabellen und Kurven sowie Masse und Volumen werden an Ort und Stelle kurz erklärt.

| Baustein (Seite) | Lernende leiten ab | Warum dieser Weg | Fehlvorstellung |
|---|---|---|---|
| sicherheit-beim-experimentieren (`stoffe/sicherheit`) | Fehler in einer Laborszene einer Regel zuordnen und den Grund nennen | Regeln werden an Handlungen erinnert, nicht an Listen; RiSU nennt die Regeln | "Was ich kenne, ist ungefährlich" |
| stoffeigenschaften-beschreiben (`stoffe/stoffeigenschaften`) | weiße Pulver nach Farbe, Härte, Dichte vergleichen; Geruch nur zufächeln | iCan nennt genau Farbe, Geruch, Härte, Dichte; gleiche Farbe erzwingt weitere Eigenschaften | Form oder Größe sei Stoffeigenschaft |
| elektrische-leitfaehigkeit (`stoffe/leitfaehigkeit`) | Gerät wählen, Lampe beobachten, fest und gelöst vergleichen | iCan verlangt einen Versuch; der Vergleich Kochsalz fest/gelöst braucht Beobachtung | "Wasser leitet immer gut" |
| loeslichkeit (`stoffe/loeslichkeit`) | nacheinander zugeben, bis etwas liegen bleibt; eindampfen | "wie gut" wird als Menge sichtbar; das Salz kommt zurück | "Salz verschwindet" |
| gasnachweise (`stoffe/gasnachweise`) | zu jedem Gas Probe und Beobachtung zuordnen | drei Proben, drei unterscheidbare Zeichen (Bayern nennt genau diese) | "Gase ohne Farbe sind gleich oder Luft" |
| aggregatzustaende-beschreiben (`zustaende/aggregatzustaende`) | Vorgänge aus dem Alltag den sechs Übergängen zuordnen | Fachwörter an Beobachtungen binden; Teilchen erst in Kapitel 4 | "Beim Verdampfen entsteht ein neuer Stoff" |
| schmelz-und-siedetemperatur (`zustaende/schmelzen-sieden`) | Erwärmungskurve Schritt für Schritt aufnehmen, Plateau deuten | iCan: aus Messreihe ablesen und deuten | "Beim Sieden steigt die Temperatur weiter" |
| aggregatzustand-bei-aeusseren-bedingungen (`zustaende/zustand-vorhersagen`) | Temperatur mit beiden Werten vergleichen; dann Berg und Schnellkochtopf | erst eine Größe (Temperatur), dann die zweite (Druck) | "Wasser siedet immer bei 100 °C" |
| stoffe-erkennen-und-verwenden (`ordnen/stoffe-erkennen`) | Steckbriefe im Detektivfall nacheinander ausschließen | eine Eigenschaft reicht nicht; Verwendung folgt aus Eigenschaft | "Eine Eigenschaft genügt" |
| reinstoffe-und-gemische (`ordnen/reinstoffe-gemische`) | Proben ordnen; Siedeverlauf Wasser/Salzwasser vergleichen | das Aussehen entscheidet nicht, die Kenneigenschaft schon | "Klar heißt Reinstoff" |
| gemische-trennen (`ordnen/trennverfahren`) | Verfahren aus dem Unterschied der Eigenschaften wählen, Reihenfolge für Steinsalz planen | iCan: passendes Verfahren; Begründung über Eigenschaft | "Filtrieren trennt Gelöstes" |
| elemente-und-verbindungen (`ordnen/elemente-verbindungen`) | Zerlegungsversuche deuten (Zucker erhitzen, Wasser mit Strom), Ordnungsleiter vervollständigen | "zerlegbar oder nicht" ist ohne Atome prüfbar | "Verbindung ist ein Gemisch" |
| teilchenmodell (`teilchen/teilchenmodell`) | Diffusion von Tinte beobachten, Erklärung mit Teilchen wählen, Grenzen nennen | Modell kommt, weil der Steckbrief nur beschreibt | "Zwischen den Teilchen ist Luft" |
| aggregatzustaende-mit-teilchenmodell (`teilchen/aggregatzustaende-teilchen`) | Bilder den Zuständen und Übergängen früherer Versuche zuordnen | dieselben Versuche neu gedeutet | "Teilchen wachsen beim Erwärmen" |
| denkmodelle-und-sachmodelle (`teilchen/modelle`) | Modelle in drei Arten sortieren, je eine Grenze angeben | iCan: unterscheiden, Nutzen und Grenze | "Das Modell ist ein Foto" |

### Alte Seiten (lernapps/anorganische-chemie, gelesen)

- `stoffe/stoffeigenschaften`: übt heute vier Bausteine mit Schmelz-/Siedetemperatur und Kupferkabel. Neu: Farbe, Geruch, Härte, Dichte (iCan). Die Inhalte wandern: `zustand-bestimmen` nach `zustaende/zustand-vorhersagen`, `siedetemperatur-ordnen` nach `zustaende/schmelzen-sieden`, `kupfer-kabel` nach `ordnen/stoffe-erkennen`. Ob der Fortschritt beim Seitenwechsel erhalten bleibt: nicht geprüft.
- Datei `data/stoffe.yaml` dort: 5 von 9 Stoffen fest; für die neue Aufgabenform braucht es je Temperaturbereich mehrere Stoffe.
- `stoffe/reinstoffe-gemische` -> `ordnen/reinstoffe-gemische`: `gemische-finden`, `salzwasser-reinstoff` bleiben; die Seite bekommt einen Versuch und zwei weitere Übungen.
- `teilchen/teilchenmodell` -> `teilchen/teilchenmodell`; `zustand-beschreibung`, `wasser-fliesst`, `teilchen-groesser` nach `aggregatzustaende-teilchen`. `ParticleModel` wird durch `TeilchenAnzeige` ersetzt.
- Entfällt: "Klasse 7 und 8" im Einleitungstext, Link auf die Bildungsstandards 2004.

### Scope

Drin: die 15 Bausteine auf Stoffebene und mit dem Kugelteilchenmodell; Filtrieren, Eindampfen, Destillieren (dazu Absetzen als Vorstufe). Draußen: Atome, Symbole, Formeln (#420), Reaktionen (#419; Gasnachweise und Zerlegungen nur als Beobachtung), Säuren/Laugen (#424), Chromatografie, Extraktion, Magnetisieren als eigene Verfahren (stehen in Länderplänen, nicht im iCan), Dichte berechnen. Sprachen de, en.

### Zum Werkzeugablauf

`lernapps plan` kann eine Begründung nicht ändern (nur next/done/skip/add/new), von Hand ist es verboten (`plan-file`). Richtig wäre: bei "Load skill lernapps-explainer-design" keine Auslassung (das Aussehen steht durch den Archetyp fest, siehe Answers); bei "Interview: ask every other topic": "Kein Gespräch: Antworten aus #418 und regeln.md stehen unter Answers"; bei "Load skill lernapps-content-research": kein Auslassen. Die übersprungenen Schritte (exercise-patterns, explainer-design, content-research) sind inzwischen nachgeholt: ihr Ergebnis steht in diesen Notes und unter "Content method".

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] (skipped: Übungsmuster wählen die Kapitelbauer je Seite (PLAN.md); das Gerüst schreibt keine Übungsinhalte) Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] (skipped: Kein Gespräch: Antworten aus #418 und regeln.md stehen unter Answers) Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] (skipped: Vorgaben (#418, regeln.md, C-01, C-02, daten) sind die Quelle; Fachquellen prüfen die Kapitelbauer) Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] (skipped: Vorgaben (#418, regeln.md, C-01, C-02, daten) sind die Quelle; Fachquellen prüfen die Kapitelbauer) Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Genehmigt vom Orchestrator (session_016NmpwdL7mBYogdz19MLRMM) im Auftrag des Menschen am 2026-12-23, nicht vom Menschen direkt. Nachtrag 1, Wortlaut des Menschen: „Ja, guck dir die Pläne an und genehmige sie, wenn sie zum Gesamtplan passen. Ansonsten frag mich“. Orchestrator: „Recherche und Plan (48b876a) sind genehmigt, vom Orchestrator im Auftrag des Menschen. Alle vier Abweichungen sind in Ordnung, `zustand-bestimmen` als Block `generated`, nicht als Komponente.“

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

Kein Interview: Die Antworten stammen aus #418 und epic/regeln.md, nicht aus einem Gespräch.

- Goal: #418 "Ich kann Stoffe sicher untersuchen, an ihren Eigenschaften erkennen, Gemische trennen und Reinstoffe ordnen [...]"
- Learners: Fach Chemie, Einstieg, ohne Vorwissen. In Texten steht keine Klassenstufe (regeln.md).
- Model and focus: #418 "Das virtuelle Labor und der Stoff-Steckbrief".
- Hurdles: regeln.md, Abschnitt 3 (Fehlvorstellungen sind die Ablenker).
- Content: die bauende Session aus Vorgaben und Fachquellen.
- Amount: alle vier Kapitel (regeln.md).
- Languages: Deutsch und Englisch.
- Look and feel: fixed by the archetype.
- Terms: regeln.md, Abschnitt "Schreibweisen".
- Finding the app: offen (Katalogeintrag macht der Orchestrator).

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Genehmigt vom Orchestrator (session_016NmpwdL7mBYogdz19MLRMM) im Auftrag des Menschen am 2026-12-23, nicht vom Menschen direkt. Nachtrag 1, Wortlaut des Menschen: „Ja, guck dir die Pläne an und genehmige sie, wenn sie zum Gesamtplan passen. Ansonsten frag mich“. Orchestrator: „Recherche und Plan (48b876a) sind genehmigt, vom Orchestrator im Auftrag des Menschen. Alle vier Abweichungen sind in Ordnung, `zustand-bestimmen` als Block `generated`, nicht als Komponente.“

### Content method

Gemeinsam für alle Seiten: Abschnitte `warum` (Versuch oder Einstiegsaufgabe), `regel` ("Das siehst du", dann "So erklärst du es"), `beispiel`, `uebung`. Marke Stoff oder Teilchen über jedem Bild. Jede falsche Antwort bekommt Fehler und Weg, nie das Ergebnis. Generatoren haben `naiv(task)` mit Test über 67 Seeds. Jede Seite hat mindestens vier Übungen; die IDs sind Vorschlag, nur die der alten Seiten sind fest. Jede Übung setzt etwas voraus, das die Seite zeigt.

Muster:

| Muster | Art von Können | Form | Daten |
|---|---|---|---|
| Gerät wählen | planen | single-choice vor dem Versuch | – |
| Beobachten oder deuten | beobachten | multiple-choice nach dem Versuch | – |
| Probe aus vier | erkennen | generated, Antwort ein Name aus vier | `src/data/stoffe.yaml` |
| Ablesen | Messwerte | number an Figur oder Messreihe | im Block oder Datei |
| Zuordnen | benennen | matching, auch an `labelled-figure` (legend: false) | – |
| Ablauf | Verfahren | ordering ohne Zahlen | – |
| Fehlvorstellung | urteilen | true-false mit Begründung | – |

Komponenten: `VersuchAnzeige` (C-02) zeigt Schritt für Schritt, was man sieht; kein Block zeigt einen ablaufenden Versuch. `TeilchenAnzeige` (C-01, `kugel`, Pause) zeigt Bewegung, die ein Standbild nicht zeigt. Beide üben nichts; wer vorwärts schaltet, sagt vorher eine Vermutung (Einstiegsaufgabe). Sonst nur Blöcke. Was die App nicht kann: echtes Experimentieren, Riechen, Ritzen, Messen; Sicherheit wird nur als Entscheidung geübt.

Steckbrief (wächst): `table` mit `rowHeaders`, je Tabelle höchstens zwei Stoffspalten; Zeilenfolge aus den Konventionen. Härte steht nur auf der Eigenschaften-Seite, nicht im Steckbrief.

Je Seite (Einstieg · Wechsel · Belohnung · Geschichte, dann Übungen):

- **`stoffe/sicherheit`**: Einstieg: Laborszene: Was würdest du sofort ändern? · Wechsel: ansehen, zuordnen, entscheiden · Belohnung: du gibst dir selbst die Laborregeln · Geschichte: Erster Tag im Labor; weiter: die weißen Pulver.
  Übungen: `geruch-pruefen` sc (Einstieg) · `szene-fehler` matching an `labelled-figure` · `piktogramm-bedeutung` matching · `regeln-waehlen` mc · `bekannt-ungefaehrlich` true-false.
- **`stoffe/stoffeigenschaften`**: Einstieg: Drei weiße Pulver: Woran unterscheidest du sie? · Wechsel: Versuch, Tabelle, ordnen · Belohnung: erste Zeilen des Steckbriefs · Geschichte: Pulver ohne Etikett.
  Übungen: `pulver-unterscheiden` sc · `eigenschaft-untersuchung` matching · `haerte-ordnen` ordering (Ritzprobe) · `dichte-sinkt` generated (welcher von vier Stoffen sinkt).
- **`stoffe/leitfaehigkeit`**: Gips fest: Lampe aus; Gips in destilliertem Wasser: Lampe `schwach`. Einstieg: Womit prüfst du, ob Strom fließt? · Wechsel: wählen, Versuch, Steckbrief · Belohnung: Zeile Leitet Strom? · Geschichte: Salz und Zucker sehen gleich aus.
  Übungen: `lampe-leuchtet` generated (welches von vier Gläsern) · `leiter-finden` mc · `fehler-finden` sc · `wasser-leitet-immer` sc · `pruefen-ordnen` ordering.
- **`stoffe/loeslichkeit`**: Einstieg: Ist das Salz nach dem Rühren weg? · Wechsel: Versuch, rechnen, ordnen · Belohnung: Zeile Löst sich in Wasser? · Geschichte: Salz aus dem Wasser zurückholen.
  Übungen: `salz-weg` sc · `rest-bleibt` generated number (Zugabe minus Löslichkeit) · `eindampfen-schritte` ordering · `beobachtung-loesen` mc.
- **`stoffe/gasnachweise`**: Einstieg: Drei farblose Gase in drei Gläsern: wie unterscheiden? · Wechsel: Versuch, zuordnen · Belohnung: du weist drei Gase nach; Rückblick auf den Steckbrief · Geschichte: Was steckt im Glas?.
  Übungen: Knallgasprobe nur als Beobachtung, ohne Mengen und Anleitung. `probe-waehlen` sc · `probe-beobachtung` matching · `kalkwasser-ablauf` ordering · `gase-gleich` true-false.
- **`zustaende/aggregatzustaende`**: Beginnt mit Versuch (C-02: Eis erhitzen). Einstieg: Pfütze weg: wohin? · Wechsel: ansehen, zuordnen · Belohnung: Übergänge benennen · Geschichte: ein Wintertag.
  Übungen: `pfuetze` sc · `uebergaenge-zuordnen` matching · `uebergang-nennen` generated (sechs Übergänge) · `neuer-stoff` true-false · `kreislauf-ordnen` ordering.
- **`zustaende/schmelzen-sieden`**: Einstieg: Wird Wasser beim Weiterheizen immer heißer? · Wechsel: Vermutung, Versuch, Kurve · Belohnung: Zeilen Schmelz- und Siedetemperatur · Geschichte: Messprotokoll.
  Übungen: `plateau-deuten` sc · `schmelzwert-ablesen` number (Figur) · `siedetemperatur-ordnen` generated · `sieden-steigt` true-false.
- **`zustaende/zustand-vorhersagen`**: Einstieg: Nudeln auf der Zugspitze: dauert das länger? · Wechsel: vergleichen, anwenden · Belohnung: Zustand vorhersagen; Kapitelrückblick · Geschichte: Hütte am Berg, Schnellkochtopf.
  Übungen: `berg-kochen` sc · `zustand-bestimmen` generated · `orte-ordnen` ordering · `ort-druck` matching · `wasser-zugspitze` sc (95 °C auf der Zugspitze: welcher Zustand?) · `wasser-schnellkochtopf` sc (110 °C im Schnellkochtopf: welcher Zustand?).
- **`ordnen/stoffe-erkennen`**: Beginnt mit Versuch (C-02: unbekanntes Pulver, fest und in destilliertem Wasser mit dem Leitfähigkeitsprüfer). Einstieg: Ein Glas ohne Etikett · Wechsel: Fall, Steckbrief, ausschließen · Belohnung: Fall gelöst · Geschichte: Detektivfall.
  Übungen: `erster-schritt` sc · `steckbrief-fall` generated (Stoff aus Eigenschaften) · `kupfer-kabel` sc · `verwendung-eigenschaft` matching · `eine-genuegt` true-false.
- **`ordnen/reinstoffe-gemische`**: Einstieg: Zwei klare Flüssigkeiten: beide rein? · Wechsel: Versuch, ordnen · Belohnung: Ordnungsleiter, Stufe 1 · Geschichte: Proben aus dem Fall.
  Übungen: `klar-rein` sc · `gemische-finden` mc · `salzwasser-reinstoff` true-false · `siedeverlauf-deuten` sc an Figur · `proben-ordnen` matching.
- **`ordnen/trennverfahren`**: Einstieg: Steinsalz: Salz für die Küche? · Wechsel: planen, Versuch · Belohnung: du gewinnst Salz und Wasser zurück · Geschichte: Salz aus dem Bergwerk.
  Übungen: `erster-schritt-salz` sc · `steinsalz-reihenfolge` ordering · `verfahren-eigenschaft` matching · `verfahren-waehlen` generated (vier Verfahren) · `destillat` mc.
- **`ordnen/elemente-verbindungen`**: Einstieg: Kann man Wasser zerlegen? · Wechsel: Versuch, sortieren · Belohnung: Ordnungsleiter fertig; Kapitelrückblick · Geschichte: Was bleibt übrig?.
  Übungen: `zucker-erhitzen` sc · `zerlegbar-waehlen` mc · `leiter-zuordnen` matching · `verbindung-gemisch` true-false.
- **`teilchen/teilchenmodell`**: Beginnt mit Versuch (C-02: Tinte in Wasser; danach Salz löst sich), dann Teilchen-Lupe: Verteilen und Lösen (`anordnung: geloest`). Einstieg: Tinte im Wasser ohne Rühren · Wechsel: beobachten, deuten, Grenzen · Belohnung: ein Modell, das Verteilen erklärt · Geschichte: Der Steckbrief sagt nicht, warum.
  Übungen: `tinte-warum` sc · `diffusion-ordnen` ordering · `modell-grenzen` mc · `luft-dazwischen` true-false · `salz-teilchen` sc (wo ist das gelöste Salz?) · `loesen-ordnen` ordering (Ablauf des Lösens).
- **`teilchen/aggregatzustaende-teilchen`**: Einstieg: Welches Bild zeigt Eis? · Wechsel: Lupe neben alten Versuchen, zuordnen · Belohnung: alte Versuche neu erklärt · Geschichte: Zurück zu Pfütze und Kurve.
  Übungen: `zustand-beschreibung` matching · `wasser-fliesst` sc · `teilchen-groesser` true-false · `erwaermen-ordnen` ordering · `bild-nach-verdampfen` sc (Figuren).
- **`teilchen/modelle`**: Einstieg: Ist die Kugel ein Foto? · Wechsel: sortieren, begründen · Belohnung: du sagst, wofür ein Modell taugt; Rückblick auf alles · Geschichte: Abschluss.
  Übungen: `modellart-zuordnen` matching · `foto` sc · `grenze-nennen` mc · `besser-ist-echter` true-false.

Skizzen der eigenen Bilder und Abläufe: `.vibe/sketches/seiten.md`; Komponenten: `konzepte/mockups/C-01…`, `C-02…`.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [ ] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [ ] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [ ] Build the pattern page stoffe/leitfaehigkeit (de, en) with chapter stoffe and app.yaml: VersuchAnzeige, Steckbrief row, four exercises; shows how a page works from experiment to practice. Commit.
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [ ] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [ ] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [ ] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
- [ ] Build chapter stoffe: sicherheit, stoffeigenschaften (old ids), loeslichkeit, gasnachweise; shows safe lab work and the growing Steckbrief. Commit.
- [ ] Build chapter zustaende: aggregatzustaende, schmelzen-sieden, zustand-vorhersagen, with the moved exercises siedetemperatur-ordnen and zustand-bestimmen; shows states, heating curve, pressure. Commit.
- [ ] Build chapter ordnen: stoffe-erkennen, reinstoffe-gemische, trennverfahren, elemente-verbindungen, with kupfer-kabel, gemische-finden, salzwasser-reinstoff; shows the case and the order ladder. Commit.
- [ ] Build chapter teilchen: teilchenmodell, aggregatzustaende-teilchen, modelle, with TeilchenAnzeige and the three old particle exercises; shows the particle model and its limits. Commit.
<!-- tasks: pages (4 added): the other pages or screens, after the pattern -->
- [ ] Update the content guide so that it describes the app as built (`app-content-matches`).
- [ ] Run `npx --no -- lernapps check` until it passes.
- [ ] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [ ] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [ ] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
