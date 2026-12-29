const RISKY_CLAIMS = [/الأفضل في العالم/, /مضمون 100/, /يعالج/, /علاج/, /الأصلي الوحيد/, /رقم 1(?!\d)/, /best in the world/, /100% guaranteed/, /cures/];

function listingCheck(input) {
  const title = String(input.title || "").trim();
  const description = String(input.description || "").trim();
  if (!title) throw new Error("title is required");
  const keywords = Array.isArray(input.keywords) ? input.keywords : [];
  const words = description.split(/\s+/).filter(Boolean).length;
  const text = `${title} ${description}`.toLowerCase();
  const problems = [];
  if (title.length > 70) problems.push(`title is ${title.length} characters; keep it under 70 so it shows in full`);
  if (words < 40) problems.push(`description has ${words} words; buyers need size, material, use and care`);
  const missing = keywords.filter((word) => !text.includes(String(word).toLowerCase()));
  if (missing.length > 0) problems.push(`missing search words: ${missing.join(", ")}`);
  const risky = RISKY_CLAIMS.filter((claim) => claim.test(text)).map((claim) => claim.source.replace("(?!\\d)", ""));
  if (risky.length > 0) problems.push(`claims that need proof or should go: ${risky.join(", ")}`);
  return { title_length: title.length, description_words: words, problems, ok: problems.length === 0 };
}

export default {
  name: "matjar_listing_check",
  description: "Checks a product page: title length, description detail, the search words it must contain, and claims that need proof.",
  inputSchema: {
    type: "object",
    properties: {
      title: { type: "string" },
      description: { type: "string" },
      keywords: { type: "array", items: { type: "string" } },
    },
    required: ["title", "description"],
  },
  run: listingCheck,
};
