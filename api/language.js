// Only return a supported display language. Never echo IP or country.
export function initialLanguage(headers) {
  const country = (headers["x-vercel-ip-country"] || "").trim().toUpperCase();
  if (country === "KR") return "ko";
  if (country === "JP") return "ja";
  if (/^[A-Z]{2}$/.test(country) && !["XX","ZZ"].includes(country)) return "en";
  const preferred = (headers["accept-language"] || "").toLowerCase().split(",")
    .map(item => {
      const [name, quality = "1"] = item.trim().split(/\s*;\s*q\s*=\s*/);
      return { language: name.split("-")[0], q: Number(quality) };
    })
    .filter(({language,q}) => q > 0 && q <= 1 && ["ko","ja","en"].includes(language))
    .sort((a,b) => b.q - a.q);
  return preferred[0]?.language || "en";
}
export default function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("Vary", "Accept-Language, X-Vercel-IP-Country");
  if (req.method !== "GET") return res.status(405).end();
  return res.status(200).json({ language: initialLanguage(req.headers) });
}
