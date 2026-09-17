import React from "react";

// Hero/örnek satırlarındaki hafif işaretlemeyi (**kalın**, `kod`) render eder.
// Tam markdown değil — kasıtlı küçük ve güvenli.
export function Rich({ text, className }: { text: string; className?: string }) {
  return <span className={className}>{parse(text)}</span>;
}

function parse(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Önce `kod`, sonra **kalın** — sırayla token'la.
  const regex = /(`[^`]+`|\*\*[^*]+\*\*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith("`")) {
      nodes.push(<code key={key++}>{tok.slice(1, -1)}</code>);
    } else {
      nodes.push(<strong key={key++}>{tok.slice(2, -2)}</strong>);
    }
    last = m.index + tok.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}
