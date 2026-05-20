export const normalizeWord = (value) => {
  if (typeof value !== "string") return "";
  return value.trim().toLowerCase();
};
