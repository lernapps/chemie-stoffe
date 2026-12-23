// Ohne die Seite: die Fehlvorstellung "was sich löst, leitet". Dann wählt es den reinen Zucker.
export const naiv = (optionen: string[]): number =>
  optionen.findIndex((o) => ["Traubenzucker", "Puderzucker", "Kandiszucker", "Würfelzucker"].includes(o));
