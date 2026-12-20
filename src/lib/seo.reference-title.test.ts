import { describe, expect, it } from "vitest";
import { referenceTitle } from "./seo";

describe("referenceTitle", () => {
  it("garde le suffixe de marque quand le titre tient sous 60 caractères", () => {
    expect(referenceTitle("CBM", "GED")).toBe("CBM : GED — référence Alliance Consultants");
  });

  it("supprime le suffixe puis tronque sous 60 caractères sur un mot", () => {
    const title = referenceTitle(
      "Groupe SIFCA",
      "Gestion des reportings et Business Intelligence pour l'ensemble du groupe",
    );
    expect(title.length).toBeLessThanOrEqual(60);
    expect(title.endsWith("…")).toBe(true);
    expect(title.startsWith("Groupe SIFCA : Gestion des reportings")).toBe(true);
  });
});
