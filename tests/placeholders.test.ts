import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { SITE, PENDIENTE, type SiteConfig } from "../src/config/site";
import { assertProductionReady, findDeployProblems, findPlaceholders } from "../src/lib/placeholders";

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

describe("findDeployProblems", () => {
  it("acepta una dirección https y una ruta base válida", () => {
    expect(findDeployProblems({ SITE_URL: "https://usuario.github.io", BASE_PATH: "/repo" })).toEqual([]);
    expect(findDeployProblems({ SITE_URL: "https://cdp.pe", BASE_PATH: "/" })).toEqual([]);
  });

  it("detecta SITE_URL y BASE_PATH sin definir", () => {
    const problemas = findDeployProblems({});
    expect(problemas.join(" ")).toMatch(/SITE_URL/);
    expect(problemas.join(" ")).toMatch(/BASE_PATH/);
  });

  it("rechaza localhost y http en SITE_URL", () => {
    expect(findDeployProblems({ SITE_URL: "http://localhost:4321", BASE_PATH: "/" }).join(" ")).toMatch(/SITE_URL/);
    expect(findDeployProblems({ SITE_URL: "http://cdp.pe", BASE_PATH: "/" }).join(" ")).toMatch(/https/);
  });

  it("rechaza una BASE_PATH que no empieza por /", () => {
    expect(findDeployProblems({ SITE_URL: "https://cdp.pe", BASE_PATH: "repo" }).join(" ")).toMatch(/BASE_PATH/);
  });

  it("trata las variables vacías como no definidas", () => {
    expect(findDeployProblems({ SITE_URL: "", BASE_PATH: "" })).toHaveLength(2);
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

  const entornoValido = { ...process.env, SITE_URL: "https://ejemplo.pe", BASE_PATH: "/" };

  it("falla nombrando SITE_URL y BASE_PATH cuando no están definidas", () => {
    const { SITE_URL, BASE_PATH, ...sinDespliegue } = process.env;
    let error: any;
    try {
      execFileSync(process.execPath, ["scripts/check-production.mjs"], { stdio: "pipe", env: sinDespliegue });
    } catch (e) {
      error = e;
    }
    expect(error, "el script debía fallar").toBeDefined();
    expect(error.status).toBe(1);
    expect(error.stderr.toString()).toMatch(/SITE_URL/);
    expect(error.stderr.toString()).toMatch(/BASE_PATH/);
  });

  it("con el despliegue bien configurado, coincide con el estado de la config real", () => {
    let error: any;
    let salida = "";
    try {
      salida = execFileSync(process.execPath, ["scripts/check-production.mjs"], {
        stdio: "pipe",
        env: entornoValido,
      }).toString();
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
