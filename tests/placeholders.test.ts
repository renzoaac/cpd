import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { SITE, PENDIENTE, type SiteConfig } from "../src/config/site";
import { assertProductionReady, findPlaceholders } from "../src/lib/placeholders";

const completa: SiteConfig = {
  ...SITE,
  heroTitulo: "Título real",
  heroBajada: "Bajada real",
  anioInicio: 2010,
};

describe("findPlaceholders", () => {
  it("lista los datos que aún están pendientes en la config real", () => {
    expect(findPlaceholders(SITE)).toEqual(["heroTitulo", "heroBajada", "anioInicio"]);
  });

  it("devuelve lista vacía con la config completa", () => {
    expect(findPlaceholders(completa)).toEqual([]);
  });

  it("marca el número de WhatsApp si vuelve a ser PENDIENTE", () => {
    expect(findPlaceholders({ ...completa, whatsappNumber: PENDIENTE })).toEqual(["whatsappNumber"]);
  });
});

describe("assertProductionReady", () => {
  it("lanza un error que nombra las claves pendientes", () => {
    expect(() => assertProductionReady(SITE)).toThrow(/heroTitulo/);
  });

  it("no lanza con la config completa", () => {
    expect(() => assertProductionReady(completa)).not.toThrow();
  });
});

describe("scripts/check-production.mjs", () => {
  it("termina con código 1 y nombra los datos pendientes con la config por defecto", () => {
    let error: any;
    try {
      execFileSync(process.execPath, ["scripts/check-production.mjs"], { stdio: "pipe" });
    } catch (e) {
      error = e;
    }
    expect(error, "el script debía fallar").toBeDefined();
    expect(error.status).toBe(1);
    expect(error.stderr.toString()).toMatch(/faltan datos[\s\S]*heroTitulo/);
  });
});
