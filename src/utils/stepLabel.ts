/**
 * Canonical circled-number step label formatting shared across
 * worksheet headers, student dropdowns, and admin/blog/vacation selectors.
 */

export const CIRCLED_NUMBERS = [
  '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩',
  '⑪', '⑫', '⑬', '⑭', '⑮', '⑯', '⑰', '⑱', '⑲', '⑳',
  '㉑', '㉒', '㉓', '㉔', '㉕', '㉖', '㉗', '㉘', '㉙', '㉚',
  '㉛', '㉜', '㉝', '㉞', '㉟',
] as const;

export function getCircledNumber(idx: number): string {
  if (idx >= 0 && idx < CIRCLED_NUMBERS.length) {
    return CIRCLED_NUMBERS[idx];
  }
  return `(${idx + 1})`;
}

export function stripStepNumberPrefix(rawTitle: string | undefined | null): string {
  if (!rawTitle) return '';
  return rawTitle
    .replace(/^\d+\s*차시\s*[·:\-]\s*/, '')
    .replace(/^[①-⑳㉑-㉟]\s*(\d+\.\s*)?/, '')
    .replace(/^\d+\.\s*/, '')
    .trim();
}

export function formatCircledStepTitle(
  rawTitle: string | undefined | null,
  idx: number
): string {
  const circle = getCircledNumber(idx);
  const clean = stripStepNumberPrefix(rawTitle);
  return clean ? `${circle} ${clean}` : circle;
}
