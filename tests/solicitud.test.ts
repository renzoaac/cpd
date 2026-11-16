import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import Solicitud from "../src/components/Solicitud.astro";
import { SITE } from "../src/config/site";

const solicitud = {
  titulo: "Acceso inmediato: base de datos y gráficos",
  texto: "Pide por WhatsApp la hoja de cálculo con la base de datos.",
  boton: "Pedir la base de datos por WhatsApp",
  mensaje: "Hola, vi la investigación sobre seguros de salud y quiero la base de datos & los gráficos.",
};

async function render(props: Record<string, unknown>) {
  return (await AstroContainer.create()).renderToString(Solicitud, { props });
}

describe("Solicitud", () => {
  it("muestra el título, el texto y el botón", async () => {
    const html = await render({ solicitud });
    expect(html).toContain("Acceso inmediato: base de datos y gráficos");
    expect(html).toContain("Pide por WhatsApp la hoja de cálculo con la base de datos.");
    expect(html).toContain("Pedir la base de datos por WhatsApp");
  });

  it("el botón lleva a tu WhatsApp con el mensaje de la publicación, codificado", async () => {
    const html = await render({ solicitud });
    const esperado = `https://wa.me/${SITE.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(solicitud.mensaje)}`;
    expect(html).toContain(`href="${esperado}"`);
    expect(html).toMatch(/class="[^"]*btn-wa[^"]*"/);
  });

  it("nunca muestra datos faltantes", async () => {
    expect(await render({ solicitud })).not.toMatch(/\bundefined\b|\bnull\b/);
  });
});
