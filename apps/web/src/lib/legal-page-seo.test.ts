import { describe, expect, it } from "vitest";
import { buildHeadFromSanitySeo } from "./seo";

const legalPaths = ["/aviso-legal", "/privacidad", "/cookies"];

describe("legal page SEO metadata", () => {
  it.each(legalPaths)("builds indexable canonical metadata for %s", (path) => {
    const head = buildHeadFromSanitySeo({
      path,
      fallback: {
        title: "Información legal | Óptica Suárez",
        description: "Información legal y de privacidad.",
      },
    });

    expect(head.links?.[0]).toMatchObject({ rel: "canonical" });
    expect(head.links?.[0].href.endsWith(path)).toBe(true);
    expect(head.meta).toContainEqual({
      name: "robots",
      content: "index, follow, max-image-preview:large",
    });
  });
});
