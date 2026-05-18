export const cleanContent = (content: string | null): string | null => {
  if (!content) return null;
  return content.replace(/\s*\[?\+?\d+\s*chars?\]?$/i, '').trim() || null;
};
