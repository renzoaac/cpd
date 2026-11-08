import { describe, expect, it } from "vitest";
import { crearCargadorCodigo, lenguajeShiki } from "../src/lib/code";

describe("crearCargadorCodigo", () => {
  const carga = crearCargadorCodigo({ "/src/code/a/b.R": "x <- 1", "/src/code/c.do": "reg y x" });

  it("normaliza las claves y devuelve el contenido", () => {
    expect(carga("a/b.R")).toBe("x <- 1");
    expect(carga("c.do")).toBe("reg y x");
  });

  it("lanza un error claro si el archivo no existe", () => {
    expect(() => carga("no/existe.R")).toThrow(/no encontrado: no\/existe\.R/);
  });
});

describe("lenguajeShiki", () => {
  it("traduce cada programa al lenguaje de resaltado", () => {
    expect(lenguajeShiki("R")).toBe("r");
    expect(lenguajeShiki("Stata")).toBe("stata");
    expect(lenguajeShiki("Python")).toBe("python");
  });

  it("usa texto plano para Looker Studio y Otro", () => {
    expect(lenguajeShiki("Looker Studio")).toBe("text");
    expect(lenguajeShiki("Otro")).toBe("text");
  });
});
