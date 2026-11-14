import { describe, expect, it } from "vitest";
import { formatoTamano, tamanoDeArchivo } from "../src/lib/datos";

describe("tamanoDeArchivo", () => {
  it("devuelve el tamaño del archivo publicado", () => {
    expect(tamanoDeArchivo("datos", "t/a.csv", { stat: () => ({ size: 2048 }) })).toBe(2048);
  });

  it("falla con un mensaje claro si el archivo no existe", () => {
    const sinArchivo = () => {
      throw new Error("ENOENT");
    };
    expect(() => tamanoDeArchivo("datos", "falta.csv", { stat: sinArchivo })).toThrow(
      /Archivo no encontrado: public\/datos\/falta\.csv/,
    );
  });
});
import { urlEmbebidaSlides } from "../src/lib/presentacion";

describe("formatoTamano", () => {
  it("expresa bytes, KB y MB con coma decimal", () => {
    expect(formatoTamano(0)).toBe("0 B");
    expect(formatoTamano(512)).toBe("512 B");
    expect(formatoTamano(2048)).toBe("2 KB");
    expect(formatoTamano(1536)).toBe("1,5 KB");
    expect(formatoTamano(1.5 * 1024 * 1024)).toBe("1,5 MB");
  });
});

describe("urlEmbebidaSlides", () => {
  it("convierte el enlace publicado (/pub) en el de incrustación y conserva sus parámetros", () => {
    expect(urlEmbebidaSlides("https://docs.google.com/presentation/d/e/ABC/pub?start=false&loop=false")).toBe(
      "https://docs.google.com/presentation/d/e/ABC/embed?start=false&loop=false",
    );
  });

  it("convierte un enlace de edición en el de incrustación sin parámetros", () => {
    expect(urlEmbebidaSlides("https://docs.google.com/presentation/d/ID/edit?usp=sharing")).toBe(
      "https://docs.google.com/presentation/d/ID/embed",
    );
  });

  it("deja igual un enlace que ya es de incrustación", () => {
    const u = "https://docs.google.com/presentation/d/e/ABC/embed?start=false";
    expect(urlEmbebidaSlides(u)).toBe(u);
  });

  it("rechaza enlaces que no son de Google Slides", () => {
    expect(() => urlEmbebidaSlides("https://ejemplo.com/presentacion")).toThrow(/Google Slides/);
  });
});
