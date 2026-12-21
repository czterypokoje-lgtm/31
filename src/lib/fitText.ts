// German compounds ("Sicherheitstechnik", "Mehrfachverriegelung") are far longer
// than the Dutch words the template's display sizes were tuned for, so a single
// word can be wider than its column and spill into the next one. This caps the
// font size so the longest word fits the nearest container's width (cqw).
// The element's parent chain must contain a `containerType: "inline-size"` box.
//
// emPerChar is the uppercase glyph width of Big Shoulders 900, measured at about
// 0.44–0.55em (W, Ü and "?" are widest); 0.57 leaves a small margin.
export function fitFontSize(text: string, base: string, emPerChar = 0.57): string {
  return `min(${base}, calc(100cqw / ${(longestUnbreakable(text) * emPerChar).toFixed(2)}))`;
}

// Longest run the browser cannot wrap. A soft hyphen (U+00AD) is a break point,
// so "abge\u00ADschlossen?" counts as "schlossen?"; +1 for the hyphen drawn at a break.
function longestUnbreakable(text: string): number {
  let longest = 1;
  for (const word of text.split(/\s+/)) {
    const parts = word.split("\u00AD");
    for (const p of parts) longest = Math.max(longest, [...p].length + (parts.length > 1 ? 1 : 0));
  }
  return longest;
}
