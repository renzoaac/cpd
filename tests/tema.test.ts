import { describe, expect, it } from "vitest";
import { SCRIPT_TEMA } from "../src/lib/tema";

/** Ejecuta el script real del <head> con un navegador mínimo simulado. */
function cargar(guardado: string | null, sistemaOscuro: boolean, almacenBloqueado = false) {
  const raiz = { dataset: {} as Record<string, string> };
  let clic: (e: unknown) => void = () => {};
  const memoria = new Map<string, string>(guardado ? [["tema", guardado]] : []);
  const localStorage = {
    getItem: (k: string) => {
      if (almacenBloqueado) throw new Error("bloqueado");
      return memoria.get(k) ?? null;
    },
    setItem: (k: string, v: string) => {
      if (almacenBloqueado) throw new Error("bloqueado");
      memoria.set(k, v);
    },
  };
  const document = { documentElement: raiz, addEventListener: (_: string, f: typeof clic) => (clic = f) };
  const matchMedia = () => ({ matches: sistemaOscuro });
  new Function("document", "localStorage", "matchMedia", SCRIPT_TEMA)(document, localStorage, matchMedia);
  const pulsar = () => clic({ target: { closest: (s: string) => (s === "[data-cambiar-tema]" ? {} : null) } });
  return { raiz, memoria, pulsar };
}

describe("modo oscuro", () => {
  it("sin preferencia guardada sigue la del sistema", () => {
    expect(cargar(null, true).raiz.dataset.tema).toBe("oscuro");
    expect(cargar(null, false).raiz.dataset.tema).toBe("claro");
  });
  it("la elección guardada manda sobre el sistema", () => {
    expect(cargar("claro", true).raiz.dataset.tema).toBe("claro");
  });
  it("el botón alterna el tema y lo recuerda", () => {
    const n = cargar(null, false);
    n.pulsar();
    expect(n.raiz.dataset.tema).toBe("oscuro");
    expect(n.memoria.get("tema")).toBe("oscuro");
    n.pulsar();
    expect(n.raiz.dataset.tema).toBe("claro");
  });
  it("funciona aunque el navegador bloquee el almacenamiento", () => {
    const n = cargar(null, false, true);
    n.pulsar();
    expect(n.raiz.dataset.tema).toBe("oscuro");
  });
});
