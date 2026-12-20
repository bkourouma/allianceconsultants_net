import { describe, expect, it } from "vitest";
import { referenceIdFromParam, referencePath, truncateSlug } from "./referenceSlug";

const ID = "cmoix7pcu0007jlajxt7j6tri";

describe("referencePath", () => {
  it("garde une URL courte sous 115 caractères même pour un long titre", () => {
    const path = referencePath({
      id: ID,
      companyName: "USAID / Health Systems 20/20 / Ministère de la Santé",
      projectTitle:
        "Archivage des Documents Administratifs et mise en place d'un workflow complet",
    });
    expect(path.length).toBeLessThan(115);
    expect(path.endsWith(`-${ID}`)).toBe(true);
  });

  it("l'identifiant reste retrouvable depuis la nouvelle forme", () => {
    const path = referencePath({ id: ID, companyName: "CBM", projectTitle: "GED" });
    expect(referenceIdFromParam(path.replace("/references/", ""))).toBe(ID);
  });
});

describe("truncateSlug", () => {
  it("ne coupe pas au milieu d'un mot", () => {
    const out = truncateSlug("groupe-sifca-gestion-des-reportings-et-business-intelligence", 30);
    expect(out).toBe("groupe-sifca-gestion-des");
  });

  it("laisse un slug court intact", () => {
    expect(truncateSlug("cbm-ged", 60)).toBe("cbm-ged");
  });
});
