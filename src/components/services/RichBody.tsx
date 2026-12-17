import type { ReactNode } from "react";
import Link from "next/link";
import { PillLink } from "@/components/about/PillLink";

type Block =
  | { kind: "h2" | "h3"; text: string }
  | { kind: "p"; text: string }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "ul"; items: string[] };

function parse(body: string): Block[] {
  const blocks: Block[] = [];
  let para: string[] = [];
  let list: string[] | null = null;
  let tableOpen = false;
  const flushPara = () => {
    if (para.length) blocks.push({ kind: "p", text: para.join(" ") });
    para = [];
  };
  const flushList = () => {
    if (list && list.length) blocks.push({ kind: "ul", items: list });
    list = null;
  };
  for (const raw of body.trim().split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) {
      tableOpen = false;
      flushPara();
      flushList();
      continue;
    }
    if (line.startsWith("|")) {
      flushPara();
      flushList();
      const cells = line.replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
      const last = blocks[blocks.length - 1];
      if (cells.every((c) => /^:?-{3,}:?$/.test(c))) continue; // separator row
      if (tableOpen && last && last.kind === "table") last.rows.push(cells);
      else {
        blocks.push({ kind: "table", head: cells, rows: [] });
        tableOpen = true;
      }
      continue;
    }
    tableOpen = false;
    const h = line.match(/^(#{2,3})\s+(.+)$/);
    if (h) {
      flushPara();
      flushList();
      blocks.push({ kind: h[1].length === 2 ? "h2" : "h3", text: h[2] });
      continue;
    }
    const li = line.match(/^[-*]\s+(.+)$/);
    if (li) {
      flushPara();
      (list ??= []).push(li[1]);
      continue;
    }
    flushList();
    para.push(line);
  }
  flushPara();
  flushList();
  return blocks;
}

const DEDICATED_SITE = "https://cliniquepro-web.allianceconsultants.net/";
const ENVOL_SITE = "https://envol-ia.allianceconsultants.net/";

const LINK_CLASS =
  "font-semibold text-ink underline decoration-[var(--accent)] decoration-2 underline-offset-4 transition-[text-decoration-thickness] hover:decoration-4";

/** **gras**, [texte](/chemin-interne), [texte](tel:+225…), [texte](site dédié CliniquePro ou Envol IA). */
function inline(text: string): ReactNode[] {
  return text
    .split(
      /(\*\*[^*]+\*\*|\[[^\]]+\]\((?:\/|tel:\+?[0-9]+|https:\/\/(?:cliniquepro-web|envol-ia)\.allianceconsultants\.net\/)[^)\s]*\))/g,
    )
    .map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="font-semibold text-ink">
            {part.slice(2, -2)}
          </strong>
        );
      }
      const tel = /^\[([^\]]+)\]\((tel:\+?[0-9]+)\)$/.exec(part);
      if (tel) {
        return (
          <a key={i} href={tel[2]} className={LINK_CLASS}>
            {tel[1]}
          </a>
        );
      }
      const ext = /^\[([^\]]+)\]\((https:\/\/[^)\s]+)\)$/.exec(part);
      if (ext && (ext[2].startsWith(DEDICATED_SITE) || ext[2].startsWith(ENVOL_SITE))) {
        return (
          <a key={i} href={ext[2]} className={LINK_CLASS}>
            {ext[1]}
          </a>
        );
      }
      const link = /^\[([^\]]+)\]\((\/[^)\s]*)\)$/.exec(part);
      if (link) {
        return (
          <Link key={i} href={link[2]} className={LINK_CLASS}>
            {link[1]}
          </Link>
        );
      }
      return part;
    });
}

/**
 * Renders the (light) markdown body of a service / training file:
 * ## / ### headings, paragraphs, bullet lists, **bold**, [internal](/links).
 */
export function RichBody({ body }: { body: string }) {
  const blocks = parse(body);
  if (blocks.length === 0) return null;
  return (
    <div className="space-y-4">
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "h2":
            return (
              <h2
                key={i}
                className="t-h3 text-ink [&:not(:first-child)]:mt-10 [&:not(:first-child)]:border-t-2 [&:not(:first-child)]:border-dashed [&:not(:first-child)]:border-ink [&:not(:first-child)]:pt-8"
              >
                {b.text}
              </h2>
            );
          case "h3":
            return (
              <h3
                key={i}
                className="font-display text-2xl font-bold leading-tight text-ink [&:not(:first-child)]:pt-4"
              >
                {b.text}
              </h3>
            );
          case "ul":
            return (
              <ul key={i} className="t-body space-y-2.5 text-ink-soft">
                {b.items.map((it, j) => (
                  <li
                    key={j}
                    className="relative pl-6 before:absolute before:left-0 before:top-[0.6em] before:size-2 before:bg-[var(--accent)] before:content-['']"
                  >
                    {inline(it)}
                  </li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div key={i} className="overflow-x-auto">
                <table className="t-body w-full border-collapse text-left text-ink-soft">
                  <thead>
                    <tr className="border-b-2 border-ink">
                      {b.head.map((c, j) => (
                        <th
                          key={j}
                          scope="col"
                          className="px-3 py-2 font-display text-base font-bold uppercase tracking-[0.05em] text-ink"
                        >
                          {inline(c)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, r) => (
                      <tr key={r} className="border-b border-dashed border-ink/40 align-top">
                        {row.map((c, j) =>
                          j === 0 ? (
                            <th key={j} scope="row" className="px-3 py-2.5 font-semibold text-ink">
                              {inline(c)}
                            </th>
                          ) : (
                            <td key={j} className="px-3 py-2.5">
                              {inline(c)}
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          default: {
            // A paragraph that is only one internal link becomes a button.
            const cta = /^\[([^\]]+)\]\((\/[^)\s]*)\)$/.exec(b.text);
            if (cta) {
              return (
                <p key={i} className="pt-2">
                  <PillLink href={cta[2]} size="lg">
                    {cta[1]}
                  </PillLink>
                </p>
              );
            }
            return (
              <p key={i} className="t-body text-lg leading-relaxed text-ink-soft">
                {inline(b.text)}
              </p>
            );
          }
        }
      })}
    </div>
  );
}
