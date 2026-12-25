---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Detail: `PLAN.md` (files, shared values, conditions) and `.vibe/plans/01-chemie-stoffe.md` ("Content method": per page
the story and the exercise ids; "Notes": competencies, misconceptions, sources).

## Curriculum

No single school system; map strand `chemie/stoffe-und-teilchen`. Orientation: KMK Bildungsstandards Chemie MSA 2024,
Bayern LehrplanPLUS Chemie 8, Niedersachsen and Hessen Kerncurricula (addresses in the plan, "Notes").

## Competencies

One page each, in `competencies`; the "Ich kann" sentences are on the map.

- `src/stoffe/`: sicherheit, stoffeigenschaften, leitfaehigkeit, loeslichkeit, gasnachweise
- `src/zustaende/`: aggregatzustaende, schmelzen-sieden, zustand-vorhersagen
- `src/ordnen/`: stoffe-erkennen, reinstoffe-gemische, trennverfahren, elemente-verbindungen
- `src/teilchen/`: teilchenmodell, aggregatzustaende-teilchen, modelle

## Content structure

Sections `warum` (experiment or opening task), `regel` ("Das siehst du", then "So erklärst du es"), `beispiel`,
`uebung`. Chapters 2 to 4 start with an experiment (`VersuchAnzeige`); chapter 4 explains and practises dissolving
with particles. At least four exercises a page.

## Openings (every learning page, de and en)

Pick the learners up before the topic. The world of the app is a laboratory, the learner's role is to work in it.

- Block order in `warum`: opening text, then the goal ("Danach kannst du …"), then the explanations the experiment
  needs, then the prediction.
- First learning page (`src/stoffe/sicherheit.yaml`): world, role, thing, question in three to five short sentences.
  "Stell dir vor" / "Imagine you" stands only here.
- Every other page: one or two sentences that a direct visitor understands (who does what, where), and the question.
- No refrain: each page starts with its own concrete thing or process, never all with the same words. Everyday things
  (soup, puddle, pasta on a mountain) need no lab.
- The intro in `src/app.yaml` also says in two or three short sentences what one does in the app; no school year.
- One idea per sentence, about 15 words at most; at most two new words, each explained in its own sentence.
- Cut explanations move to where they are needed. An opening never gives away the outcome of a prediction.
- A `recap` page gets no world and no role.

## Terminology

"du" / "you"; no school year anywhere. Iod, Oxid, Schmelztemperatur, Siedetemperatur, Kochsalz (Natriumchlorid) once,
"Wasser-Molekül" for the particle (but no atoms or formulas in this app). Each `definition` once in the app (table in
`PLAN.md`).

## Exercise patterns

Device choice (single-choice before the experiment), observe or explain (multiple-choice), one sample of four
(`generated`, data file, `naiv(task)` test over 67 seeds), read a value (number), match (matching, labelled figure),
order a procedure (ordering, no numbers), misconception (true-false). Feedback names the mistake and the way, never the
result. A safety sign must not answer the prediction next to it (GHS03 gave away the glowing splint): predict at a test
whose sign says nothing about the outcome, and use the sign openly in the text. Predict the state from temperature and place or pressure (`src/zustaende/zustand-vorhersagen.yaml`; `zustand-bestimmen` asks
for solid, liquid and gas, data field `frage`). An element or metal "cannot be split into other substances": never write that
heat or current never turn it into another substance (copper turns into copper oxide).

In a long `generated` task only the question is bold: mark it with `**` and set the rest normal in `app.css`
(by exercise id). No-break space before °C and hPa (`src/zustaende/zustand-vorhersagen.yaml`, its data file).

## Figures

Own SVG in `src/images/` or free licence with credit. Each picture names its level: Stoff (green), Teilchen (blue),
Formel (violet). `VersuchAnzeige` shows experiments, `TeilchenAnzeige` (`kugel`) particles; both only display.
Lamp `true`, `false` or `"schwach"`: gypsum dry off, in distilled water `"schwach"`, picture and sentence alike.

## Sources

As under "Notes" of the plan. Boiling temperature of iron 2861 °C (element table, Ernst Klett Verlag 2023). Check each substance value at its source; hazards with a manufacturer's safety data sheet, ECHA or RiSU (never
`gestis-api.dguv.de`, no token that was not given to us); else delete them or mark them as unchecked. Squeaky pop test
without amounts or instructions.

- Electrolysis (`src/ordnen/elemente-verbindungen.yaml`): water with sodium sulfate, not classified (Carl Roth, safety
  information 8560, 22.07.2019, https://klueverundschulz.de/media/Datenblaetter/SDB_8560_DE_DE.pdf). Hydrogen at the minus
  pole, oxygen at the plus pole; signs GHS02 and GHS03 (oxygen: GHS04 too where a gas cylinder is shown).
- Summit of Mount Everest: 251–253 Torr, about 335 hPa (West 1999, https://doi.org/10.1152/jappl.1999.86.3.1062); water
  boils there at about 72 °C (computed from the vapour pressure of water, not measured).

## Adding a chapter or round

1. Folder with `chapter.yaml`, pages listed; add it to `chapters` in `src/app.yaml`. 2. Page with `competencies` from
the map, structure as above. 3. Data in `src/data/`, images in `src/images/`. 4. `npx vp check --fix`,
`npx --no -- lernapps check`. 5. Commit.

## Rules learned from mistakes

The section "Muster der Musterseite" of `PLAN.md`: read it before every page.
