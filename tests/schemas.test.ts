import { describe, expect, it } from "vitest";
import { investigacionSchema, materialSchema, servicioSchema } from "../src/lib/schemas";

const invBase = { titulo: "Reflexión rápida", resumen: "Una idea", fecha: "2026-11-10", tipo: "reflexion" };

describe("investigacionSchema", () => {
  it("solo exige título, resumen, fecha y tipo; el resto es opcional", () => {
    const r = investigacionSchema.parse(invBase);
    expect(r.etiquetas).toEqual([]);
    expect(r.programas).toEqual([]);
    expect(r.datos).toEqual([]);
    expect(r.destacado).toBe(false);
    expect(r.presentacion).toBeUndefined();
  });

  it("acepta reflexión e investigación y rechaza otros tipos", () => {
    expect(investigacionSchema.safeParse({ ...invBase, tipo: "investigacion" }).success).toBe(true);
    expect(investigacionSchema.safeParse({ ...invBase, tipo: "articulo" }).success).toBe(false);
  });

  it("acepta una presentación de Google Slides con URL y exige URL válida", () => {
    const slides = { formato: "slides", url: "https://docs.google.com/presentation/d/e/X/pub" };
    expect(investigacionSchema.safeParse({ ...invBase, presentacion: slides }).success).toBe(true);
    expect(investigacionSchema.safeParse({ ...invBase, presentacion: { formato: "slides", url: "no" } }).success).toBe(false);
  });

  it("acepta PDF y PowerPoint por nombre de archivo", () => {
    for (const formato of ["pdf", "pptx"]) {
      const r = investigacionSchema.safeParse({ ...invBase, presentacion: { formato, archivo: "mi-charla/x" } });
      expect(r.success, formato).toBe(true);
    }
  });

  it("acepta datos con archivo, título y fuente opcional, y exige el archivo", () => {
    const ok = investigacionSchema.safeParse({ ...invBase, datos: [{ archivo: "t/a.csv", titulo: "Base", fuente: "INEI" }] });
    expect(ok.success).toBe(true);
    expect(investigacionSchema.safeParse({ ...invBase, datos: [{ titulo: "Base" }] }).success).toBe(false);
  });
});

describe("etiquetas en servicios y material", () => {
  it("son opcionales y por defecto vacías", () => {
    expect(servicioSchema.parse({ titulo: "T", resumen: "R", fecha: "2026-11-01" }).etiquetas).toEqual([]);
    const m = materialSchema.parse({ titulo: "C", curso: "X", tema: "Y", tipo: "clase", fecha: "2026-11-01" });
    expect(m.etiquetas).toEqual([]);
  });
});

const servicioBase = { titulo: "Tema", resumen: "Resumen", fecha: "2026-11-01" };
const materialBase = { titulo: "Clase 1", curso: "Econometría I", tema: "Regresión", tipo: "clase", fecha: "2026-11-01" };

describe("servicioSchema", () => {
  it("acepta un servicio válido y rellena los valores por defecto", () => {
    const r = servicioSchema.parse(servicioBase);
    expect(r.destacado).toBe(false);
    expect(r.programas).toEqual([]);
    expect(r.fecha).toBeInstanceOf(Date);
  });

  it("rechaza un servicio sin título", () => {
    expect(servicioSchema.safeParse({ resumen: "x", fecha: "2026-11-01" }).success).toBe(false);
  });

  it("rechaza un programa fuera de la lista", () => {
    const r = servicioSchema.safeParse({ ...servicioBase, programas: [{ programa: "Excel", archivo: "a.R" }] });
    expect(r.success).toBe(false);
  });

  it("acepta los cinco programas permitidos", () => {
    for (const programa of ["R", "Stata", "Python", "Looker Studio", "Otro"]) {
      const r = servicioSchema.safeParse({ ...servicioBase, programas: [{ programa, archivo: "a/b.txt" }] });
      expect(r.success, programa).toBe(true);
    }
  });

  it("rechaza un looker.url que no es una URL", () => {
    const r = servicioSchema.safeParse({ ...servicioBase, looker: { url: "no-es-url" } });
    expect(r.success).toBe(false);
  });

  it("acepta un looker con URL y captura opcional", () => {
    const r = servicioSchema.safeParse({ ...servicioBase, looker: { url: "https://lookerstudio.google.com/embed/reporting/abc" } });
    expect(r.success).toBe(true);
  });
});

describe("materialSchema", () => {
  it("acepta clase, script, dashboard, aviso de curso y guía", () => {
    for (const tipo of ["clase", "script", "dashboard", "aviso", "guia"]) {
      expect(materialSchema.safeParse({ ...materialBase, tipo }).success, tipo).toBe(true);
    }
  });

  it("rechaza un tipo desconocido", () => {
    expect(materialSchema.safeParse({ ...materialBase, tipo: "video" }).success).toBe(false);
  });

  it("exige curso y tema", () => {
    const { curso, ...sinCurso } = materialBase;
    expect(materialSchema.safeParse(sinCurso).success).toBe(false);
  });
});

describe("gancho", () => {
  const larga = "x".repeat(141);

  it("es opcional y acepta hasta 140 caracteres en las tres colecciones", () => {
    const ok = "x".repeat(140);
    expect(servicioSchema.safeParse({ titulo: "T", resumen: "R", fecha: "2026-11-01", gancho: ok }).success).toBe(true);
    expect(materialSchema.safeParse({ titulo: "C", curso: "X", tema: "Y", tipo: "clase", fecha: "2026-11-01", gancho: ok }).success).toBe(true);
    expect(investigacionSchema.safeParse({ titulo: "I", resumen: "R", fecha: "2026-11-10", tipo: "reflexion", gancho: ok }).success).toBe(true);
    expect(investigacionSchema.parse({ titulo: "I", resumen: "R", fecha: "2026-11-10", tipo: "reflexion" }).gancho).toBeUndefined();
  });

  it("rechaza un gancho de más de 140 caracteres", () => {
    expect(servicioSchema.safeParse({ titulo: "T", resumen: "R", fecha: "2026-11-01", gancho: larga }).success).toBe(false);
    expect(materialSchema.safeParse({ titulo: "C", curso: "X", tema: "Y", tipo: "clase", fecha: "2026-11-01", gancho: larga }).success).toBe(false);
    expect(investigacionSchema.safeParse({ titulo: "I", resumen: "R", fecha: "2026-11-10", tipo: "reflexion", gancho: larga }).success).toBe(false);
  });
});

describe("solicitud (bloque de acceso por WhatsApp)", () => {
  const base = { titulo: "I", resumen: "R", fecha: "2026-11-10", tipo: "investigacion" };
  const solicitud = {
    titulo: "Acceso inmediato",
    texto: "Pide la base de datos.",
    boton: "Pedir por WhatsApp",
    mensaje: "Hola, quiero la base de datos.",
  };

  it("es opcional", () => {
    expect(investigacionSchema.parse(base).solicitud).toBeUndefined();
  });

  it("acepta título, texto, botón y mensaje", () => {
    expect(investigacionSchema.parse({ ...base, solicitud }).solicitud).toEqual(solicitud);
  });

  it("exige todos sus campos", () => {
    for (const campo of ["titulo", "texto", "boton", "mensaje"]) {
      const { [campo]: _omitido, ...incompleta } = solicitud as Record<string, string>;
      expect(investigacionSchema.safeParse({ ...base, solicitud: incompleta }).success, campo).toBe(false);
    }
  });
});

describe("solicitud en material", () => {
  it("las clases pueden llevar su propio mensaje de WhatsApp", () => {
    const solicitud = { titulo: "T", texto: "X", boton: "B", mensaje: "Vengo de la clase" };
    const m = materialSchema.parse({ titulo: "C", curso: "X", tema: "Y", tipo: "clase", fecha: "2026-11-01", solicitud });
    expect(m.solicitud).toEqual(solicitud);
  });
});
