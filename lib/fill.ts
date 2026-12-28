import configJson from "@/site/config.json";

const listWith = (word: string, items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} ${word} ${items.at(-1)}`;

const digits = (phone: string) => phone.replace(/[^\d+]/g, "");

const config = configJson as unknown as {
  brand: string;
  brandWithArticle: string;
  siteName: string;
  company: string;
  distributor: string;
  country: string;
  phone: string;
  whatsapp: string;
  email: string;
  headOffice: { shortAddress: string };
  cities: string[];
  links: Record<string, string>;
};

/** Words that content files can use in curly brackets, e.g. "Drive {aBrand} in {country}". */
const words: Record<string, string> = {
  brand: config.brand,
  aBrand: config.brandWithArticle,
  siteName: config.siteName,
  company: config.company,
  distributor: config.distributor,
  country: config.country,
  citiesOr: listWith("or", config.cities),
  citiesAnd: listWith("and", config.cities),
  phone: config.phone,
  tel: `tel:${digits(config.phone)}`,
  whatsapp: config.whatsapp,
  email: config.email,
  address: config.headOffice.shortAddress,
  ...Object.fromEntries(Object.entries(config.links).map(([key, url]) => [`links.${key}`, url])),
};

function fillText(text: string): string {
  return text.replace(/\{([\w.]+)\}/g, (_, key: string) => {
    // A link that is not set becomes empty, and empty links are not shown.
    const value = words[key] ?? (key.startsWith("links.") ? "" : undefined);
    if (value === undefined) {
      throw new Error(`Unknown word {${key}} in site content: "${text.slice(0, 80)}"`);
    }
    return value.includes("{") ? fillText(value) : value;
  });
}

/** Replaces the {words} in every text of a content file. */
export function fill<T>(value: T): T {
  if (typeof value === "string") return fillText(value) as T;
  if (Array.isArray(value)) return value.map((item) => fill(item)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, fill(item)]),
    ) as T;
  }
  return value;
}
