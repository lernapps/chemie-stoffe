# PLAN chemie-stoffe (lernapps/apps#418)

Lies diese Datei, `/home/user/vorgaben/konzepte/epic/regeln.md` (gilt vor dem Issue) und für dein Kapitel
`.vibe/plans/01-chemie-stoffe.md` ("Content method", "Notes"). Vorgaben nur lesen.

## Stand

- Recherche und Plan genehmigt (Orchestrator im Auftrag des Menschen). Werkzeugplan in Phase `code`.
- Gerüst steht: 4 Kapitel, 15 Platzhalter-Seiten (de, en), C-01/C-02 eingebunden, `lernapps check` grün (nur Hinweise).
- Musterseite `src/stoffe/leitfaehigkeit.yaml` gebaut (de, en), geprüft (`.vibe/pruefung-musterseite.md`), Funde
  behoben. Danach Haltepunkt "pattern page" des Werkzeugs (braucht eine Antwort; nicht selbst beantworten).
  Dann die Kapitel parallel.

## Muster der Musterseite (übernehmen)

Aufbau und Darstellung:

- `warum` (Fall, neue Wörter wie „gelöst“ und „destilliertes Wasser“, „Das siehst du / Das bedienst du“, Versuch,
  Ergebnistabelle) → `regel` → `beispiel` (zweite Frage, Versuch, Ergebnistabelle, Deutung, Steckbrief, Kästen) →
  `uebung`. Wörter erklären, **bevor** der Versuch sie braucht.
- Versuch: Sätze nennen nur Sichtbares; Bild und Satz zeigen dasselbe (schwach ist `lampe: "schwach"`, nicht an);
  jede Probe trägt `inhalt.name`; feste Stücke mit `stueck: true`; alle Zeichen im Bild werden in einem Satz erklärt
  (Kasten = Stromquelle, Kreis mit Kreuz = Lampe); `nojs` nennt alle Ergebnisse; Texte unter der Lampe kurz.
- Nach jedem Versuch eine Ergebnistabelle: Niemand muss sich Ergebnisse merken. Rückmeldungen verweisen auf sie.
- Steckbrief: nur Zeilen, die die Seite erklärt (keine Dichte, solange Dichte nicht eingeführt ist).
- „Gelöst“ heißt: noch da, fein verteilt, Flüssigkeit klar. Nie „bis man es nicht mehr sieht“.
- Kein Kasten sagt die Reihenfolge oder Antwort einer Übung fast wörtlich.

Übungen:

- **Richtige Option an wechselnden Stellen** (die Plattform mischt `single-choice`/`multiple-choice` nicht): über die
  Seite verteilt, bei `multiple-choice` nicht als Block am Anfang. Optionen ähnlich lang und gleich genau.
- **Nichts ist ohne die Seite lösbar:** keine Klammern oder Wörter, die die Lösung nennen; keine Ablenker, die schon im
  Namen sagen, dass sie falsch sind; keine Fälle, die Alltagswissen entscheidet. Besser: Gemische und neue Fälle, in
  denen man eine Beobachtung der Seite anwenden muss.
- Eine Frage nach Aufbau oder Vorgehen steht nicht vor einem Bild, das die Antwort zeigt: als Fehlersuche in `uebung`.
- Kein `true-false`, wenn die falsche Antwort einen eigenen Weg braucht: `single-choice` mit Meldung je Option.
- `info` sind Aussagen (Tatsache oder wo sie steht), keine Aufträge wie „Überlege, zu welcher Gruppe …“, und nennen
  nicht, ob die Option richtig ist. Nach falscher Antwort sieht man alle.
- `generated` mit Auswahl: je Rolle eine Datei (`src/data/<kapitel>-…`, Feld `rang`, gemischt vergeben), Optionen
  `map(sortBy([…], rang), name)`, je falscher Rolle eine `mistakes`-Meldung; `test/naiv/<id>.ts` spielt die
  naheliegende Strategie ohne die Seite (Alltagswissen und die Fehlvorstellung), geprüft über 67 Seeds
  (`npx vp test run`).
- `explanation` nennt den Weg, nie die Antwort. `ordering`: kurze Einträge.

Sicherheit, Belege, Ablauf:

- Gefahr-Kasten zu Versuchen: nur im Unterricht mit Lehrkraft, nicht zu Hause nachbauen, wo das gilt.
- Gefahren nur mit Sicherheitsdatenblatt, ECHA oder RiSU (`.vibe/plans/01-chemie-stoffe.md`, „Gefahren“); sonst
  streichen oder als ungeprüft markieren. Wikipedia und Suchauszüge genügen nicht. Tabu: `gestis-api.dguv.de` und jedes
  Token oder jeder Schlüssel, den uns niemand gegeben hat.
- Ansehen: `LERNAPPS_CHROMIUM=/opt/pw-browsers/chromium npx playwright test --trace off`.
- Textmenge: höchstens 350 Wörter und wenige Textblöcke am Stück (Hinweis `explainer-text-load`).
- Belege der Musterseite: RiSU 2023 (keine Geschmacksproben; bis 25 V AC / 60 V DC nicht berührungsgefährlich;
  Batterie oder Netzgerät mit Sicherheitstransformator); gesättigtes Gipswasser etwa 2,2 dS/m
  (https://raw.githack.com/ANZSoilData/def-au-scma/master/html/03/03A1.html).
- **Ungeprüft:** dass eine Lampe bei Gipswasser sichtbar schwach leuchtet (nicht gemessen; eine übliche Glühlampe bliebe
  wohl dunkel, die Seite sagt „braucht nur wenig Strom“); Zuckerlösung und Gips mit Zucker (Grundwissen).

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
- Gips überall gleich: fest aus; in Wasser `lampe: "schwach"`, Satz "leuchtet schwach"; Übungen werten leitend.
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
`komponenten/versuch-anzeige/versuche.js`, `komponenten/teilchen-anzeige/demo.js`. Nicht ändern (C-02: nur Koordinator, rückwärtskompatibel).
