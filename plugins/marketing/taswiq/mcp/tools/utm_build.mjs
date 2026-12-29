function cleanPart(value, label) {
  if (!value || !String(value).trim()) throw new Error(`${label} is required`);
  return String(value).trim().toLowerCase().replace(/\s+/g, "-");
}

function utmBuild(input) {
  let address;
  try {
    address = new URL(input.url);
  } catch {
    throw new Error("url must be a full address starting with https://");
  }
  if (!["http:", "https:"].includes(address.protocol)) throw new Error("url must start with http or https");
  const parts = {
    utm_source: cleanPart(input.source, "source"),
    utm_medium: cleanPart(input.medium, "medium"),
    utm_campaign: cleanPart(input.campaign, "campaign"),
  };
  if (input.content) parts.utm_content = cleanPart(input.content, "content");
  if (input.term) parts.utm_term = cleanPart(input.term, "term");
  for (const [key, value] of Object.entries(parts)) address.searchParams.set(key, value);
  const warnings = Object.values(parts).some((value) => /[\u0600-\u06FF]/.test(value))
    ? ["Arabic letters in UTM values show as encoded text in most reports; prefer short Latin names"]
    : [];
  return { link: address.toString(), parts, warnings };
}

export default {
  name: "taswiq_utm_build",
  description: "Builds one tracked link with UTM source, medium, campaign and optional content and term, cleaned to lowercase with dashes.",
  inputSchema: {
    type: "object",
    properties: {
      url: { type: "string" },
      source: { type: "string", description: "where the click comes from: instagram, x, snapchat, newsletter" },
      medium: { type: "string", description: "social, paid-social, email, qr" },
      campaign: { type: "string" },
      content: { type: "string", description: "which post or ad version" },
      term: { type: "string" },
    },
    required: ["url", "source", "medium", "campaign"],
  },
  run: utmBuild,
};
