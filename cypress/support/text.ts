import uiText from "../fixtures/ui-text.json";

/**
 * Expected UI copy lives in one fixture: when the product copy changes,
 * we update one JSON file instead of hunting strings across specs.
 */
export const text = uiText;

/** Fill `{placeholders}` in a fixture template: fmt("Hi {name}", { name: "Bob" }). */
export const fmt = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));
