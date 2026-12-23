// Ohne die Seite: Alltagswörter. "Verdampfen" für alles, was verschwindet, sonst "Schmelzen".
export const naiv = (optionen: string[]): number => {
  const i = ["Verdampfen", "Schmelzen", "Erstarren"].map((w) => optionen.indexOf(w)).find((x) => x >= 0);
  return i ?? 0;
};
