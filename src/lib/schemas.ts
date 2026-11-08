import { z } from "astro/zod";

export const PROGRAMAS = ["R", "Stata", "Python", "Looker Studio", "Otro"] as const;
export type Programa = (typeof PROGRAMAS)[number];

const programaArchivo = z.object({
  programa: z.enum(PROGRAMAS),
  /** Ruta relativa a src/code/, p. ej. "precios/analisis.R". */
  archivo: z.string(),
});

const looker = z.object({
  url: z.url(),
  captura: z.string().optional(),
});

export const servicioSchema = z.object({
  titulo: z.string(),
  resumen: z.string(),
  fecha: z.coerce.date(),
  destacado: z.boolean().default(false),
  orden: z.number().optional(),
  programas: z.array(programaArchivo).default([]),
  looker: looker.optional(),
});

export const materialSchema = z.object({
  titulo: z.string(),
  curso: z.string(),
  tema: z.string(),
  tipo: z.enum(["clase", "script", "dashboard", "aviso"]),
  fecha: z.coerce.date(),
  destacado: z.boolean().default(false),
  orden: z.number().optional(),
  resumen: z.string().optional(),
  programas: z.array(programaArchivo).default([]),
  looker: looker.optional(),
});

export type ServicioData = z.infer<typeof servicioSchema>;
/** `id` es la ruta de la entrada, p. ej. "econometria-i/regresion-lineal". */
export type MaterialItem = z.infer<typeof materialSchema> & { id: string };
