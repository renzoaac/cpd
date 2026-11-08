import { getCollection } from "astro:content";
import type { MaterialItem } from "./schemas";
import type { Item } from "./selectors";

/** Todo el material publicado, con su id (carpeta-curso/archivo). */
export async function materialItems(): Promise<MaterialItem[]> {
  return (await getCollection("material")).map((e) => ({ ...e.data, id: e.id }));
}

/** Une servicios y material en una sola lista de `Item` para Novedades y Destacados. */
export async function todasLasEntradas(): Promise<Item[]> {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const servicios = await getCollection("servicios");
  const material = await getCollection("material");

  return [
    ...servicios.map((e) => ({
      titulo: e.data.titulo,
      href: `${base}/servicios/${e.id}/`,
      tipo: "servicio" as const,
      fecha: e.data.fecha,
      destacado: e.data.destacado,
      resumen: e.data.resumen,
    })),
    ...material.map((e) => ({
      titulo: e.data.titulo,
      href: `${base}/material/${e.id}/`,
      tipo: e.data.tipo,
      fecha: e.data.fecha,
      destacado: e.data.destacado,
      resumen: e.data.resumen,
    })),
  ];
}
