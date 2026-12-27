import configJson from "@/site/config.json";
import lineupJson from "@/site/models/lineup.json";
import { fill } from "@/lib/fill";
import type { ModelItem, ModelsData, SiteData } from "@/lib/types";

/*
 * Settings and the model list. Menus and forms run in the browser and use this
 * file, so keep it small: page text belongs in lib/content.ts.
 */

export const site = fill(configJson) as unknown as SiteData;

const lineup = fill(lineupJson) as unknown as ModelsData;
export const models: ModelsData = {
  ...lineup,
  models: lineup.models.map((model) => ({ ...model, href: `/models/${model.id}` })),
};

/** A model by id. Stops the build when content names a model that isn't in the lineup. */
export function getModel(id: string): ModelItem {
  const model = models.models.find((item) => item.id === id);
  if (!model) throw new Error(`Unknown model "${id}" in site content. Check site/models/lineup.json.`);
  return model;
}

/** WhatsApp chat with the site's number, with an optional first message. */
export function whatsappLink(message?: string): string {
  const url = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;
  return message ? `${url}?text=${encodeURIComponent(message)}` : url;
}
