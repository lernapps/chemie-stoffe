# PLAN chemie-stoffe (lernapps/apps#418)

Lies diese Datei, `/home/user/vorgaben/konzepte/epic/regeln.md` (gilt vor dem Issue) und für dein Kapitel
`.vibe/plans/01-chemie-stoffe.md` ("Content method", "Notes"). Vorgaben nur lesen.

## Stand

- Recherche und Plan genehmigt (Orchestrator im Auftrag des Menschen). Werkzeugplan in Phase `code`.
- Gerüst steht: 4 Kapitel, 15 Platzhalter-Seiten (de, en), C-01/C-02 eingebunden, `lernapps check` grün (nur Hinweise).
- Musterseite `src/stoffe/leitfaehigkeit.yaml` gebaut (de, en). Nächstes: ihre Prüfung durch einen frischen Agenten
  als Lernender und fachlich. Danach Haltepunkt "pattern page" des Werkzeugs (braucht eine Antwort; nicht selbst beantworten).
  Dann die Kapitel parallel.

## Muster der Musterseite (übernehmen)

- Aufbau: `warum` (Fall in 2 Absätzen, Wahl des Aufbaus, „Das siehst du / Das bedienst du“, Versuch) → `regel`
  (Beobachtungen vergleichen, dann `definition`) → `beispiel` (zweite Frage, Versuch, Deutung, Steckbrief, Kästen
  „sauber prüfen“ und „Gefahr“) → `uebung`.
- Versuch: Sätze nennen nur Sichtbares; `nojs` nennt alle Ergebnisse; `texte` je Versuch für die genutzten Teile.
- Übungen: eine vor dem Versuch, dann `generated`, Transfer auf Neues (mc), Fehlvorstellung (true-false), Ablauf
  (ordering, kurze Einträge: bei 360 px bricht lange Schrift im Wort). `explanation` erscheint auch nach falscher
  Antwort (nicht bei true-false): sie nennt den Weg, nie die Antwort.
- `generated` mit Auswahl: je Rolle eine Datei (`src/data/<kapitel>-…`, Feld `rang`), Optionen
  `map(sortBy([…], rang), name)`, je falscher Rolle eine `mistakes`-Meldung; dazu `test/naiv/<id>.ts` (Export
  `naiv(optionen)`), geprüft von `test/generated.test.ts` über 67 Seeds (`npx vp test run`).
- Ansehen: `LERNAPPS_CHROMIUM=/opt/pw-browsers/chromium npx playwright test --trace off`.
- Textmenge: höchstens 350 Wörter und wenige Textblöcke am Stück (Hinweis `explainer-text-load`).
- Nachtrag 2 (Koordinator): `gestis-api.dguv.de` und nicht erhaltene Tokens/Schlüssel sind tabu. Gefahren mit
  Sicherheitsdatenblättern, ECHA oder RiSU belegen; Unbelegtes streichen oder als ungeprüft nennen.
- Belege der Musterseite: RiSU (keine Geschmacksproben; Schutzkleinspannung bis 25 V AC), Wikipedia „Elektrische
  Leitfähigkeit“. Ungeprüft: Gipswasser lässt die Lampe schwach leuchten; Zuckerlösung leitet nicht (Grundwissen).

## Befehle

```sh
npm ci
npx vp build                     # nach jeder Seite; Fehler: Datei:Zeile
npx vp check --fix               # vor jedem Commit
npx --no -- lernapps check 2>&1 | tail -20
npx --no -- lernapps screenshots # nach vp build
npx --no -- lernapps plan next   # Aufgaben nur mit `plan` abhaken (nur Koordinator)
git push -u origin work          # nie main, nie --no-verify
```

## Dateien

| Wer | ändert nur |
|---|---|
| Kapitelbauer `stoffe` | `src/stoffe/`, `src/data/stoffe-*.yaml`, `src/images/stoffe-*`, `test/naiv/` |
| Kapitelbauer `zustaende` | `src/zustaende/`, `src/data/zustaende-*.yaml`, `src/images/zustaende-*`, `test/naiv/` |
| Kapitelbauer `ordnen` | `src/ordnen/`, `src/data/ordnen-*.yaml`, `src/images/ordnen-*`, `test/naiv/` |
| Kapitelbauer `teilchen` | `src/teilchen/`, `src/data/teilchen-*.yaml`, `src/images/teilchen-*`, `test/naiv/` |
| Koordinator | `src/app.yaml`, `src/components/`, `komponenten/`, `PLAN.md`, `.vibe/`, `app-content`, Konfiguration |

- Parallel bauen: je Kapitel ein eigener `git worktree` (sonst bricht ein halbes Kapitel den Build der anderen), dort
  `npm ci`; der Koordinator holt die Commits linear (rebase/cherry-pick) nach `work`.
- Platzhalter (`platzhalter`) ganz ersetzen. Seiten- und Titelnamen stehen fest; alte Übungs-IDs siehe unten.
- Glossar entsteht aus `definition`-Blöcken. Jeder Begriff nur in einem Kapitel: `stoffe`: Stoff, Stoffeigenschaft,
  Leiter, Löslichkeit, Dichte; `zustaende`: Aggregatzustand, Schmelz-, Siedetemperatur, Verdunsten, Sieden;
  `ordnen`: Reinstoff, Gemisch, Destillat, Element, Verbindung; `teilchen`: Teilchenmodell, Diffusion, Denkmodell,
  Sachmodell. Weitere Begriffe dem Koordinator nennen.
- Steckbrief: je Seite eine `table` (`rowHeaders`, ≤ 2 Stoffspalten), Zeilen: Aussehen · Zustand bei 20 °C · Leitet
  Strom? · Löst sich in Wasser? · Schmelztemperatur · Siedetemperatur · Dichte · Gefahr; nur eingeführte Zeilen.

## Verbindliche Werte (alle Kapitel gleich; Quellen im Werkzeugplan)

| Stoff | Schmelz / Siede °C | Dichte g/cm³ | Leitet? | Löslichkeit |
|---|---|---|---|---|
| Wasser (destilliert) | 0 / 100 | 0,998 | kaum (Lampe aus) | – |
| Kochsalz | 801 / 1461 | 2,16 | fest nein, gelöst ja | 358 g/L |
| Zucker | zersetzt sich (ab etwa 160) | 1,57 | fest nein, gelöst nein | an der Quelle prüfen |
| Gips | zersetzt sich (gibt Wasser ab) | 2,31 | fest nein, in Wasser ja, schwach | etwa 2 g/L |
| Ethanol (Hauptteil von Spiritus) | −114,5 / 78 | 0,789 | nein | mischt sich |

Weitere Werte aus `daten/stoffe.yaml` vorher an der Quelle prüfen. Spiritus ist nie ein Reinstoff.

## Auflagen

- Übung sagt den Zustand aus Temperatur und Ort/Druck vorher (Wasser 95 °C Zugspitze, 110 °C Schnellkochtopf).
  Siedetemperatur auf der Zugspitze (etwa 90 °C) noch ohne geöffnete Quelle: vor dem Bau prüfen.
- Kapitel 4 erklärt und übt Lösen mit Teilchen. Kapitel 2 bis 4 beginnen mit einem Versuch (`VersuchAnzeige`).
- Gips überall gleich; Lampe kennt nur an/aus: `lampe: true`, Satz "leuchtet schwach"; Übungen werten leitend.
- Knallgas ohne Mengen und Anleitung.
- Nicht ausführen: Veröffentlichen, Listing, Push auf `main`, Katalog-PR (auch die Aufgaben der Phase Commit dazu).
  Ende: PR `work` → `main`. Im PR: Links und Fortschritt der alten Seiten ziehen nicht um; Komponenten wurden nur
  neu formatiert.
- Vor dem PR zwei Prüfungen, je ein neuer Agent: Kind der Zielstufe (de, en); Chemie, Sicherheit, Bildrechte.

## Alte Seiten

Quelle `/home/user/lernapps/anorganische-chemie/src/` (nur lesen). Rohstoff. Übungs-IDs bleiben:
zustand-bestimmen (`zustand-vorhersagen`), siedetemperatur-ordnen (`schmelzen-sieden`), kupfer-kabel
(`stoffe-erkennen`), gemische-finden, salzwasser-reinstoff (`reinstoffe-gemische`), zustand-beschreibung,
wasser-fliesst, teilchen-groesser (`aggregatzustaende-teilchen`).

## Komponenten

`VersuchAnzeige` und `TeilchenAnzeige`: Props, Demo, README in `komponenten/`; Regeln in
`.agents/skills/lernapps-explainer/references/components.md`. Vorlagen zum Kopieren der Props:
`komponenten/versuch-anzeige/versuche.js`, `komponenten/teilchen-anzeige/demo.js`. Nicht ändern.
