

export const truncateText = (text, limit = 60) => {
  if (!text) return "";

  return text.length > limit
    ? text.slice(0, limit) + "..."
    : text;
};