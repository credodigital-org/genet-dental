import { Link } from "react-router-dom";

/**
 * Renders the simple formatting used in blog posts, with no HTML injection.
 *
 *   ## Heading         -> h2
 *   ### Subheading     -> h3
 *   - item / * item    -> bullet list
 *   1. item            -> numbered list
 *   > quote            -> quote
 *   **bold**           -> bold
 *   [text](/page)      -> internal link;  [text](https://...) -> external link
 *   blank line         -> new paragraph
 */

const INLINE = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

function renderLink(label, url, key) {
  if (url.startsWith("/") && !url.startsWith("//")) {
    return (
      <Link key={key} to={url}>
        {label}
      </Link>
    );
  }
  if (/^https?:\/\//i.test(url)) {
    return (
      <a key={key} href={url} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  }
  if (/^(mailto:|tel:)/i.test(url)) {
    return (
      <a key={key} href={url}>
        {label}
      </a>
    );
  }
  // Anything else (for example javascript:) is shown as plain text.
  return label;
}

function renderInline(text, keyPrefix) {
  const out = [];
  let last = 0;
  let match;
  let n = 0;
  INLINE.lastIndex = 0;

  while ((match = INLINE.exec(text)) !== null) {
    if (match.index > last) out.push(text.slice(last, match.index));
    const key = `${keyPrefix}-${n++}`;
    if (match[1] !== undefined) {
      out.push(<strong key={key}>{match[1]}</strong>);
    } else {
      out.push(renderLink(match[2], match[3], key));
    }
    last = INLINE.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function parseBlocks(text) {
  const lines = String(text || "").split(/\r?\n/);
  const blocks = [];
  let para = [];
  let list = null;

  const flushPara = () => {
    if (para.length) {
      blocks.push({ type: "p", text: para.join(" ") });
      para = [];
    }
  };
  const flushList = () => {
    if (list) {
      blocks.push(list);
      list = null;
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    let m;

    if (!line) {
      flushPara();
      flushList();
    } else if ((m = line.match(/^###\s+(.+)$/))) {
      flushPara();
      flushList();
      blocks.push({ type: "h3", text: m[1] });
    } else if ((m = line.match(/^##\s+(.+)$/))) {
      flushPara();
      flushList();
      blocks.push({ type: "h2", text: m[1] });
    } else if ((m = line.match(/^[-*]\s+(.+)$/))) {
      flushPara();
      if (!list || list.type !== "ul") {
        flushList();
        list = { type: "ul", items: [] };
      }
      list.items.push(m[1]);
    } else if ((m = line.match(/^\d+\.\s+(.+)$/))) {
      flushPara();
      if (!list || list.type !== "ol") {
        flushList();
        list = { type: "ol", items: [] };
      }
      list.items.push(m[1]);
    } else if ((m = line.match(/^>\s?(.+)$/))) {
      flushPara();
      flushList();
      blocks.push({ type: "quote", text: m[1] });
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();
  return blocks;
}

export default function RichText({ text }) {
  const blocks = parseBlocks(text);

  return (
    <>
      {blocks.map((block, i) => {
        const key = `b${i}`;
        switch (block.type) {
          case "h2":
            return <h2 key={key}>{renderInline(block.text, key)}</h2>;
          case "h3":
            return <h3 key={key}>{renderInline(block.text, key)}</h3>;
          case "ul":
            return (
              <ul key={key}>
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item, `${key}-${j}`)}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={key}>
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item, `${key}-${j}`)}</li>
                ))}
              </ol>
            );
          case "quote":
            return <blockquote key={key}>{renderInline(block.text, key)}</blockquote>;
          default:
            return <p key={key}>{renderInline(block.text, key)}</p>;
        }
      })}
    </>
  );
}
