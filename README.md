# Sitio web de Comunidad para el Desarrollo (CDP)

Sitio estático hecho con [Astro](https://astro.build). Diseño: `docs/superpowers/specs/2026-11-07-sitio-cdp-design.md`.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Abre el sitio en local (http://localhost:4321) para revisarlo |
| `npm test` | Ejecuta todas las pruebas (incluye compilar el sitio) |
| `npm run build` | Compila el sitio en `dist/` |
| `npm run build:prod` | Igual, pero **falla si falta algún dato real** en `src/config/site.ts` |

## Cómo se actualiza

El docente pide la actualización a Claude (cada 1 o 2 semanas). Claude crea o edita estos archivos:

### Un servicio-tema (vitrina)
Archivo: `src/content/servicios/<tema>.mdx`

```mdx
---
titulo: "Análisis de precios de ..."
resumen: "Una frase sobre qué se resuelve."
fecha: 2026-11-15
destacado: true          # true = aparece en "Destacados" del inicio
orden: 1                 # opcional; menor = primero
programas:               # una entrada por programa; si hay una sola, no se muestran pestañas
  - { programa: "R", archivo: "precios/analisis.R" }
  - { programa: "Stata", archivo: "precios/analisis.do" }
looker:                  # opcional
  url: "https://lookerstudio.google.com/embed/reporting/..."
  captura: "/capturas/precios.png"   # opcional; imagen de respaldo en public/capturas/
---
## Planteamiento
Texto en Markdown: datos, modelo, resultados, interpretación.
```

El código va en `src/code/` (por ejemplo `src/code/precios/analisis.R`). Programas permitidos: `R`, `Stata`, `Python`, `Looker Studio`, `Otro`.

### Un material de clase
Archivo: `src/content/material/<curso>/<archivo>.mdx`, donde `<curso>` es el nombre del curso en minúsculas, sin acentos y con guiones (`Econometría I` → `econometria-i`). Si la carpeta no coincide, la compilación falla con un mensaje claro.

```mdx
---
titulo: "Regresión lineal: clase 1"
curso: "Econometría I"
tema: "Regresión lineal"
tipo: "clase"            # clase | script | dashboard | aviso (aviso de curso)
fecha: 2026-11-15
destacado: false
orden: 1                 # opcional
programas: []            # igual que en servicios
---
Texto de la clase.
```

### Lo que sale solo
- **Novedades** (inicio): las 5 entradas más recientes por `fecha`.
- **Destacados** (inicio): hasta 5 con `destacado: true`.

### Datos del sitio
`src/config/site.ts`: número de WhatsApp, título y bajada del inicio, foto, biografía, año de inicio (para calcular los años de experiencia) y enlaces. Mientras alguno diga `PENDIENTE` (o `null`), `npm run build:prod` falla a propósito, para no publicar la página incompleta.

## Publicación (GitHub Pages)

El flujo `.github/workflows/deploy.yml` prueba, compila con `build:prod` y publica cuando se sube a la rama `main`. En GitHub, en *Settings → Pages* la fuente debe ser **GitHub Actions**, y en *Settings → Secrets and variables → Actions → Variables* se definen:

- `SITE_URL`: la dirección pública, por ejemplo `https://usuario.github.io` (o tu dominio propio).
- `BASE_PATH`: `/nombre-del-repositorio` si se publica en `usuario.github.io/nombre-del-repositorio`; `/` con dominio propio.
