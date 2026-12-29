const PROTECTED = new Set(["الله"]);
const WORD_ENDINGS = [
  [/ه(?=\s|$)/g, "ة"],
  [/ي(?=\s|$)/g, "ى"],
];
const SWAPS = [
  [/[أإآ]/g, "ا"],
  [/ة/g, "ه"],
  [/ى/g, "ي"],
  [/ؤ/g, "و"],
  [/ئ/g, "ي"],
];

function withoutMarks(word) {
  return word.replace(/[\u064B-\u0652\u0640]/g, "");
}

function arabicVariants(input) {
  const keyword = withoutMarks(String(input.keyword || "").trim());
  if (!keyword) throw new Error("keyword is required");
  const variants = new Set([keyword]);
  for (const [pattern, plain] of SWAPS) {
    for (const known of [...variants]) variants.add(known.replace(pattern, plain));
  }
  for (const [pattern, ending] of WORD_ENDINGS) {
    for (const known of [...variants]) {
      const words = known.split(/\s+/).map((word) => (PROTECTED.has(word) ? word : word.replace(pattern, ending)));
      variants.add(words.join(" "));
    }
  }
  for (const known of [...variants]) {
    const words = known.split(/\s+/);
    variants.add(words.map((word) => (word.startsWith("ال") && word.length > 4 && !PROTECTED.has(word) ? word.slice(2) : word)).join(" "));
  }
  return { keyword, variants: [...variants], note: "Spelling forms people type. Check real search volume before choosing one." };
}

export default {
  name: "taswiq_arabic_variants",
  description: "Lists the spellings people type for an Arabic keyword: hamza forms, taa marbuta, alef maqsura, without diacritics and without al-.",
  inputSchema: {
    type: "object",
    properties: { keyword: { type: "string" } },
    required: ["keyword"],
  },
  run: arabicVariants,
};
