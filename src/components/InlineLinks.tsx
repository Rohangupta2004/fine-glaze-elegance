import { Fragment } from "react";
import { Link } from "react-router-dom";

const LINK = /\[([^\]]+)\]\((https:\/\/fineglaze\.com)?(\/[^)\s]*)\)/g;

/** Article text may contain [label](/path) links to our own pages. */
export function InlineLinks({ text }: { text: string }) {
  const parts: (string | { label: string; to: string })[] = [];
  let end = 0;
  for (const match of text.matchAll(LINK)) {
    parts.push(text.slice(end, match.index), { label: match[1], to: match[3] });
    end = match.index! + match[0].length;
  }
  parts.push(text.slice(end));
  return (
    <>
      {parts.map((part, i) =>
        typeof part === "string"
          ? <Fragment key={i}>{part}</Fragment>
          : <Link key={i} to={part.to} className="font-medium text-amber-700 underline underline-offset-4 hover:text-amber-800">{part.label}</Link>
      )}
    </>
  );
}
