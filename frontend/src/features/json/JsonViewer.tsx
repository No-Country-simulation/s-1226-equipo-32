/**
 * Resaltado de sintaxis ligero para el inspector JSON.
 * Se tokeniza `JSON.stringify` y se renderizan <span> (sin HTML inyectado),
 * respetando la paleta chart del sistema de diseño.
 */
const TOKEN = /("(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g;

function colorFor(token: string): string {
  if (token.startsWith('"')) {
    return token.endsWith(":") ? "text-brand" : "text-chart-indigo";
  }
  if (token === "true" || token === "false" || token === "null") {
    return "text-chart-amber";
  }
  return "text-chart-orange";
}

export function JsonViewer({ data }: { data: unknown }) {
  const pretty = JSON.stringify(data, null, 2);
  const parts: { text: string; color?: string }[] = [];
  let lastIndex = 0;

  for (const match of pretty.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      parts.push({ text: pretty.slice(lastIndex, index) });
    }
    parts.push({ text: match[0], color: colorFor(match[0]) });
    lastIndex = index + match[0].length;
  }
  if (lastIndex < pretty.length) {
    parts.push({ text: pretty.slice(lastIndex) });
  }

  return (
    <pre className="p-xl overflow-x-auto font-mono text-mono-md text-ink leading-relaxed">
      <code>
        {parts.map((part, i) =>
          part.color ? (
            <span key={i} className={part.color}>
              {part.text}
            </span>
          ) : (
            <span key={i}>{part.text}</span>
          ),
        )}
      </code>
    </pre>
  );
}
