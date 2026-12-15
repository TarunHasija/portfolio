import { parse, type DefaultTreeAdapterMap } from "parse5";
import type { Contribution } from "./github";

type Node = DefaultTreeAdapterMap["node"];

function textContent(node: Node): string {
  if ("value" in node) return node.value;
  return "childNodes" in node ? node.childNodes.map(textContent).join("") : "";
}

/** Read exact daily counts from GitHub's public calendar, never colour levels. */
export function parsePublicContributions(html: string): Contribution[] {
  const cells: { id: string; date: string; count?: string }[] = [];
  const labels = new Map<string, string>();

  function visit(node: Node) {
    if ("attrs" in node) {
      const attrs = new Map(node.attrs.map(({ name, value }) => [name, value]));
      if (node.tagName === "td" && attrs.has("data-date")) {
        cells.push({
          id: attrs.get("id") ?? "",
          date: attrs.get("data-date")!,
          count: attrs.get("data-count"),
        });
      }
      if (node.tagName === "tool-tip" && attrs.has("for")) {
        labels.set(attrs.get("for")!, textContent(node).replace(/\s+/g, " ").trim());
      }
    }
    if ("childNodes" in node) node.childNodes.forEach(visit);
  }

  visit(parse(html));
  if (!cells.length) throw new Error("GitHub public contribution calendar is missing.");

  const dates = new Set<string>();
  return cells.map(({ id, date, count }) => {
    const labelCount = /^(No|[\d,]+) contributions? on /.exec(labels.get(id) ?? "")?.[1];
    const rawCount = count ?? labelCount;
    const value = rawCount === "No" ? 0 : Number(rawCount?.replaceAll(",", ""));
    const timestamp = Date.parse(`${date}T00:00:00Z`);
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(timestamp) ||
      new Date(timestamp).toISOString().slice(0, 10) !== date ||
      dates.has(date) ||
      !rawCount ||
      !Number.isSafeInteger(value) ||
      value < 0
    ) {
      throw new Error("GitHub public contribution calendar has an unreadable day.");
    }
    dates.add(date);
    return { date, count: value };
  }).sort((a, b) => a.date.localeCompare(b.date));
}
