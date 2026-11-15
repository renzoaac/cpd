import { getCollection } from "astro:content";
import { derivarRecursos } from "./filtro";
import type { MaterialItem } from "./schemas";
import type { Item } from "./selectors";

/** Todo el material publicado, con su id (carpeta-curso/archivo). */
export async function materialItems(): Promise<MaterialItem[]> {
  return (await getCollection("material")).map((e) => ({ ...e.data, id: e.id }));
}

/** Une servicios, material e investigación en una sola lista de `Item` para Novedades, Destacados y Explorar. */
export async function todasLasEntradas(): Promise<Item[]> {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const [servicios, material, investigacion] = await Promise.all([
    getCollection("servicios"),
    getCollection("material"),
    getCollection("investigacion"),
  ]);

  return [
    ...servicios.map((e) => ({
      titulo: e.data.titulo,
      href: `${base}/servicios/${e.id}/`,
      tipo: "servicio" as const,
      fecha: e.data.fecha,
      destacado: e.data.destacado,
      resumen: e.data.resumen,
      gancho: e.data.gancho,
      etiquetas: e.data.etiquetas,
      ...derivarRecursos(e.data),
    })),
    ...material.map((e) => ({
      titulo: e.data.titulo,
      href: `${base}/material/${e.id}/`,
      tipo: e.data.tipo,
      fecha: e.data.fecha,
      destacado: e.data.destacado,
      resumen: e.data.resumen,
      gancho: e.data.gancho,
      etiquetas: e.data.etiquetas,
      ...derivarRecursos(e.data),
    })),
    ...investigacion.map((e) => ({
      titulo: e.data.titulo,
      href: `${base}/investigacion/${e.id}/`,
      tipo: e.data.tipo,
      fecha: e.data.fecha,
      destacado: e.data.destacado,
      resumen: e.data.resumen,
      gancho: e.data.gancho,
      etiquetas: e.data.etiquetas,
      ...derivarRecursos(e.data),
    })),
  ];
}
