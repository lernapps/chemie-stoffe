// Ohne die Kartei: die bekanntesten Metalle raten.
export const naiv = (optionen: string[]): number =>
  Math.max(0, ["Eisen", "Aluminium", "Silber"].map((name) => optionen.indexOf(name)).find((i) => i >= 0) ?? 0);
