# Abnahme der letzten Korrekturen (Lernbarkeit)

Prüfer: neuer Agent, Modell Fable 5.2. Stand: Branch `work`, Commit 6d6cbdc. Geprüft im Browser (Chromium, 360 px,
Deutsch und Englisch, eigener Port 5391, ohne Trace), dazu die Quelltexte und alle 23 Fälle der Datei
`src/data/zustaende-temperaturen.yaml` nachgerechnet. Keine App-Datei geändert.

| Punkt | Urteil |
|---|---|
| 6 `vermuten-eindampfen` (`stoffe/loeslichkeit`) | **behoben** |
| 7 `zustand-bestimmen` (`zustaende/zustand-vorhersagen`) | **behoben** |
| Gefahrzeichen GHS03 an Gas A (`stoffe/gasnachweise`, `vermuten-gase`) | **muss vor dem Merge** |
| Gefahrzeichen GHS02 und GHS03 an der Elektrolyse (`ordnen/elemente-verbindungen`, `vermuten-wasser`) | **muss vor dem Merge** (schwächer) |

## 6 `vermuten-eindampfen`: behoben

- Neue Frage: „Was passiert, wenn du immer mehr Salz in 100 mL Wasser rührst?“ Davor steht nur: „Du rührst Kochsalz in
  Wasser. Dann rührst du immer mehr dazu.“ Kein Satz davor nennt den Rest am Boden.
- Frühere Seiten (`sicherheit`, `stoffeigenschaften`, `leitfaehigkeit`) beantworten sie nicht. `leitfaehigkeit` zeigt
  nur Gips („Das meiste bleibt am Boden“), nichts über eine Grenze bei Kochsalz.
- Optionen gleich gebaut: vier ganze Sätze mit je einer Beobachtung, 5 bis 7 Wörter, keine mit Begründung, richtige an
  zweiter Stelle. Jede falsche nennt die Idee dahinter und „Schritt 3 prüft das“; Schritt 3 zeigt den Rest. Stimmt in
  beiden Sprachen.
- Hinweis, kein Hindernis: Überschrift „Wie viel Salz passt ins Wasser?“ und der Zielsatz setzen eine Grenze voraus.
  Das schließt nur die erste Option aus, drei bleiben offen.

## 7 `zustand-bestimmen`: behoben

- Fragt jetzt alle drei Zustände: 8 Fälle fest, 8 flüssig, 7 gasförmig. Im Browser 9 Aufgaben auf Deutsch und 14 auf
  Englisch gelöst, jede erst falsch (Stoffe aller drei Zustände), eine zweimal falsch, dann richtig.
- Alle 23 Fälle nachgerechnet: genau ein Stoff passt, jede Meldung passt zum gewählten Stoff.
- Rückmeldung bei falscher Wahl: „Bei diesem Stoff liegt die Temperatur über der Siedetemperatur: Er ist gasförmig.
  Gefragt ist ein anderer Zustand.“ Das nennt den Fehler am gewählten Stoff und den Weg (Vergleich mit beiden Werten),
  nicht den richtigen Stoff. Der steht erst nach „Lösung“ oder nach der richtigen Antwort.
- Nicht trivial: Der Zustand aus dem Alltag trifft nur in 3 von 23 Fällen (Wasser ist fest bei −20 °C, Kupfer flüssig
  bei 1200 °C, Ethanol gasförmig bei 90 °C). Man muss bis zu acht Werte vergleichen, oft Minuszahlen. `npx vp test run`
  ist grün (39 Tests). Richtige Stelle: 4, 9, 4, 6 von 23.
- Kein Überlauf bei 360 px.
- Kleinigkeiten, kein Hindernis:
  - Englisch: „Which substance is gas at this temperature?“ Besser „a gas“, wie in den Meldungen.
  - Englisch: Die Temperatur der Aufgabe steht als „-120 °C“ (Bindestrich) und „1,500 °C“, die Werte in der Liste als
    „−138 °C“ und „1085 °C“. Deutsch ist einheitlich.
  - Englisch, Lösung: „That is Acetic acid.“ (Großbuchstabe mitten im Satz).
  - 360 px: Die vier Stoffe mit ihren Werten stehen als fetter Fließtext, Werte brechen mitten in der Klammer um
    („(801 | °C / 1461 °C)“). Eine kleine Tabelle wäre leichter zu lesen.

## Gefahrzeichen GHS03: verrät die Vermutung

Das Zeichen GHS03 mit dem Wort „brandfördernd“ steht an zwei Versuchen, beide direkt unter einer Vermutung:

1. **`stoffe/gasnachweise`, Glimmspanprobe mit Gas A: muss vor dem Merge.** Die Vermutung `vermuten-gase` fragt: „Was
   tut der glimmende Span, wenn er in Gas A kommt?“ Direkt darunter, schon in Schritt 1, steht am Versuch
   „brandfördernd“ („oxidising“). Die Seite `sicherheit` desselben Kapitels erklärt das Wort mit „lässt Feuer stärker
   brennen“. Damit ist „Er brennt im Gas mit Flamme auf“ abzulesen. Bei 360 px liegen Frage und Zeichen fast auf einem
   Bildschirm. Die Übungen der Seite verrät das Zeichen nicht: Keine fragt nach Gas A.
2. **`ordnen/elemente-verbindungen`, Elektrolyse: muss vor dem Merge, schwächer.** Dort ist Rohr A der Wasserstoff;
   die Zeichen „entzündbar“ und „brandfördernd“ stehen am ganzen Aufbau, keinem Rohr zugeordnet. Die Vermutung
   `vermuten-wasser` fragt „Was entsteht?“ mit Wasserdampf, zwei neuen Gasen und Luft. Zwei Gefahrzeichen, eines davon
   „entzündbar“, passen weder zu Wasserdampf noch zu Luft. Wer die Zeichen liest, schließt beide Ablenker aus. Keine
   Übung der Seite fragt, welches Gas an welchem Pol entsteht; dort verrät das Zeichen nichts.

### Vorschlag (das Zeichen bleibt, wo es ist)

- **Gasnachweise:** Die Vermutung wandert zur Kalkwasserprobe (Gas B). Ihr Zeichen „ätzend“ gehört zum Kalkwasser und
  sagt nichts über die Trübung. Frage: „Vermute zuerst: Was passiert mit dem klaren Kalkwasser, wenn Gas B
  hindurchströmt?“ mit drei gleich gebauten Optionen (bleibt klar / wird trüb / färbt sich), die richtige nicht an
  erster Stelle; der Versuch mit Gas B löst sie auf. Die ID `vermuten-gase` bleibt. Vor dem Versuch mit Gas A nutzt
  ein Satz das Zeichen offen: „Am Glas steht ‚brandfördernd‘: Gas A lässt Feuer stärker brennen. Schau, was das bei
  einem Span heißt, der nur noch glimmt.“ So wendet das Kind die Seite `sicherheit` an, statt eine verratene Antwort
  zu raten. Die Bildtexte „klar“ und „trüb“ dürfen dann erst im jeweiligen Schritt erscheinen (heute so).
- **Elektrolyse:** Die Frage ändern auf etwas, das die Zeichen nicht entscheiden und Schritt 3 zeigt: „Vermute zuerst:
  Der Strom ist an, in beiden Rohren sammelt sich Gas. Wo sammelt sich mehr?“ Optionen: gleich viel in A und B / in A
  doppelt so viel wie in B / in B doppelt so viel wie in A. Je falscher Option die Idee („Beide Pole tun dasselbe.“).
  Dass zwei neue Gase entstehen, sagt dann der Text nach dem Versuch wie bisher.
- Nach der Änderung beide Stellen noch einmal in beiden Sprachen ansehen (Regel `feedback-applied-everywhere`: Das
  gleiche Muster, Zeichen unter Vermutung, an allen Versuchen mit Gefahrzeichen prüfen).

## Nachprüfung der zwei Vermutungen (Commit 9541c6d)

Geprüft: ein eingefrorener Build von 9541c6d (Arbeitsbaum vor und nach dem Build sauber), Chromium, 360 px, Deutsch
und Englisch. Jede Option einmal gewählt, den Versuch Schritt für Schritt durchgegangen, alle Seiten nach
verratenden Wörtern durchsucht.

| Stelle | Urteil |
|---|---|
| `vermuten-gase` (`stoffe/gasnachweise`) | **behoben** |
| `vermuten-wasser` (`ordnen/elemente-verbindungen`) | **behoben** |

- **`vermuten-gase`** fragt jetzt nach dem Kalkwasser bei Gas B. Vor der Frage steht in beiden Sprachen kein Wort
  über Trübung; Schritt 1 des Versuchs zeigt nur „klar“ und das Zeichen „ätzend“, das zum Kalkwasser gehört. Schritt 2
  löst auf („wird trüb“). Keine frühere Seite nennt die Kalkwasserprobe. Das Zeichen „brandfördernd“ steht weiter an
  Gas A; der neue Satz davor nutzt es offen, dort wird nichts mehr vermutet.
- **`vermuten-wasser`** fragt jetzt, in welchem Rohr sich mehr Gas sammelt. Dass A am Minuspol steht, sagt der Text
  vor der Frage. Die Zeichen „entzündbar“ und „brandfördernd“ gehören zu keinem Rohr und sagen nichts über die Menge.
  Schritt 1 zeigt zwei volle Rohre, erst Schritt 3 löst auf. Keine andere Seite nennt das Verhältnis.
- Rückmeldungen der falschen Optionen nennen die Idee und den Schritt, nicht das Ergebnis. Kein Überlauf bei 360 px.
- Kleinigkeit, kein Hindernis: Bei `vermuten-wasser` enden die Optionen ohne Punkt, die Rückmeldung zeigt deshalb
  „In beiden Rohren gleich viel: Idee: …“ mit zwei Doppelpunkten.
