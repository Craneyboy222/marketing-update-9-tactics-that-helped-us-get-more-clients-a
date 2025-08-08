export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}

export function sanitizeInput(input: string): string {
  return input.replace(/[<>"'%;()&+]/g, '');
}