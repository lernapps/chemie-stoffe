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

- `warum` (Einstieg nach `app-content`, „Openings“, Lernziel, nötige Erklärungen, **Vermutung**, „Im Bild“, Versuch, Ergebnistabelle) → `regel` → `beispiel`
  (zweite Frage, **Vermutung**, Versuch, Ergebnistabelle, Deutung, Steckbrief, Kästen) → `uebung`. Wörter erklären,
  **bevor** der Versuch sie braucht, in einfachen Sätzen.
- **Vor jedem Versuch eine Vorhersagefrage** (`single-choice`, id `vermuten-…`), die der Versuch auflöst. `info` nennt
  die Idee hinter der falschen Vermutung und welche Probe sie prüft, nicht das Ergebnis.
- Versuch: Sätze nennen nur Sichtbares; Bild und Satz zeigen dasselbe (schwach ist `lampe: "schwach"`, nicht an);
  jede Probe trägt `inhalt.name`; feste Stücke mit `stueck: true`; alle Zeichen im Bild werden in einem Satz erklärt
  (Kasten = Stromquelle, Kreis mit Kreuz = Lampe); `nojs` nennt alle Ergebnisse; Texte unter der Lampe kurz.
- Nach jedem Versuch eine Ergebnistabelle: Niemand muss sich Ergebnisse merken. Rückmeldungen verweisen auf sie.
- Steckbrief: nur Zeilen, die die Seite erklärt (keine Dichte, solange Dichte nicht eingeführt ist).
- Leitfähigkeit: **Wechselspannung** aus dem Schülernetzgerät nennen, keine Batterie (bei Gleichspannung entsteht in
  Salzwasser Chlor). Im Bild steht „6 V ~“, der Text erklärt das Zeichen.
- Was eine Übung voraussetzt, vorher nennen (Messing ist ein Metall, bevor nach dem Messingschlüssel gefragt wird).
- Steckbrief und Tabellen: kurze Zeilenköpfe, bei 320 px ohne Wischen.
- „Gelöst“ heißt: noch da, fein verteilt, Flüssigkeit klar. Nie „bis man es nicht mehr sieht“.
- Kein Kasten und kein Bildtext sagt die Reihenfolge oder Antwort einer Übung, auch nicht sinngemäß („sauberes Glas,
  saubere Stäbe“ verriet die Fehlersuche). Die Seite nennt den Grundsatz, die Übung wendet ihn an.

- Kein Gefahrzeichen beantwortet eine Vermutung darüber („brandfördernd“ verriet den Glimmspan): die Vermutung an
  eine Probe setzen, deren Zeichen nichts sagt, und das Zeichen im Text offen nutzen.

Übungen:

- **Richtige Option an wechselnden Stellen** (die Plattform mischt `single-choice`/`multiple-choice` nicht): über die
  Seite verteilt, bei `multiple-choice` nicht als Block am Anfang. Optionen ähnlich lang und gleich genau.
- **Nichts ist ohne die Seite lösbar:** keine Klammern oder Wörter, die die Lösung nennen; keine Ablenker, die schon im
  Namen sagen, dass sie falsch sind; keine Fälle, die Alltagswissen entscheidet. Besser: Gemische und neue Fälle, in
  denen man eine Beobachtung der Seite anwenden muss.
- Eine Frage nach Aufbau oder Vorgehen steht nicht vor einem Bild, das die Antwort zeigt: als Fehlersuche in `uebung`.
- Kein `true-false`, wenn die falsche Antwort einen eigenen Weg braucht: `single-choice` mit Meldung je Option.
- `info` sind Aussagen, keine Aufträge wie „Überlege, zu welcher Gruppe …“: bei falschen Optionen **Denkfehler und
  Weg** (wo die Tatsache steht). Nach der Lösung sieht man alle.
- `multiple-choice` und `ordering` bekommen `hint`: bei Mehrfachwahl, was noch fehlt und wie man es findet; beim
  Ordnen der Weg, nicht nur „Lies nach“. Der `hint` erscheint nur, wenn keine falsche Option angekreuzt ist.
- Richtige Werte eines Generators nicht an einem Wort erkennbar (früher immer „Gips“ oder „Salz“); Falschantworten je
  Fehlvorstellung eine Datei. Ab fünf richtigen Werten bleibt jeder unter 30 %.
- `ordering`: kurze Einträge ohne Komma (bei 360 px bricht die schmale Spalte sonst falsch um).
- `generated` mit Auswahl: je Rolle eine Datei (`src/data/<kapitel>-…`, Feld `rang`, gemischt vergeben), Optionen
  `map(sortBy([…], rang), name)`, je falscher Rolle eine `mistakes`-Meldung; `test/naiv/<id>.ts` spielt die
  naheliegende Strategie ohne die Seite (Alltagswissen und die Fehlvorstellung), geprüft über 67 Seeds
  (`npx vp test run`).
- `explanation` nennt den Weg, nie die Antwort. 
Sicherheit, Belege, Ablauf:

- Gefahr-Kasten zu Versuchen: nur im Unterricht mit Lehrkraft, nicht zu Hause nachbauen, wo das gilt.
- Gefahren nur mit Sicherheitsdatenblatt, ECHA oder RiSU (`.vibe/plans/01-chemie-stoffe.md`, „Gefahren“); sonst
  streichen oder als ungeprüft markieren. Wikipedia und Suchauszüge genügen nicht. Tabu: `gestis-api.dguv.de` und jedes
  Token oder jeder Schlüssel, den uns niemand gegeben hat.
- Ansehen: `LERNAPPS_CHROMIUM=/opt/pw-browsers/chromium npx playwright test --trace off`.
- Textmenge: höchstens 350 Wörter und wenige Textblöcke am Stück (Hinweis `explainer-text-load`).
- Belege der Musterseite: RiSU 2023 (keine Geschmacksproben; bis 25 V AC / 60 V DC nicht berührungsgefährlich;
  Netzgerät mit Sicherheitstransformator); gesättigtes Gipswasser etwa 2,2 dS/m
  (https://raw.githack.com/ANZSoilData/def-au-scma/master/html/03/03A1.html).

## Ungeprüft, im PR nennen

- Dass die Lampe bei Gipswasser sichtbar schwach leuchtet: nicht gemessen, kein Beleg. Gesättigtes Gipswasser leitet
  (2,2 dS/m), eine übliche Glühlampe bliebe wohl dunkel; denkbar ist eine sehr sparsame Lampe (LED).
- Dass ein Löffel Brühwürfel, Meerwasser, Lake oder Suppenbrühe die Lampe sichtbar leuchten lässt (Übung
  `lampe-leuchtet`): Grundwissen (enthält Kochsalz), nicht gemessen.
- Chlorbildung bei Gleichspannung in Salzwasser, Zuckerlösung und Gips mit Zucker: Grundwissen, nicht an SDB/RiSU geprüft.
- Abgleich der Versuche (auch der Demo C-02) mit Sicherheitsdatenblatt, ECHA oder RiSU.

Kapitel `stoffe` (Seiten sicherheit, stoffeigenschaften, loeslichkeit, gasnachweise):

- Belege: RiSU 2023 I-2, I-3.10, II-1.5.2, II-1.6.1, II-1.9, II-2.2.2 (Laborregeln, Knallgas); SDB wie im Werkzeugplan
  (Ethanol, Sauerstoff, Kalkwasser); Wasserstoff: Linde, Version 1.3, 07.06.2022 (H220, H280),
  https://produkte.linde-gas.at/sdb_konform/H2_10021694DE.pdf. Stoffwerte, Glimmspan- und Kalkwasserprobe: Wikipedia.
- Ungeprüft: Gefahren beim Eindampfen und bei Kohlenstoffdioxid (kein SDB geöffnet); Versuchsbilder (Mengen 10 g und 40 g
  Salz, Rest am Boden, „Plopp“) nicht nachgemessen; Laborszene und Zeichen-Zuordnung ohne Lernenden-Prüfung.
- Komponente, behoben: `inhalt.name` berührte den Fuß von Brenner, Stativ und Waage. Jetzt ist das Bild mit Probenname
  höher (`bildMasse`). Die Brenner-Seiten in `stoffe` haben weiter keinen Namen.

Aus den Kapitelberichten:

- Gefahren beim Eindampfen und bei Kohlenstoffdioxid: ohne Sicherheitsdatenblatt.
- Stoffwerte, Glimmspan- und Kalkwasserprobe: nur Wikipedia.
- Zucker zerfällt beim Erhitzen in Kohlenstoff und Wasser: nur Suchauszug.
- 102 °C und 104 °C: Beispielwerte, nicht gemessen.
- Werte zu Quecksilber, Aluminium und Stickstoff: aus der alten App übernommen.
- Brenner- und Verbrühungswarnung: ohne Beleg.
- Versuchsbeobachtungen: nicht nachgemessen.
- `VersuchAnzeige` kann weder teilweise gefärbtes Wasser noch einen blauen Feststoff zeigen.

Nach den zwei Schlussprüfungen (`.vibe/pruefung-fach.md`, `.vibe/pruefung-lernende.md`): alle „muss“-Funde behoben.
Nicht behoben, im PR nennen:

- Teilchenbild „flüssig“ liegt in fast geraden Reihen: stärker versetzen ändert die gemeinsame Komponente (C-01) samt
  Überlappungsprüfung und Kopien.
- „Gelöst“, „Steckbrief“, „Siedetemperatur“ werden mehrfach erklärt, `pfuetze`/`neuer-stoff` liegen nah beieinander:
  gewollt, jede Seite erklärt ihre Fachwörter selbst (regeln.md §2).
- „Kochsalz“ und „Salz“: in Wörtern wie „Salzwasser“ und „Salz-Teilchen“ bleibt „Salz“.
- Linktitel „Schmelzpunkt“ und „Siedepunkt“ sind Artikelnamen der Wikipedia.
- Siedesteine (RiSU II-1.6.1): Seite `sicherheit` nennt das Schütteln, die Versuchsbilder zeigen weder das noch Steine.
- Härte und Geruch ohne eigenen Versuch: `VersuchAnzeige` kann weder Ritzen noch Riechen zeigen.
- Everest: Druck 251–253 Torr (West 1999), Siedetemperatur etwa 72 °C aus dem Dampfdruck gerechnet, nicht gemessen.
- Elektrolyse-Zusatz Natriumsulfat: nicht eingestuft (Carl Roth, Sicherheitsinformation 8560, über klueverundschulz.de).
- Vermutungen werden wie jede Auswahlfrage sofort mit richtig/falsch bewertet (auch vor dem Versuch): Die Plattform hat
  keine Frageart ohne Wertung. Die Meldungen nennen vorher nur den Schritt, der prüft.
- Bildnachweis „gemeinfrei“ steht auch auf Englisch: `licence` ist in der Plattform nicht übersetzbar.
- Zwei Steckbrief-Tabellen auf `schmelzen-sieden`: Build-Hinweis „wider than a phone“.
- `explainer-text-load` (5 Seiten über 350 Wörtern) und `explainer-repetition` (`elemente-verbindungen`): Hinweise.
- `vitest` hält Übersetzungen im Zwischenspeicher: Nach einer neuen Datei in `test/naiv/` einmal
  `npx vp test run --clearCache`.
- Neue Versuchsangaben ohne geöffnete Quelle (Grundwissen): Zerfall von Silberchlorid, Silberoxid, Kalk und dem roten
  Pulver (Quecksilberoxid, nicht benannt); Siedetemperatur am Toten Meer, im Flugzeug, auf dem Kilimandscharo (nur
  als Reihenfolge).
- Komponente `VersuchAnzeige`: neue Felder `stand.filter`, `texte.filter`, Gerät `elektrolyse` mit `inhalt.rohre`,
  `stand.strom`, `texte.stromAn/stromAus`; Eiswürfel bleiben im Glas. Alles rückwärtskompatibel, Kopien neu übernehmen.
- Lernbarkeit: Die „muss“-Funde aus `.vibe/pruefung-lernbarkeit.md` und M1, M2 samt K1 bis K8 aus
  `.vibe/pruefung-lernbarkeit-2.md` sind behoben, alle 19 Vermutungen durchgesehen (auch Seitenbeschreibungen). Diese
  letzten Änderungen hat kein neuer Prüfer nachgeprüft. Die Ergebnistabellen stehen offen unter jedem Versuch: Wer vor
  dem Tippen weiterscrollt, sieht sie.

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
