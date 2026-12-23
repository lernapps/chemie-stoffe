// Ohne die Seite: "Salz leitet", sonst "was sich löst, leitet" (die Fehlvorstellung): Dann wählt es den reinen Zucker.
export const naiv = (optionen: string[]): number => {
  const salz = optionen.findIndex((o) => o.includes("salz"));
  return salz >= 0 ? salz : optionen.findIndex((o) => ["Zucker", "Puderzucker", "Kandiszucker"].includes(o));
};
