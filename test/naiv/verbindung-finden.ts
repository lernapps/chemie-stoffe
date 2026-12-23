// Ohne die Seite: „zwei“ Gase oder „Gas“ klingt nach Chemie, sonst die längste Beobachtung.
export const naiv = (optionen: string[]): number => {
  const i = optionen.findIndex((o) => o.includes("Gas"));
  return i >= 0 ? i : optionen.indexOf([...optionen].sort((a, b) => b.length - a.length)[0]!);
};
