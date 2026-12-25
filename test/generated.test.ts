/// <reference types="vite-plus/client" />
// Jede Übung `generated` mit Auswahl hat test/naiv/<id>.ts: `naiv(optionen, frage)` wählt ohne die Seite (Index, Texte
// de; `frage` ist das Datenfeld `frage` der Aufgabe, falls es eines hat).
// Über 67 Seeds liegt es in mindestens 70 % falsch, und keine Antwort stimmt öfter als in 30 %.
import { describe, expect, it } from "vite-plus/test";
import { loadSite } from "../node_modules/@lernapps/app-templates/runtime/explainer/load.ts";
import { generate } from "../node_modules/@lernapps/app-templates/runtime/explainer/generated/values.ts";

const naive = import.meta.glob<(optionen: string[], frage: string) => number>("./naiv/*.ts", {
  eager: true,
  import: "naiv",
});
const site = loadSite(new URL("..", import.meta.url).pathname, 0);

interface Block {
  type: string;
  answer?: { compare: unknown };
  blocks?: Block[];
}
type Spec = Parameters<typeof generate>[0];

/** Every `generated` block with a choice, however deeply nested in sections and boxes. */
function choices(blocks: readonly Block[]): Spec[] {
  return blocks.flatMap((block) => {
    const compare = block.answer?.compare;
    const found = block.type === "generated" && typeof compare === "object" && compare !== null && "choice" in compare;
    return [...(found ? [block as unknown as Spec] : []), ...choices(block.blocks ?? [])];
  });
}

/** The German text of a value of a task. */
const text = (value: unknown): string => (value as { toString(): string }).toString();

const all = site.chapters.flatMap((chapter) =>
  chapter.pages.flatMap((page) => choices(page.blocks as unknown as Block[])),
);

describe.each(all)("generated $id", (spec) => {
  const tasks = Array.from({ length: 67 }, (_, seed) => generate(spec, seed + 1, site.data));
  const options = (task: (typeof tasks)[number]) => (task.options ?? []).map(text);
  const frage = (task: (typeof tasks)[number]) =>
    Object.values(task.values as Record<string, { frage?: unknown }>)
      .map((v) => (v?.frage === undefined ? "" : text(v.frage)))
      .join("");

  it("is mostly wrong for a solver that has not read the page", () => {
    const naiv = naive[`./naiv/${spec.id}.ts`];
    expect(naiv, `test/naiv/${spec.id}.ts fehlt`).toBeDefined();
    const wrong = tasks.filter((task) => options(task)[naiv!(options(task), frage(task))] !== text(task.answer));
    expect(wrong.length / tasks.length).toBeGreaterThanOrEqual(0.7);
  });

  it("has four options and no frequent answer or position", () => {
    for (const task of tasks) expect(new Set(options(task)).size).toBeGreaterThanOrEqual(4);
    const share = (values: string[]) =>
      Math.max(...values.map((v) => values.filter((w) => w === v).length)) / values.length;
    expect(share(tasks.map((task) => text(task.answer)))).toBeLessThanOrEqual(0.3);
    expect(share(tasks.map((task) => String(options(task).indexOf(text(task.answer)))))).toBeLessThanOrEqual(0.5);
  });
});
