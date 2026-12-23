---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: explore
prePushFailures: 0
failedChecks: {}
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

- Archetyp `explainer`: Erklärseiten mit Übungen (Issue #418).
- Format 2, `strand: chemie/stoffe-und-teilchen`, Deutsch und Englisch.
- 4 Kapitel, je Baustein eine Seite (15), keine Wiederholungsseite: alle `requires` liegen in der App.
- Interview und Checkpoints entfallen: #418 ist laut eigenem Wortlaut "fertig entworfen und kann ohne Rückfrage umgesetzt werden"; offene Fragen entscheidet die bauende Session (epic/regeln.md).


## Notes

Karte chemie (explainerFocus strand, am 2026-12-23 geladen), Strang stoffe-und-teilchen, alle 15 Bausteine aus #418 vorhanden. Vorgaben: konzepte/epic/regeln.md, issues/418.md, C-01, C-02, daten/. Bausteine je Kapitel und Seite: PLAN.md im Repo. Ungeprüft: Lehrpläne, Leitfähigkeitswerte in daten/stoffe.yaml.
Seite je Baustein und Vorwissen: PLAN.md (alles Vorwissen übt die App selbst). Fehlvorstellungen als Ablenker: regeln.md, Abschnitt 3; die Zuordnung je Seite macht der Kapitelbauer.
Scope: drin Stoffebene und Kugelteilchenmodell; draußen Atome/Symbole/Formeln (#420), Reaktionen (#419), Säuren/Laugen (#424). Sprachen de, en.

Weg und Fehlvorstellung je Baustein (Entwurf, "(guess)"; Kapitelbauer dürfen ändern):
- sicherheit-beim-experimentieren: Fehler in Szene finden; "Bekanntes ist ungefährlich".
- stoffeigenschaften-beschreiben: Pulver vergleichen; Form als Stoffeigenschaft.
- elektrische-leitfaehigkeit: Lampe beobachten; "Wasser leitet immer gut".
- loeslichkeit: lösen und eindampfen; "Salz verschwindet".
- gasnachweise: Probe zuordnen; "alle Gase zeigen dasselbe".
- aggregatzustaende-beschreiben: Übergänge zuordnen; "beim Verdampfen entsteht ein neuer Stoff".
- schmelz-und-siedetemperatur: Kurve lesen; "beim Sieden steigt die Temperatur weiter".
- aggregatzustand-bei-aeusseren-bedingungen: Werte vergleichen; "Wasser siedet immer bei 100 °C".
- stoffe-erkennen-und-verwenden: Steckbriefe vergleichen; "eine Eigenschaft genügt".
- reinstoffe-und-gemische: ordnen; "klar heißt Reinstoff".
- gemische-trennen: Verfahren nach Eigenschaft wählen; "Filtrieren trennt Gelöstes".
- elemente-und-verbindungen: zerlegbar prüfen; "Verbindung ist ein Gemisch".
- teilchenmodell: Diffusion deuten; "zwischen Teilchen ist Luft".
- aggregatzustaende-mit-teilchenmodell: Bild zuordnen; "Teilchen wachsen beim Erwärmen".
- denkmodelle-und-sachmodelle: Modelle sortieren; "das Modell ist ein Foto".

Zum Werkzeugablauf: Beim Überspringen sind die Begründungen der zwei Interview-/Design-Aufgaben um eine Aufgabe verrutscht; maßgeblich sind "Answers" und "Key decisions".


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
- [ ] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.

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

- [ ] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [ ] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [ ] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [ ] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [ ] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [ ] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [ ] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.

### Content method

Siehe PLAN.md (Seiten, Bausteine, Komponenten `VersuchAnzeige` und `TeilchenAnzeige`, Steckbrief als `table`).

<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [ ] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [ ] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [ ] Load skill `lernapps-explainer`.
- [ ] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [ ] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
<!-- tasks: pattern: the one page or screen that is the pattern for the others -->
- [ ] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [ ] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [ ] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
<!-- tasks: pages: the other pages or screens, after the pattern -->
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
