/**
 * A code example in the site theme: a language tab, then the code exactly as given, lightly
 * coloured (comments, strings, atoms, keywords, module and component names, pipes, tags).
 *
 * @module docs/pages/CodeBlock
 * @example
 * ```tsx
 * <CodeBlock lang="elixir" code={`users = User\n|> active()`} />
 * ```
 */
import "./code.css";

const KEYWORDS = new Set(["def", "defp", "when", "do", "function", "return", "const", "let", "async", "await", "new"]);

const TOKEN = /(\/\/[^\n]*|"(?:[^"\\]|\\.)*"|:[a-z_]+\b|\|>|<\/?[A-Za-z][\w.]*|\b[A-Z][\w.]*|\b[a-z_]+\b|\d+)/g;

const kind = (token: string) => {
  switch (true) {
    case token.startsWith("//"):
      return "comment";
    case token.startsWith('"'):
      return "str";
    case token.startsWith(":"):
      return "atom";
    case token === "|>":
      return "pipe";
    case token.startsWith("<"):
      return "tag";
    case /^[A-Z]/.test(token):
      return "type";
    case KEYWORDS.has(token):
      return "kw";
    case /^\d/.test(token):
      return "num";
    default:
      return undefined;
  }
};

// Split on tokens, keep the separators as plain text
const colour = (code: string) =>
  code.split(TOKEN).map((part, i) => {
    const cls = i % 2 ? kind(part) : undefined;
    return cls ? <span key={i} className={`code-${cls}`}>{part}</span> : part;
  });

/** A trailing comment, shown as is in the comment colour rather than tokenized. */
export const CodeBlock = ({ lang, code, comment }: { lang: string; code: string; comment?: string }) => (
  <figure className="code-block">
    <figcaption>{lang}</figcaption>
    <pre>
      <code>
        {colour(code)}
        {comment && <span className="code-trailing-comment"> {comment}</span>}
      </code>
    </pre>
  </figure>
);
