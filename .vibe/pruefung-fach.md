# Fachprüfung der ganzen App (Chemie, Sicherheit, Bildrechte), 2026-12-23

Geprüft: alle 15 Seiten und `src/data/` (de, en) als Textauszug, alle deutschen SVG-Bilder gerendert, die Daten der
Generatoren zu Zuständen und Metallkartei per Skript (keine Fehler). Nicht geprüft: App im Browser, EN-Bilder einzeln,
Komponentenbilder neu. Keine App-Datei geändert.

Baustein-Abdeckung (#418): alle 15 haben eine Seite mit Übungen. Heimversuche: keine Anleitung dafür. Knallgas: ohne
Mengen und Anleitung. Bilder: selbst gezeichnet (CC0) oder gemeinfreie GHS-/ISO-Zeichen.

## muss

1. **Wasserzerlegung: Bild zeigt nicht 2 : 1.** `src/images/ordnen-wasserzerlegung-{de,en}.svg`: Gasraum A 70 px hoch,
   B 40 px (1,75 : 1); Alt-Text und Bildunterschrift (`ordnen/elemente-verbindungen.yaml` ~Z. 263-269) sagen „doppelt
   so viel“. Quelle: 2 H₂O → 2 H₂ + O₂. Vorschlag: weißes Rechteck B auf `height="35"` (Wasser ab y = 86), in beiden Sprachen.
2. **„Jeder Stoff hat eine Sorte Teilchen“** ist falsch für Gemische und widerspricht der Ordnungsleiter (Stoff →
   Reinstoff oder Gemisch). `teilchen/teilchenmodell.yaml` Z. 170/175. Vorschlag: „Jeder **Reinstoff** …“ / “Every
   **pure substance** …”.
3. **Kalkwasser: „in der etwas Kalk gelöst ist“.** `stoffe/gasnachweise.yaml` Z. 116/118. Kalk (Calciumcarbonat) ist
   fast unlöslich und gerade der weiße Stoff, der die Trübung bildet; Kalkwasser ist eine Calciumhydroxid-Lösung (SDB
   winlab, siehe Werkzeugplan). Vorschlag: „in der etwas gelöschter Kalk (Calciumhydroxid) gelöst ist“ / “slaked lime”.
4. **Trockeneis ohne Warnung.** `zustaende/aggregatzustaende.yaml` ~Z. 253 („liegt offen auf einem Teller“). RiSU 2023
   II-1.7.1: Gefahren beachten, nur mit Lederhandschuhen oder Zange anfassen; III (Erste Hilfe): Erfrierungen.
   Vorschlag: „Fass Trockeneis nie mit bloßen Händen an: Es verursacht Erfrierungen.“ (de, en).
5. **Brennerversuch ohne Gefahr-Kasten:** `ordnen/reinstoffe-gemische.yaml` (Salzwasser sieden und ganz eindampfen).
   Muster aus PLAN.md und RiSU II-1.6.1/1.6.4 (Spritzgefahr, Verbrühung). Vorschlag: Kasten wie in `zustaende/`.
6. **Gefahr-Kasten Trennverfahren** (`ordnen/trennverfahren.yaml` ~Z. 255) sagt nicht „nur im Unterricht mit deiner
   Lehrkraft, nicht zu Hause nachbauen“. Vorschlag: ergänzen (de, en), wie auf den anderen Seiten.
7. **„Kreidepulver schwimmt in Wasser“.** `data/ordnen-verfahren.yaml` Z. 95/96. Kreide (Dichte etwa 2,7 g/cm³) ist
   dichter als Wasser; die App lehrt selbst „größere Dichte sinkt“. Vorschlag: „Kreidepulver trübt das Wasser.“ / “Chalk
   powder makes the water cloudy.”

## kann

1. Sprache: „Du hast kein Filter“ → „keinen Filter“ (`data/ordnen-verfahren.yaml` Z. 215; sonst „einen Filter“).
2. Siedeverzug: RiSU II-1.6.1 verlangt beim Erhitzen Siedesteine, im Reagenzglas ständiges Schütteln. Die Regeltabelle
   und `regeln-waehlen` (`stoffe/sicherheit.yaml`) nennen nur die Öffnungsrichtung. Ergänzen (eine Zeile).
3. Eindampfen „bis leer“ (`stoffe/loeslichkeit.yaml` Z. 374, Versuch): Praxis ist, kurz vor der Trockne den Brenner
   auszustellen (Spritzen; Grundwissen, RiSU II-1.6.1 nennt nur die Spritzgefahr).
4. `wasser-zugspitze` (`zustaende/zustand-vorhersagen.yaml` Z. 346): „soll auf 95 °C gebracht werden“ setzt voraus, dass
   das in flüssigem Zustand ginge. Vorschlag: „Jemand will das Wasser auf 95 °C erhitzen. …“.
5. Schreibweisen (regeln.md §2): „Kochsalz (Natriumchlorid)“ steht nur auf zwei Seiten; auf mehreren Seiten wechselt
   „Kochsalz“/„Salz“ (v. a. `stoffe/loeslichkeit.yaml`, `teilchen/teilchenmodell.yaml`). „Lösemittel“
   (`loeslichkeit.yaml` Z. 311) ist nicht erklärt; „Wasser“ genügt. Linktitel „Schmelzpunkt/Siedepunkt (Wikipedia)“
   sind Artikelnamen (vertretbar).
6. „reizend“ (GHS07) kann auch „gesundheitsschädlich“ heißen (`stoffe/sicherheit.yaml` ~Z. 280): „oft“ ergänzen.
7. Bildnachweis: `source` nennt nur die Commons-Kategorie (`stoffe/sicherheit.yaml` Z. 228, 423). Die Einzeldateien
   (GHS-pictogram-flamme, -rondflam, -acid, -exclam) stehen nur in `komponenten/versuch-anzeige/README.md`.
8. `ordnen-siedeverlauf-*.svg`: y-Achse nicht maßstäblich (20→100 und 100→104) ohne Bruchzeichen.

## „Ungeprüft“ aus PLAN.md, nachgeprüft

- Spiritus: SDB vergällter Brennspiritus/Ethanol H225, H319 (https://www.ufz.de/export/data/9/246867_Sicherheitsdatenblatt_Ethanol.pdf,
  nur Suchauszug). Deckt die Aussage der Seite.
- Eindampfen (Spritzen), Brenner/Verbrühung: belegt, RiSU 2023 II-1.6.1, II-1.6.4. Trockeneis: II-1.7.1 (siehe muss 4).
- Kohlenstoffdioxid als Gas: die Seiten behaupten keine eigene Gefahr; kein SDB geöffnet.
- Zugspitze etwa 90 °C: 2962 m (Wikipedia), etwa 700 hPa, Dampfdruck von Wasser dort etwa 90 °C (gerechnet). Stimmt.
- 102/104 °C Salzwasser: plausibel (ebullioskopisch gerechnet, unter dem Sättigungswert von etwa 109 °C). Beispielwerte.
- Chlor bei Gleichspannung in Salzwasser: Lehrbuchwissen (Chloralkali-Elektrolyse, Chlor an der Anode). Stimmt.
- Zucker → Kohlenstoff und Wasser: als Schulvereinfachung in Ordnung; keine neue Quelle.
- Offen: ob die Lampe bei Gipswasser sichtbar schwach leuchtet (keine Quelle gefunden; eine Lehrkraft sollte es
  ausprobieren), ebenso die Löffel-Proben in `lampe-leuchtet` und die übrigen Versuchsbeobachtungen.
