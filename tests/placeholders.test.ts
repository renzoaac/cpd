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
  it("lista los datos pendientes en el orden de la interfaz", () => {
    const parcial = { ...SITE, heroTitulo: PENDIENTE, heroBajada: PENDIENTE, anioInicio: null };
    expect(findPlaceholders(parcial)).toEqual(["heroTitulo", "heroBajada", "anioInicio"]);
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
    expect(() => assertProductionReady({ ...completa, heroTitulo: PENDIENTE })).toThrow(/heroTitulo/);
  });

  it("no lanza con la config completa", () => {
    expect(() => assertProductionReady(completa)).not.toThrow();
  });
});

describe("scripts/check-production.mjs", () => {
  // El resultado depende de si src/config/site.ts ya tiene todos los datos reales.
  const pendientes = findPlaceholders(SITE);

  it("coincide con el estado de la config real: falla nombrando lo pendiente o termina bien", () => {
    let error: any;
    let salida = "";
    try {
      salida = execFileSync(process.execPath, ["scripts/check-production.mjs"], { stdio: "pipe" }).toString();
    } catch (e) {
      error = e;
    }
    if (pendientes.length > 0) {
      expect(error, "el script debía fallar").toBeDefined();
      expect(error.status).toBe(1);
      expect(error.stderr.toString()).toMatch(new RegExp(`faltan datos[\\s\\S]*${pendientes[0]}`));
    } else {
      expect(error).toBeUndefined();
      expect(salida).toContain("lista para producción");
    }
  });
});
