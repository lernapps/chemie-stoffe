// Ohne die Seite: "Wasser leitet" (die Fehlvorstellung der Seite) wählt die erste Probe mit Wasser, sonst die erste.
export const naiv = (optionen: string[]): number =>
  Math.max(
    0,
    optionen.findIndex((o) => o.includes("asser")),
  );
