// Ohne die Seite: Was im Alltag flüssig ist, ist flüssig, egal bei welcher Temperatur.
export const naiv = (optionen: string[]): number => {
  const i = ["Wasser", "Ethanol", "Quecksilber", "Aceton"].map((w) => optionen.indexOf(w)).find((x) => x >= 0);
  return i ?? 0;
};
