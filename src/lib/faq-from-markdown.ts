/*
  Builds FAQ pairs from a post's markdown, so any post with a "Frequently
  asked questions" (or "FAQ") section gets FAQPage structured data without
  anyone writing it twice.

  Two shapes are understood inside that section:
    ### Question?            followed by the answer paragraphs
    **Question?**            followed by the answer (same line or next lines)
  The section ends at the next "## " heading.
*/
export type FaqPair = { q: string; a: string };

const plain = (s: string) =>
  s
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();

export function faqFromMarkdown(markdown: string): FaqPair[] {
  const lines = markdown.split(/\r?\n/);
  const heading = /^##\s+(frequently asked questions|faqs?|questions\b.*)$/i;
  // Several headings can match ("Questions to ask in the first call" is a
  // plain list), so use the first matching section that really has Q and A pairs.
  for (let start = 0; start < lines.length; start++) {
    if (!heading.test(lines[start].trim())) continue;
    const pairs = parseSection(lines, start);
    if (pairs.length) return pairs;
  }
  return [];
}

function parseSection(lines: string[], start: number): FaqPair[] {
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (/^##\s+/.test(lines[i])) {
      end = i;
      break;
    }
  }
  const body = lines.slice(start + 1, end);
  const pairs: FaqPair[] = [];
  let q = "";
  let a: string[] = [];
  const flush = () => {
    const answer = plain(a.join(" "));
    if (q && answer) pairs.push({ q: plain(q), a: answer });
    q = "";
    a = [];
  };

  for (const raw of body) {
    const line = raw.trim();
    const h3 = line.match(/^###\s+(.+)$/);
    const bold = line.match(/^\*\*(.+?\?)\*\*\s*(.*)$/);
    if (h3) {
      flush();
      q = h3[1];
    } else if (bold) {
      flush();
      q = bold[1];
      if (bold[2]) a.push(bold[2]);
    } else if (line && q) {
      a.push(line);
    }
  }
  flush();
  return pairs;
}
