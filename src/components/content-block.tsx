import type {ContentBlock as ContentBlockType} from "@/data/types";

import {Callout} from "./callout";

export function ContentBlock({block}: {block: ContentBlockType}) {
  switch (block.kind) {
    case "paragraph":
      return <p className="text-foreground/85 text-base leading-relaxed">{block.body}</p>;

    case "callout":
      return (
        <Callout title={block.title} tone={block.tone}>
          {block.body}
        </Callout>
      );

    case "list":
      return block.ordered ? (
        <ol className="text-foreground/85 ml-5 flex list-decimal flex-col gap-2 text-base leading-relaxed marker:text-muted">
          {block.items.map((item, i) => (
            <li key={i} className="pl-1">
              {item}
            </li>
          ))}
        </ol>
      ) : (
        <ul className="flex flex-col gap-2">
          {block.items.map((item, i) => (
            <li key={i} className="text-foreground/85 flex gap-2.5 text-base leading-relaxed">
              <span className="bg-accent/60 mt-2.5 size-1.5 shrink-0 rounded-full" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className="flex flex-col gap-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="bg-accent/12 text-accent flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums">
                {i + 1}
              </span>
              <span className="text-foreground/85 pt-0.5 text-base leading-relaxed">{item}</span>
            </li>
          ))}
        </ol>
      );

    case "keyValue":
      return (
        <dl className="divide-separator/60 border-separator/60 divide-y overflow-hidden rounded-2xl border">
          {block.pairs.map((pair, i) => (
            <div key={i} className="grid gap-1 px-4 py-3 sm:grid-cols-[200px_1fr] sm:gap-4">
              <dt className="text-muted text-sm font-medium">{pair.label}</dt>
              <dd className="text-foreground text-sm">{pair.value}</dd>
            </div>
          ))}
        </dl>
      );

    case "table":
      return (
        <figure className="border-separator/60 overflow-hidden rounded-2xl border">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-surface-secondary">
                  {block.columns.map((col, i) => (
                    <th
                      key={i}
                      className="text-foreground border-separator/60 border-b px-4 py-2.5 font-semibold"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, ri) => (
                  <tr key={ri} className="even:bg-surface-secondary/40">
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className="text-foreground/85 border-separator/40 border-b px-4 py-2.5 align-top leading-relaxed"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption ? (
            <figcaption className="text-muted bg-surface-secondary/40 px-4 py-2 text-xs">
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );

    default:
      return null;
  }
}
