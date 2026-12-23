# PLAN chemie-stoffe (lernapps/apps#418)

Lies diese Datei plus `/home/user/vorgaben/konzepte/epic/regeln.md` (gilt vor dem Issue), `epic/issues/418.md`,
`konzepte/C-01-teilchen-lupe.md`, `C-02-versuch.md`, `mockups/`, `daten/`. Vorgaben nur lesen.

## Stand

- Da: `lernapps init` + `update` + `skills --archetype explainer` (Tooling 0.27.0), LICENSE, Werkzeugplan. Branch `work`, nie auf `main`.
- **Gesperrt: noch keine App (`src/` fehlt).** `lernapps create` braucht den Werkzeugplan in Phase `code`. Er steht am
  Checkpoint "research": `lernapps plan: a checkpoint cannot be skipped: ask the creator and wait for the answer`.
  Nicht umgehen, keine Antwort erfinden, die App nicht von Hand anlegen. Bis dahin kein Code, keine Komponenten.
- Entsperren (nur mit echten Worten des Menschen; danach folgt ein zweiter Checkpoint "Plan bestätigen"):
  `npx --no -- lernapps plan done --answer "<Wortlaut>"`, `plan next` bis Phase `code`, dann
  `npx --no -- lernapps create --archetype explainer`. `create` will wohl einen leeren Ordner: `README.md`, `LICENSE`,
  `PLAN.md` vorher beiseitelegen, danach zurück (LICENSE-Zeile "Copyright (c) 2026 Oliver Jägle"). Dann `npm install`.
- Danach: `src/app.yaml` (`format: 2`, `strand: chemie/stoffe-und-teilchen`, `languages: [de, en]`), 4 Kapitel unten,
  app-content-Skill füllen, C-02, C-01, Musterseite, übrige Seiten, Selbsteinschätzung, zwei Prüfungen, PR.

## Seiten (Kapitelordner/Datei: Baustein = `competencies`; Inhalt, Bild)

Kapitel 1 `stoffe` – Sicher im Labor: Eigenschaften untersuchen
- `sicherheit`: sicherheit-beim-experimentieren; Regeln, Piktogramme, Laborszene mit Fehlern (`labelled-figure`, SVG)
- `stoffeigenschaften`: stoffeigenschaften-beschreiben; führt Labor und Steckbrief ein (`table`, VersuchAnzeige)
- `leitfaehigkeit`: elektrische-leitfaehigkeit; VersuchAnzeige (Leitfähigkeitsprüfer)
- `loeslichkeit`: loeslichkeit; VersuchAnzeige (Becherglas)
- `gasnachweise`: gasnachweise; VersuchAnzeige (Glimmspan, Kalkwasser, Knallgasprobe)

Kapitel 2 `zustaende` – Fest, flüssig, gasförmig
- `aggregatzustaende`: aggregatzustaende-beschreiben; Übergänge
- `schmelzen-sieden`: schmelz-und-siedetemperatur; Erwärmungskurve (VersuchAnzeige Thermometer, Brenner; Kurve als SVG)
- `zustand-vorhersagen`: aggregatzustand-bei-aeusseren-bedingungen; Temperatur und Druck (Berg, Schnellkochtopf).
  Ein Regler wäre eine eigene Komponente; erst prüfen, ob Blöcke reichen.

Kapitel 3 `ordnen` – Stoffe erkennen, trennen und ordnen
- `stoffe-erkennen`: stoffe-erkennen-und-verwenden; Detektivfall mit Steckbriefen
- `reinstoffe-gemische`: reinstoffe-und-gemische; Ordnungsleiter beginnt
- `trennverfahren`: gemische-trennen; Steinsalz, Sand, Wasser: Filtrieren, Eindampfen, Destillieren (Destillation: eigenes SVG)
- `elemente-verbindungen`: elemente-und-verbindungen; zerlegbar oder nicht, keine Atome/Formeln

Kapitel 4 `teilchen` – Alles besteht aus Teilchen
- `teilchenmodell`: teilchenmodell; Diffusion (Tinte, Duft), TeilchenAnzeige; Satz "kein Maßstab"
- `aggregatzustaende-teilchen`: aggregatzustaende-mit-teilchenmodell; TeilchenAnzeige neben früheren Versuchen
- `modelle`: denkmodelle-und-sachmodelle

Keine `recap`-Seite: alles Vorwissen übt die App selbst.

## Alte Seiten (Umzug)

Quelle `/home/user/lernapps/anorganische-chemie/src/` (nur lesen; dort bleiben sie, bis diese App online ist).
Rohstoff, keine Vorgabe; müssen die Regeln erfüllen. **Seiten- und Übungs-IDs bleiben.**

| alt | neu | Übungs-IDs |
|---|---|---|
| `stoffe/stoffeigenschaften` | `stoffe/stoffeigenschaften` | zustand-bestimmen, siedetemperatur-ordnen, kupfer-kabel (dürfen mit ihrem Inhalt auf die passende Seite in Kap. 1–3) |
| `stoffe/reinstoffe-gemische` | `ordnen/reinstoffe-gemische` | gemische-finden, salzwasser-reinstoff |
| `teilchen/teilchenmodell` | `teilchen/teilchenmodell` | zustand-beschreibung, wasser-fliesst, teilchen-groesser (die zu Zuständen ggf. auf `aggregatzustaende-teilchen`) |

Abschnitts-IDs dort: `warum`, `regel`, `beispiel`, `uebung`.

## Komponenten (`src/components/`, keine Unterordner)

- `VersuchAnzeige.vue/.ts/.test.ts` (C-02, zuerst) und `TeilchenAnzeige.vue/.ts/.test.ts` (C-01, nur `modell: kugel`,
  mit Pause-Knopf; Ausgangspunkt `ParticleModel.*` der alten App). Props, Bedienung, Fachliches: C-01/C-02.
- Nur Anzeige, kein `answer`; geübt wird mit Plattform-Blöcken (Bild dort als `figure`).
- Nach dem Bau an den Orchestrator melden (Repo, Pfad, Commit): neun Apps kopieren sie. Größe je ≤ 20 kB gzip.
- Einbinden: `{ type: vue-component, component: VersuchAnzeige, props: {...}, nojs: {de, en} }`. Props mit
  `defineProps<{…}>` ohne importierte Typen. Ein `string`-Prop gilt als Lerntext (Map je Sprache); IDs ggf. als Literal-Typ
  oder prüfen, was der Build verlangt. Farben nur `--page-*`; `window` erst in `onMounted`;
  Server- und Browser-Erstbild gleich; Ziele ≥ 44 px; `prefers-reduced-motion`; Text unter Bild `aria-live`.
- Details: `.agents/skills/lernapps-explainer/references/components.md`.

## Bauen und prüfen (im Repo, erst nach `create`)

```sh
npm ci                                   # einmalig
npx vp build                             # nach jeder Seite; Fehler: Datei:Zeile
npx vp check --fix                       # formatiert, vor jedem Commit
npx --no -- lernapps check 2>&1 | tail -20   # alles; Bericht node_modules/.cache/lernapps/validation-report.yaml
npx --no -- lernapps screenshots         # Bilder nach screenshots/ (nach vp build)
git push -u origin work
```

Nie `--no-verify`. Die `lernapps-*`-Skills nie ändern.

## Konventionen

- Skills lesen: `.agents/skills/lernapps-explainer/SKILL.md` (+ `references/blocks.md`, `exercises.md`),
  `lernapps-explainer-design/references/rules.md`, `lernapps-content-questions`.
- Jeder Lerntext `{ de: …, en: … }`; "du"/"you". Nirgends eine Klassenstufe.
- Schreibweisen: regeln.md §2 (Iod, Oxid, Schmelztemperatur, "Wasser-Molekül" …). Fachwörter beim ersten Mal je Seite
  erklären; `definition` nur einmal in der App (füllt das Glossar).
- Jedes Kapitel beginnt mit einem Versuch; "Das siehst du" (nur Sichtbares) vor "So erklärst du es".
- Jedes Bild trägt die Ebene mit Wort: Stoff (grün), Teilchen (blau), Formel (violett).
- Steckbrief: `table` mit `rowHeaders`, Zeilenfolge: Aussehen · Zustand bei 20 °C · Leitet Strom? · Löst sich in Wasser? ·
  Schmelztemperatur · Siedetemperatur · Dichte · Gefahr; Zeile erst, wenn eingeführt. Höchstens 3 Spalten.
- Labor-Stoffe: Zucker, Kochsalz, Gips, Wasser, Spiritus.
- Stoffwerte aus `daten/stoffe.yaml`, vor Nutzung an der Quelle prüfen; Gefahren nach GESTIS. Nur genutzte Einträge nach
  `src/data/`. Piktogramme aus `daten/piktogramme/` mit Wort und Nachweis nach `src/images/`.
- Je Seite ≥ 4 Übungen, gemischt, keine ohne die Seite lösbar; `ordering` ohne Zahlen in den Optionen; richtige Option an
  wechselnden Stellen; Rückmeldung nennt Fehler und Weg, nie das Ergebnis; Generatoren mit `naiv(task)`-Test über 67 Seeds
  (≥ 70 % falsch, keine feste Antwort > 30 %). Fehlvorstellungen aus regeln.md §3 als Ablenker.
- Ids: klein, Bindestrich, nach Veröffentlichung fest.
- Ein Kapitelbauer ändert nur seinen Ordner (und eigene Dateien in `src/data/`, `src/images/`). `src/app.yaml`,
  Komponenten und PLAN.md bleiben beim Koordinator. Ungeklärtes ins PR.
- Lernlandkarte nicht ändern; Funde sammeln.

## C-01 TeilchenAnzeige (gebaut, `modell: kugel`)

- `src/components/TeilchenAnzeige.vue/.ts/.test.ts`; Schnittstelle, Demo und Browserprüfung: `komponenten/teilchen-anzeige/`
  (README dort, weil `src/components/` keine anderen Dateien erlaubt).
- Vor `lernapps create` auch `src/` und `komponenten/` beiseitelegen und danach zurücklegen.
- Offen bis zur App: `lernapps check`, `vp build` mit `vue-component`-Block. Geprüft: Demo in Chromium, Unit-Test und
  `vue-tsc` in einem Wegwerfordner, `readComponents` des Explainers ohne Befund.

## C-02 `VersuchAnzeige` (gebaut ohne App-Gerüst)

- `src/components/VersuchAnzeige.{vue,ts,test.ts}`, `VersuchZeichen.ts`; README, Demo, Prüfung in
  `komponenten/versuch-anzeige/`. Vom Komponenten-Leser des Builds ohne Fehler gelesen; `lernapps check` steht aus.
- Offen mit der App: vor `create` auch `src/` und `komponenten/` beiseitelegen; danach Test mit `vite-plus`,
  `vp check --fix`, `lernapps check`; GESTIS je Versuch prüfen; prüfen, ob `lernapps check` `komponenten/` mag.
