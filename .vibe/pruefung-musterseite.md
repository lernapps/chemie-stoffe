# Prüfung der Musterseite `stoffe/leitfaehigkeit` (frischer Prüfer, 2026-12-23)

Geprüft: Dev-Server, Playwright, de bei 360 und 1280 px, en bei 360 px; Versuch 1 durchgeklickt, alle fünf Übungen
mit falschen Antworten, fast alle auch richtig; leer/unvollständig nur Aufbaufrage und ein Kreuz bei den Dingen.
`npx vp test run`: 18/18 grün. Kein Querscrollen. Konsole: nur 404 für `favicon.ico`.
Nicht geprüft: Vorlesen, KI-Tutor, Tastatur, Versuch 2 Schritte 2–4 als Bild, Lernlandkarte, `lernapps check`,
Bildrechte (auf der Seite nur die gezeichnete Komponente samt Schutzbrillen-Zeichen).

## Hoch (vor dem Kopieren des Musters beheben)

1. **Richtige Antworten stehen fest vorn** (6 Ladungen, immer gleiche Reihenfolge). `geraet-waehlen`: immer Option 1
   (zugleich die längste, genaueste). `leiter-finden`: immer Kästchen 1–3 richtig, 4–6 falsch. Regel 4 verlangt
   wechselnde Stellen. Vorschlag: im YAML mischen (z. B. richtig an 3; bei `leiter-finden` an 2, 3, 6), Optionen
   ähnlich lang. Als Muster für alle Kapitel in PLAN.md festhalten.
2. **`leiter-finden` ist ohne die Seite lösbar.** Die Klammern „(Aluminium ist ein Metall)“, „(vor allem Eisen)“
   und das „nur“ in „aus nur Zucker“ verraten die Lösung; Metalle leiten ist Alltags-/Physikwissen. Vorschlag:
   Klammern streichen; neue Fälle mit Begründungsbedarf (Zuckerlöffel aus Stahl in Zuckerwasser; Salz in Öl nicht,
   weil ungeprüft – besser: „Messing“, „Glas“, „Regenwasser mit Dünger gelöst“, „Kandiszucker in Wasser“).
3. **`lampe-leuchtet` ist meist ohne die Seite lösbar.** Wer „trocken/Kunststoff → aus, Metall → an“ weiß, trifft
   Kupferdraht, Eisennagel, oft auch Salzwasser. Die Ablenker „Trockener …“ und „… aus Kunststoff“ sagen schon im
   Namen, was zählt. Der `naiv`-Test (wählt „Wasser“) prüft diese Strategie nicht. Vorschlag: richtige Antworten
   auf Lösungen beschränken oder Metalle auch als Ablenker entschärfen (z. B. „Welche Lösung leuchtet?“ mit
   Stoffnamen aus Steckbrief: Zucker, Salz, Zucker+Salz, destilliertes Wasser) und `naiv` danach schärfen.
4. **Bild verrät die Aufbaufrage.** Direkt unter `geraet-waehlen` zeigt Versuch 1 den richtigen Aufbau, schon vor
   „Prüfen“ (auch bei 1280 px im selben Reiter). Vorschlag: Frage auf den Fehler am Aufbau umbauen (z. B. „Lampe
   leuchtet in destilliertem Wasser: Was ist falsch?“) oder sie vor den Versuch in einen eigenen Abschnitt setzen.
5. **Gipswasser: Text sagt „schwach“, Bild zeigt volle Lampe** (Schritt 7 sieht aus wie Salzwasser, „Lampe an“).
   Ein Kind sieht „gleich stark“. Außerdem fachlich offen: grobe eigene Schätzung (gesättigt etwa 2 mS/cm,
   Stäbe mit Zellkonstante um 1/cm, also etwa 500 Ω, rund 12 mA bei 6 V) – eine übliche Glühlampe bliebe dabei
   wohl dunkel. Nicht gemessen, nicht belegt. Vorschlag: eine Lehrkraft/Quelle bestätigen lassen; sonst Schritt 7
   mit empfindlicher Anzeige beschreiben oder Gips auf dieser Seite streichen. Die Übung wertet Gipswasser als
   richtig und hängt daran.

## Mittel

6. **Ergebnisse muss man sich merken** („Merke dir …“, 7 + 4 Schritte, einzeln). Rückmeldungen schicken zurück
   („Sieh im ersten Versuch nach“): 7-mal klicken, am Desktop anderer Reiter. Der Steckbrief hat nur Salz und
   Zucker. Vorschlag: nach jedem Versuch eine Ergebnistabelle (Probe · Lampe) oder Protokoll zum Selbstausfüllen.
7. **Wörter erst nach Gebrauch erklärt:** „destilliertes Wasser“ (Schritt 3) und „gelöst“ erst im Abschnitt
   danach. Vorschlag: in „Das siehst du / Das bedienst du“ vorziehen.
8. **„Gelöst“ lädt zur Fehlvorstellung ein** („bis man es nicht mehr sieht“, „sodass du ihn nicht mehr siehst“).
   Regel 3 nennt „Salz verschwindet“. Vorschlag: „Der Stoff ist noch da, aber so fein verteilt, dass die
   Flüssigkeit klar bleibt.“ / “It is still there, spread so finely that the liquid stays clear.”
9. **Bild ohne Erklärung der Zeichen:** „6 V ~“ (das „~“ kennt das Kind nicht), Kreis mit Kreuz; Proben ohne
   Beschriftung – Salz, Zucker, Gips sehen identisch aus. „Stück Kupfer/Eisen“ ist als Pulverhaufen gezeichnet, die
   Stäbe stecken darin. Vorschlag: ein Satz „Kasten = Stromquelle, Kreis mit Kreuz = Lampe“, Probenname am Glas;
   feste Stücke als Block (Komponente, Koordinator).
10. **Steckbrief-Zeile „Dichte“** wird auf der Seite nicht erklärt und nicht gebraucht (PLAN: nur eingeführte
    Zeilen); ein Kind fragt „Was hat das damit zu tun?“. Vorschlag: streichen, bis Dichte eingeführt ist. Wert
    Zucker 1,57 g/cm³ steht so in de.wikipedia (bei 30 °C).
11. **`wasser-leitet-immer`:** falsche Antwort bekommt nur „Lies die Aussage noch einmal genau …“ (kein Weg), und
    Schritt 3 beantwortet sie direkt. Vorschlag: als single-choice mit Meldung je Option („Die Lampe leuchtet in
    einer klaren Flüssigkeit. Was schließt du?“). `pruefen-ordnen` meldet ebenfalls nur „Lies … nach“ und steht fast
    wörtlich im Kasten „So prüfst du sauber“ darüber.

## Niedrig

12. „Deshalb sind Stromkabel … außen aus Kunststoff“: das Warum fehlt („der nicht leitet und dich schützt“).
13. „Leiter … ist etwas, das …“ und „elektrisch leitfähig“ stehen nebeneinander ohne Verbindung. Vorschlag: „Einen
    Stoff, der Strom durchlässt, nennt man Leiter; er ist elektrisch leitfähig.“
14. Gefahr-Kasten: „nur mit Batterie/Schülernetzgerät und mit Lehrkraft, nicht zu Hause nachbauen“ ergänzen
    (Kurzschluss bei berührenden Stäben, bei Gleichstrom Gase an den Stäben).
15. en: “in one line” → “in one loop, one after another”; “Rinse rods and glass” → “rods and beaker”.
16. Info-Texte richtiger Kästchen klingen nach „Lösung“ wie Tipps („Überlege, zu welcher Gruppe …“). Vorschlag:
    Aussage statt Auftrag („Aluminium ist ein Metall, Metalle leiten.“).

## Gut

Fall mit zwei weißen Stoffen trägt die Seite; Vergleich fest/gelöst ist verständlich; Meldungen bei `geraet-waehlen`
und `lampe-leuchtet` nennen Fehler und Weg; leere Eingabe wird abgefangen; „nichts probiert“, Schutzbrille,
Steckdose/Leitungswasser fachlich in Ordnung.
