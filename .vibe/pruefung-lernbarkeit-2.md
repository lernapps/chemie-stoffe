# Nachprüfung der Lernbarkeit: nur die behobenen Stellen (#418)

Stand `work` bei `dd1c413`, 2026-12-23. Vorlage: `.vibe/pruefung-lernbarkeit.md` (7 Funde „muss“). Auftrag:
`konzepte/epic/lernpruefung.md` und `regeln.md`, Nachtrag 3 (Branch `vorgaben`, `14f8988`). Prüfer: neuer Agent, Modell
Fable 5.2, an der App nicht mitgebaut. Geändert habe ich nichts außer dieser Datei.

Geprüft im Browser (`vp dev`, Chromium, 360 px), deutsch und englisch: die zehn Seiten, auf denen die Funde lagen, ganz
gelesen; alle neuen und umgebauten Übungen gelöst, deutsch einmal richtig und mehrfach falsch (bei Einfachwahl fast
immer jede falsche Option), englisch einmal richtig und meist einmal falsch; die neuen Versuche (Wasserzerlegung, Zucker) Schritt für Schritt; die Teilchen-Lupe
bedient; die fünf Selbsteinschätzungen geöffnet. Die Quelldateien und der Diff kamen danach. `npx vp test run`: 37 von 37
Tests bestehen.

## Ergebnis

Alle sieben Funde sind im Kern behoben. Zwei kleine Stellen bleiben, an denen die Antwort vor dem Nachdenken dasteht
(M1, M2). Beide sind Einzeiler.

| Fund | Stand | Beleg aus dem Browser |
|---|---|---|
| 1 Kapitel 1 endet ohne schwierige Übung | **behoben** | `gasnachweise` endet mit `zwei-befunde` (drei von fünf, negativer Befund deuten) und `drei-glaeser` (zwei Proben, Ausschluss). Beide schwer, beide nicht aus der Tabelle ablesbar. |
| 2 Kapitel 3 endet ohne schwierige Übung | **behoben** | `leiter-zuordnen` und `zerlegbar-waehlen` haben neue Stoffe mit Beobachtung (Messing, Silberchlorid, Kalk, Silberoxid). Schluss: `verbindung-finden` (erzeugt, 9 Fälle) und `rotes-pulver` (Trennen gegen Zerlegen begründen). |
| 3 Letzte Seite endet leicht, `modell-frage` trivial | **behoben** | `modell-frage`: je Modell eine Frage, die es beantwortet, und eine, die offen bleibt. `grenze-nennen` mit neuen Fällen (Magnet, Gold). Schluss: `stadtplan`, `neues-modell`. Rest siehe K3. |
| 4 Triviale Übungen | **behoben bis auf `vermuten-wasser`** | Einzeln unten. |
| 5 Falscher Verweis „Schritt 4“ | **behoben** | `vermuten-eindampfen` sagt de „Schritt 5 prüft das“, en „Step 5 tests it“. Schritt 5 zeigt den weißen Rest. |
| 6 `modelle` ohne Bild | **behoben** | Teilchen-Lupe (Salzwasser) steht oben, Bild Globus/Kläranlage/Murmeln bei den Begriffen, Teilchenbild als Material in `foto`. Bei 360 px alles ohne Querscrollen. |
| 7 Teilchen-Lupe nicht eingeführt | **behoben** | `teilchenmodell`: „Stell dir eine Teilchen-Lupe vor …“, alle vier Knöpfe genannt; „viel später“ und „Pause/Bewegen“ tun, was der Text sagt. `aggregatzustaende-teilchen`: Schritt 1 → fest, 3 → flüssig, 4 → gasförmig. Englisch gleich. |

### Fund 4 im Einzelnen

| Übung | Stand | Stufe jetzt | Bemerkung |
|---|---|---|---|
| `kupfer-kabel` | behoben | m | Zwei Bedingungen aus der Kartei; „Aluminium ist für leichte Teile beliebt“ ist die Falle, richtig ist Magnesium. |
| `eine-genuegt` | behoben | m | Zinn und Zink passen beide zur Dichte; je zwei „Ja“ und „Nein“. |
| `verwendung-eigenschaft` | behoben | m | Vier Aufträge, sechs Metalle, nur aus der Kartei lösbar. |
| `orte-ordnen` | behoben | l | Vier Orte, die nicht in der Tabelle stehen, darunter einer unter dem Meeresspiegel. Man braucht die Regel, keine Zahl. |
| `zustand-beschreibung` | behoben | l bis m | Links Beobachtungen statt der Zustandsnamen. |
| `wasser-fliesst` | behoben | l | Optionen 54 bis 58 Zeichen, andere Wörter als die Übung davor. Rest siehe K4. |
| `vermuten-gase` | behoben | l | Fragt nach dem Span in Gas A, nennt kein Kalkwasser mehr; Bild zeigt erst Schritt 1. |
| `gase-gleich` | behoben | – | Gestrichen. |
| `eindampfen-schritte` | behoben | m | Ersetzt durch `loeslich-vergleich` (sechs Gläser, drei mit Rest, zwei mit 200 mL). |
| `erster-schritt-salz` | behoben | l | Beide Ablenker sind glaubhaft, die Rückmeldung nennt die Folge. |
| `geruch-pruefen` | behoben | l | „Riechst nichts“: Der Ablenker „jetzt direkt schnuppern“ zieht. Rest siehe K5. |
| `bekannt-ungefaehrlich` | behoben | l | Fragt nach dem Grund. Rest siehe K2. |
| `vermuten-wasser` | **noch offen** | t | Das Bild verrät nichts mehr (Versuch in drei Schritten, hinter der Frage). Die Antwort steht aber weiter davor: siehe M1. |

## Die drei Zusatzfragen

**Jedes Kapitel endet schwer:** ja. Kapitel 1: `zwei-befunde`, `drei-glaeser`. Kapitel 2: `wasser-zugspitze`,
`wasser-schnellkochtopf` (unverändert). Kapitel 3: `verbindung-finden`, `rotes-pulver`. Kapitel 4: `stadtplan`,
`neues-modell`.

**Lösung nicht im Kasten darüber:** Bei den neuen und umgebauten Übungen steht sie nirgends wörtlich darüber, außer in
M1. Nachschlagen in der Tabelle derselben Seite verlangen `modell-frage`, `wasser-fliesst`, `probe-waehlen`: leicht,
nicht trivial.

**Vermutung vor dem Versuch verrät nichts:** Alle 19 Vermutungen stehen vor ihrem Versuch, und jeder Versuch zeigt
zuerst nur Schritt 1. Zwei Vermutungen beantwortet der Text davor: M1 und M2. Die Rückmeldungen nennen nur die Idee und
den Schritt, der prüft, nicht das Ergebnis. Die Tabelle „Ergebnisse“ steht auf jeder Seite offen unter dem Versuch, also
nach der Vermutung; wer weiterscrollt, bevor er tippt, sieht sie. Das war schon vor `dd1c413` so.

## Noch offen: muss vor dem Merge

- **M1 `vermuten-wasser`** (`src/ordnen/elemente-verbindungen.yaml`, Abschnitt `beispiel`; Rest von Fund 4). Vor der Frage
  steht dreimal die Antwort: der Kasten „Verbindung … lässt sich in andere Stoffe zerlegen. Beispiele: Wasser“, der
  Kasten „Element … Beispiele: Sauerstoff, Wasserstoff“ und die Überschrift „Wasser zerlegen“. Dazu ist „Zwei
  verschiedene Gase“ die einzige Option, die nicht mit „Nur ein Gas:“ beginnt. Vorschlag: Überschrift „Strom durch
  Wasser“ (en „Current through water“); „Wasser“ aus den Beispielen des Kastens nehmen, es steht nach dem Versuch im
  Text; Optionen in gleicher Form, etwa „Wasserdampf, weil der Strom das Wasser heizt“, „Zwei Gase, die vorher nicht da
  waren“, „Luft, die im Wasser gelöst war“.
- **M2 `vermuten-eindampfen`** (`src/stoffe/loeslichkeit.yaml`, Zeile 20 f.; nicht unter den sieben Funden, aber dieselbe
  Regel). Direkt über der Vermutung steht: „Gelöst heißt: Der Stoff ist noch da, aber so fein verteilt, dass die
  Flüssigkeit klar bleibt. Stimmt das?“ Damit ist „Ein weißer Stoff bleibt zurück“ vorgesagt, und „Ist das Salz weg?“
  ist keine offene Frage mehr. Vorschlag: vor der Vermutung nur „Du rührst Kochsalz in Wasser, bis nichts mehr zu sehen
  ist. Ist es noch da?“; die Erklärung von „gelöst“ hinter den Versuch, an den Anfang von „Wie viel löst sich?“.

## Noch offen: kann später

- **K1 Einzige abweichende Option.** `vermuten-pulver` (`stoffe-erkennen`): zweimal „Ja“, einmal „Nein“, richtig ist
  „Nein“. `vermuten-sieden` (`reinstoffe-gemische`): zwei Optionen beginnen mit „Beide“, die richtige nicht.
- **K2 `bekannt-ungefaehrlich`:** dreimal „Zurück ins Glas“, einmal „Nicht zurück“, und die Regel steht in der Tabelle.
  Den Grund prüft die Aufgabe erst, wenn es zwei „Nicht zurück“ gibt (etwa „… denn Kochsalz ist giftig“).
- **K3 `neues-modell`:** Die Murmeln sind kein neues Modell. Bild C und `modellart-zuordnen` auf derselben Seite nennen sie
  schon „Darstellung eines Denkmodells“. Es bleibt die Wahl zwischen zwei Grenzen: mittel statt schwer. Vorschlag:
  ein anderes Ding (Tischtennisbälle im Gebläse, Erbsen auf dem Lautsprecher).
- **K4 `wasser-fliesst`:** Frage „Warum fließt Wasser?“, Optionen „Sie liegen eng …“. „Sie“ hat kein Bezugswort (en
  „They are close …“). Vorschlag: „Was tun die Wasser-Teilchen, sodass Wasser fließt?“
- **K5 `geruch-pruefen`:** „Auch Geruchloses schadet“ ist als Regel zu stark. Besser: „… kann schaden“ (en „can harm“).
- **K6 `verbindung-finden`:** Eine der neun Varianten wiederholt die Definition („Kein chemisches Verfahren zerlegt es in
  andere Stoffe“). Die Meldung zu „Siedet bei gleicher Temperatur; mehr weiß man noch nicht“ passt nur zur Frage nach
  der Verbindung; bei der Frage nach dem Gemisch fehlt: Gleichbleibende Siedetemperatur spricht gegen ein Gemisch. Der
  Lösungsschritt nennt nur „Passend ist: …“ und erklärt den Fall Element nicht.
- **K7 Bild `teilchen-modelle.svg`, Teil C:** Der Bildnachweis „© CC0-1.0“ liegt bei 360 px über zwei Murmeln.
- **K8 `drei-glaeser`:** Ein glimmender Span kann Wasserstoff an der Öffnung zünden. Die Aufgabe ist ein Gedankenversuch
  ohne Anleitung; ein halber Satz („Deine Lehrkraft hält den Span hinein“) schadet nicht.
- Unverändert aus der ersten Prüfung, in `PLAN.md` begründet: „giftig“ fehlt, Härte und Geruch ohne Versuch,
  `zustand-bestimmen` fragt nur „flüssig“, Bildnachweis „gemeinfrei“ auf Englisch, zwei breite Tabellen.

## Fachliches der neuen Angaben, an offenen Quellen nachgelesen

| Angabe in der App | Befund | Quelle |
|---|---|---|
| Silberchlorid wird im Licht zu Silber und Chlor | stimmt | de.wikipedia.org/wiki/Silberchlorid: „Silberhalogenide werden vom Licht in das entsprechende elementare Halogen und metallisches Silber zersetzt.“ |
| Silberoxid, dunkel und pulvrig, wird beim Erhitzen zu Silber und Gas | stimmt | de.wikipedia.org/wiki/Silber(I)-oxid: fast schwarzes bis braunes Pulver; zerfällt beim Erhitzen in Silber und Sauerstoff. |
| Reiner Kalk wird beim Glühen zu einem neuen Pulver und einem Gas | stimmt | de.wikipedia.org/wiki/Calciumcarbonat: „Kalk“ als Name; „zerfällt ab ungefähr 600 °C in Calciumoxid und Kohlenstoffdioxid“. |
| Rotes Pulver → silbrige Tropfen und ein Gas, in dem der Glimmspan aufflammt | stimmt | de.wikipedia.org/wiki/Quecksilber(II)-oxid: orange-roter Feststoff, ab 500 °C Zerfall in Sauerstoff und Quecksilber. Der Stoff ist nicht benannt, keine Mengen, keine Anleitung: mit `regeln.md` §5 vereinbar. |
| Reihenfolge Kilimandscharo < Flugzeug (2400 m) < Bergdorf (1500 m) < Totes Meer | stimmt | de.wikipedia.org/wiki/Siedepunkt: „pro 300 m um etwa ein Grad abgesenkt“. Kilimandscharo 5895 m, Totes Meer 440 m unter dem Meeresspiegel (App: 400 m), Kabinenhöhe höchstens 2438 m (de.wikipedia.org/wiki/Druckkabine). 2400 m ist die Obergrenze; neuere Flugzeuge liegen bei 1500 bis 1800 m, die Aufgabe nennt ihre Zahl aber selbst. |
| Magnesium als leichtes Teil, fest bei 600 °C | vertretbar | de.wikipedia.org/wiki/Magnesium: schmilzt bei 650 °C, 1,738 g/cm³; „kompaktes Magnesium ist bei Temperaturen unterhalb des Schmelzpunktes ungefährlich“. |
| Wasserzerlegung: in Rohr A doppelt so viel Gas wie in B, A Wasserstoff, B Sauerstoff | stimmt | Grundwissen, keine Quelle geöffnet. Bild bei 360 px angesehen: A halb leer, B ein Viertel. |

Nicht an einer Quelle geprüft: Knallgas als „Gemisch aus Wasserstoff und Luft oder Sauerstoff“, Zucker 200 g und Gips
0,2 g je 100 mL (standen schon vor `dd1c413`).

## Englisch

Alle geprüften Seiten sind vollständig übersetzt, alle neuen Übungen werten englisch richtig, die Rückmeldungen
entsprechen den deutschen. Klein: „just added takes you back.“ beginnt klein, weil der Knopfname am Satzanfang steht;
„chalk“ für „Kalk“ ist in Ordnung.

## Nicht geprüft

- Seiten ohne „muss“-Fund nur an den Vermutungen und den neuen Übungen (`erstarren-ablesen`, `salzwasser-reinstoff`
  angesehen, nicht gelöst); die Funde 8 bis 20 („kann später“) der ersten Prüfung nicht nachgeprüft.
- Erzeugte Aufgaben in Stichproben (`verbindung-finden` 8, `verfahren-waehlen` 4, `steckbrief-fall` 3 Ziehungen);
  `verbindung-finden` zusätzlich alle 9 Fälle in der Datendatei gelesen.
- Selbsteinschätzung: nur die Startseiten geöffnet (alle 200, 360 px breit), nicht durchgespielt.
- Breite 1280 px, Tastatur, Vorlesen, Tutor-Seiten, Glossar, `lernapps check`, End-to-End-Tests, Ziehen mit der Maus.

## Zweite Nachprüfung: Commit `0a41878`

Stand `work` bei `0a41878`, 2026-12-23, derselbe Prüfer. Nur die geänderten Stellen, im Browser bei 360 px, deutsch und
englisch: jede geänderte Vermutung und Übung einmal richtig und mindestens einmal falsch gelöst, die Texte davor gelesen,
das Bild angesehen. `npx vp test run`: alle Tests bestehen. Geändert habe ich nur diese Datei.

| Stelle | Stand | Beleg |
|---|---|---|
| M1 `vermuten-wasser` | **behoben** | Überschrift „Strom durch Wasser“; die Kästen nennen weder Wasser noch Sauerstoff oder Wasserstoff; drei Optionen gleicher Form („…, weil der Strom …“, 44 bis 50 Zeichen). Dass Wasser eine Verbindung ist, steht erst nach dem Versuch. Die Seitenbeschreibung sagt „Strom durch Wasser leiten“. |
| M2 `vermuten-eindampfen` | **behoben** | Davor steht nur „Ist es noch da?“; „gelöst“ wird nach dem Versuch erklärt. Vier Optionen, neu „Eine Flüssigkeit, denn das Salz ist flüssig geworden“. Seitenbeschreibung und Zielsatz verraten nichts mehr. |
| K1 `vermuten-pulver`, `vermuten-sieden` | behoben | Je zwei „Ja“ und „Nein“; alle drei Optionen beginnen mit „Beide“. |
| K2 `bekannt-ungefaehrlich` | behoben | Zwei „Nicht zurück“ mit verschiedenem Grund. |
| K3 `neues-modell` | behoben | Tischtennisbälle im Gebläse, kommen auf der Seite sonst nicht vor. |
| K4 `wasser-fliesst` | behoben | „Was tun die Wasser-Teilchen, sodass Wasser fließt?“ |
| K5 `geruch-pruefen` | behoben | „kann schaden“; englisch stand schon „can harm“. |
| K6 `verbindung-finden` | behoben | „Jedes Verfahren liefert nur wieder diesen Stoff“ statt der Definition; Meldung zur Siedetemperatur und Lösungsschritt für das Element ergänzt. |
| K7 Bild `teilchen-modelle.svg` | behoben | Der Bildnachweis liegt unter den Murmeln, nicht mehr darauf. |
| K8 `drei-glaeser` | behoben | „Deine Lehrkraft hat nur Glimmspan und Kalkwasser.“ |

Die weiteren Änderungen desselben Commits verraten ebenfalls nichts mehr: `vermuten-zucker` (Frage davor „Was wird aus
ihm in großer Hitze?“, drei Optionen gleicher Form), `vermuten-dichte` (vierte Option, Gegenstück zur richtigen),
`vermuten-farbe`, `vermuten-erhitzen` (beide Seiten), `vermuten-schmelzen` und `vermuten-berg` (Text davor ohne Hinweis),
Beschreibungen von `schmelzen-sieden`, `reinstoffe-gemische`, `stoffeigenschaften`, `teilchenmodell`.

**Muss vor dem Merge: nichts mehr offen.** Unverändert und in `PLAN.md` genannt: Die Ergebnistabellen stehen offen unter
jedem Versuch. Nicht geprüft: wie oben; dazu die Startseite mit den neuen Beschreibungen nur im Diff gelesen.
