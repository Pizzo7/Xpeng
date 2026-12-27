import type { ModelPageData } from "@/lib/types";
import gx from "./gx.json";
import g9 from "./g9.json";
import g7 from "./g7.json";
import g6 from "./g6.json";
import x9 from "./x9.json";
import p7Plus from "./p7-plus.json";

/** Full model pages. The key is the model id, the same one used in lineup.json. */
export const modelPages = {
  gx,
  g9,
  g7,
  g6,
  x9,
  "p7-plus": p7Plus,
} as unknown as Record<string, ModelPageData>;
