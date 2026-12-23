// Ohne die Seite: Der Zustand aus dem Alltag gilt bei jeder Temperatur (Metalle fest, Wasser flüssig, Sauerstoff Gas).
const ALLTAG: Record<string, string[]> = {
  fest: ["Kochsalz", "Eisen", "Kupfer", "Aluminium"],
  flüssig: ["Wasser", "Ethanol", "Queck\u00adsilber", "Aceton", "Essigsäure"],
  gasförmig: ["Sauerstoff", "Stickstoff", "Propan", "Butan"],
};

export const naiv = (optionen: string[], frage: string): number => {
  const i = (ALLTAG[frage] ?? []).map((stoff) => optionen.indexOf(stoff)).find((x) => x >= 0);
  return i ?? 0;
};
