export const buildSearchQuery = (keyword, fields = []) => {
  if (typeof keyword !== "string" || !Array.isArray(fields)) {
    return {};
  }

  const search = keyword.trim();

  if (!search || !fields.length) {
    return {};
  }

  const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const regex = new RegExp(escaped, "i");

  return {
    $or: fields.map((field) => ({
      [field]: regex,
    })),
  };
};
