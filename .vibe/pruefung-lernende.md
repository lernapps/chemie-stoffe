# Prüfung als Kind der Zielstufe (ganze App, 4 Kapitel, de + en)

Stand `work` cb910ae. Eigener Dev-Server, Playwright bei 360 und 1280 px: alle Seiten geladen, Versuche durchgeklickt,
Übungen stichprobenartig falsch gelöst, Texte und Generator-Daten gelesen. Kein seitliches Scrollen der Seiten,
Zuordnungen und Ordnungsaufgaben werden gemischt.

## muss

1. **Eis liegt außerhalb des Becherglases.** `VersuchAnzeige` mit `eis: viel` ohne (oder mit wenig) `fluessig`: die Würfel
   ragen durch den Glasboden unter das Dreibein. `zustaende/aggregatzustaende.yaml` Schritt 1,
   `zustaende/schmelzen-sieden.yaml` Schritt 1 und 2. Vorschlag: in `src/components/VersuchAnzeige.vue` die Eisstücke vom
   Glasboden nach oben setzen.
2. **Eis bei −10 °C sieht nach Eis in Wasser aus.** `teilchen/aggregatzustaende-teilchen.yaml` Schritt 1
   (`fluessig: 0.75, farbe: farblos`): blassblaue Füllung. Vorschlag: ohne `fluessig` (nach Fund 1).
3. **Filter fehlt im Bild.** `ordnen/trennverfahren.yaml` Schritt 3: Satz „läuft durch einen Filter … Schmutz bleibt im
   Filter“, das Bild zeigt nur ein Glas mit klarem Wasser. Vorschlag: Filter mit grauem Rest zeichnen (Komponente oder
   eigenes SVG).
4. **Laborszene bei 360 px kaum lesbar.** `src/images/stoffe-laborszene.svg` (Übung `szene-fehler`), Bild 263 px breit:
   B zeigt das Brot als gelbes Dreieck (wirkt wie ein Warnschild), bei C erkennt man nicht, dass die Nase über dem Glas
   ist. Vorschlag: 2 statt 3 Spalten, Brot als Brotscheibe, C im Profil über die Öffnung gebeugt.
5. **„Jeder Stoff hat eine Sorte Teilchen“** (`teilchen/teilchenmodell.yaml`, `regel`; en „Every substance has one kind of
   particle“). Salzwasser, Milch und Luft heißen vorher auch Stoff bzw. Gemisch und haben mehrere Sorten. Vorschlag:
   „Jeder Reinstoff …; ein Gemisch hat mehrere Sorten.“
6. **„Der Steckbrief wächst“ wächst nicht.** `stoffe/gasnachweise.yaml`, `beispiel`: „Welche Eigenschaft steht bei ihnen?“,
   dann nur Kochsalz und Zucker. Ein Kind sucht den Steckbrief der Gase. Vorschlag: Tabelle mit den drei Gasen (Aussehen,
   Nachweis) statt oder nach dem Rückblick.
7. **„Drucktopf“** (`zustaende/zustand-vorhersagen.yaml`, `orte-ordnen`): die Seite kennt nur „Schnellkochtopf“.
   Vorschlag: „Schnelltopf“ vermeiden und „Schnellkochtopf“ schreiben (passt bei 360 px prüfen).
8. **Richtige Antwort nie an erster Stelle.** 26 Übungen (ohne Vermutungen) mit 4 Optionen: Position 1/2/3/4 =
   0/11/11/4. „Nie die erste, eher 2 oder 3“ trägt. Vorschlag: etwa sechs richtige Optionen nach vorn, einige nach hinten.
9. **„Tau am Dach“** (`zustaende/aggregatzustaende.yaml`, `kreislauf-ordnen`) sagt kein Ereignis; en heißt es richtig
   „Dew appears“. Vorschlag: „Tau entsteht“.

## kann

- `teilchen`-Bild „flüssig“ (`TeilchenAnzeige`, `anordnung: fluessig`) liegt in zwei fast geraden Reihen; „ungeordnet“
  sieht man gegen „fest“ kaum. Stärker versetzen.
- Ohne die Seite lösbar (Alltagswissen): `bekannt-ungefaehrlich`, `gase-gleich` (beide am Ende ihrer Seite, also auch
  nicht schwerer als der Anfang), `eine-genuegt`, `geruch-pruefen`, `zustand-beschreibung` (steht wörtlich als Tabelle
  darüber), `orte-ordnen` (Tabelle), `verwendung-eigenschaft` (Text darüber), `salzwasser-reinstoff` (50 % Raten).
  Vorschlag: an neuen Fällen fragen; `gase-gleich` an den Anfang.
- `zuordnen` ohne `hint`: falsche Antwort bekommt nur „Lies dazu noch einmal auf dieser Seite nach“
  (`verwendung-eigenschaft`, `verfahren-eigenschaft`, `proben-ordnen`, `zustand-beschreibung`, `leiter-zuordnen`,
  `modellart-zuordnen`, `modell-frage`). Einen Weg als `hint` ergänzen.
- Richtige Option ist in 16 von 35 Auswahlfragen die längste (Zufall etwa 10), z. B. `klar-rein`,
  `erster-schritt-salz`, `wasser-schnellkochtopf`.
- Generator-Optionen: `ordnen-fall.yaml` richtig in 7 von 14 Fällen an Stelle 2; `ordnen-verfahren.yaml` 5 von 12 an
  Stelle 1.
- `multiple-choice`: richtig oft an 2 und 4 (`eigenschaft-oder-nicht`, `dichte-sinkt`, `grenze-nennen`).
- `ordnen/elemente-verbindungen.yaml` `vermuten-wasser`: das Bild direkt darunter verrät die Antwort schon beim Lesen der
  Frage; „Der Versuch zeigt …“ meint ein Standbild.
- `ordnen-siedeverlauf-*.svg`: an der senkrechten Achse steht nur „°C“; „Temperatur in °C“ rechts neben der Marke „Stoff“.
- `trennverfahren` `steinsalz-reihenfolge`: „Wasser weg heizen“ → „Wasser verdampfen“.
- `loeslichkeit` `eindampfen-schritte`: „Heizen bis leer“ → „Trocken heizen“.
- `schmelzen-sieden`, `regel`: „Beim Sieden fertig heißt: Alles ist Dampf.“ → „Beim Sieden ist der Übergang fertig, wenn
  alles Dampf ist.“ Im Ordnen bricht „Quecksilber“ bei 360 px als „Quecksilb/er“ um.
- `ordnen/reinstoffe-gemische` Schritt 7: „Beide Proben werden ganz eingedampft“, das Bild zeigt nur B.
- „Lupe“ (`aggregatzustaende-teilchen`, `modelle`) wird nie eingeführt; am Bild steht nur „Teilchen“.
- „Gelöst“ und „Steckbrief“ werden zweimal fast wortgleich erklärt.
- Englisch: „steam“ (`teilchen`) und „water vapour“ (`zustaende`) für dasselbe; „Gentle shaking“ → „Gentle vibrating“
  (`erwaermen-ordnen`); `teilchenmodell`, Kasten: en nennt zusätzlich „shine“. Sonst keine sinnentstellenden Fehler
  gefunden.
