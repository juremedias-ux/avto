import { describe, expect, it } from "vitest";
import { brand, contact, hero } from "@/content";
import { siteJsonLd } from "@/lib/seo";

type Node = Record<string, unknown>;

describe("siteJsonLd", () => {
  const data = siteJsonLd(new URL("https://gradimocamper.vercel.app"));
  const graph = data["@graph"] as Node[];
  const website = graph.find((node) => node["@type"] === "WebSite");
  const organization = graph.find((node) => node["@type"] === "Organization");

  it("vsebuje spletno mesto in organizacijo z istim naslovom", () => {
    expect(data["@context"]).toBe("https://schema.org");
    expect(website?.url).toBe("https://gradimocamper.vercel.app/");
    expect(website?.name).toBe(brand.name);
    expect(website?.inLanguage).toBe("sl");
    expect(organization?.url).toBe("https://gradimocamper.vercel.app/");
    expect(website?.publisher).toEqual({ "@id": organization?.["@id"] });
  });

  it("uporabi samo podatke, ki so vidni na strani", () => {
    expect(organization?.email).toBe(contact.email);
    expect(Object.keys(organization ?? {}).sort()).toEqual(["@id", "@type", "email", "name", "url"]);
  });
});

describe("besedila domače strani za iskalnike", () => {
  it("glavni naslov in metaopis vsebujeta temo strani", () => {
    expect(hero.title.toLowerCase()).toContain("predelava kombija v kamper");
    expect(brand.description.toLowerCase()).toContain("predelavo kombija v kamper");
  });
});
