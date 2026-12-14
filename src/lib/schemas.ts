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

/** Google Slides por enlace; PDF y PowerPoint por nombre de archivo dentro de public/presentaciones/. */
const presentacion = z.discriminatedUnion("formato", [
  z.object({ formato: z.literal("slides"), url: z.url() }),
  z.object({ formato: z.literal("pdf"), archivo: z.string() }),
  z.object({ formato: z.literal("pptx"), archivo: z.string() }),
]);

/** CSV o Excel dentro de public/datos/. */
const dato = z.object({ archivo: z.string(), titulo: z.string(), fuente: z.string().optional() });

const etiquetas = z.array(z.string()).default([]);

/** Frase que solo se muestra en la lista Destacados del Inicio. */
const gancho = z.string().max(140).optional();

/** Bloque destacado al inicio de la ficha que lleva a tu WhatsApp con un mensaje ya escrito. */
const solicitud = z.object({
  titulo: z.string(),
  texto: z.string(),
  boton: z.string(),
  mensaje: z.string(),
});

export const investigacionSchema = z.object({
  gancho,
  solicitud: solicitud.optional(),
  titulo: z.string(),
  resumen: z.string(),
  fecha: z.coerce.date(),
  tipo: z.enum(["reflexion", "investigacion"]),
  destacado: z.boolean().default(false),
  etiquetas,
  programas: z.array(programaArchivo).default([]),
  looker: looker.optional(),
  presentacion: presentacion.optional(),
  datos: z.array(dato).default([]),
});

export const servicioSchema = z.object({
  gancho,
  etiquetas,
  titulo: z.string(),
  resumen: z.string(),
  fecha: z.coerce.date(),
  destacado: z.boolean().default(false),
  orden: z.number().optional(),
  programas: z.array(programaArchivo).default([]),
  looker: looker.optional(),
});

export const materialSchema = z.object({
  /** Archivo .ipynb dentro de src/notebooks/. */
  notebook: z.string().optional(),
  solicitud: solicitud.optional(),
  /** Publicaciones que continúan: nombre de la serie y número de parte. */
  serie: z.string().optional(),
  parte: z.number().int().positive().optional(),
  gancho,
  etiquetas,
  titulo: z.string(),
  curso: z.string(),
  tema: z.string(),
  tipo: z.enum(["clase", "script", "dashboard", "aviso", "guia"]),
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
