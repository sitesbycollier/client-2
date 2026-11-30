export type ContentField = {
  name: string;
  type: string;
  list?: boolean;
  multiple?: boolean;
  default?: unknown;
  fields?: ContentField[];
};

// Optional fields may disappear from CMS JSON when cleared. Give components
// stable strings and lists without tying their types to today's saved values.
export function normalizeContent(
  value: unknown,
  fields: ContentField[],
): Record<string, unknown> {
  const source = (value && typeof value === "object" ? value : {}) as Record<
    string,
    unknown
  >;
  return Object.fromEntries(
    fields.map((field) => {
      const current = source[field.name];
      let result: unknown;
      if (field.list || field.multiple) {
        result = (Array.isArray(current) ? current : []).map((item) =>
          field.type === "object"
            ? normalizeContent(item, field.fields ?? [])
            : item,
        );
      } else if (field.type === "object") {
        result = normalizeContent(current, field.fields ?? []);
      } else if (field.type === "boolean" || field.type === "number") {
        result = current ?? field.default;
      } else {
        result = typeof current === "string" ? current : (field.default ?? "");
      }
      return [field.name, result];
    }),
  );
}
