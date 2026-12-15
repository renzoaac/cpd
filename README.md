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

### Versión en inglés

El contenido se escribe en español y `public/en.json` guarda la traducción de cada texto (clave: el texto exacto en español). Al publicar algo nuevo o cambiar un texto hay que actualizar ese archivo: `npm test` lista lo que falte. El código y las referencias (`class="refs"`) no se traducen.

### Un curso (selector del inicio)

Los cursos están en `src/config/cursos.ts`: nombre, horas, objetivo, temario, mini reto y mensaje de WhatsApp. Cada uno crea su página en `/cursos/<slug>/`. Las horas de los módulos deben sumar la duración total (15 a 24 horas); una prueba lo comprueba.

### Un material de clase
Archivo: `src/content/material/<curso>/<archivo>.mdx`, donde `<curso>` es el nombre del curso en minúsculas, sin acentos y con guiones (`Econometría I` → `econometria-i`). Si la carpeta no coincide, la compilación falla con un mensaje claro.

```mdx
---
titulo: "Regresión lineal: clase 1"
curso: "Econometría I"
tema: "Regresión lineal"
tipo: "clase"            # clase | script | dashboard | aviso (aviso de curso) | guia
fecha: 2026-11-15
destacado: false
orden: 1                 # opcional
programas: []            # igual que en servicios
---
Texto de la clase.
```

### Una reflexión o investigación
Archivo: `src/content/investigacion/<nombre>.mdx`. Solo `titulo`, `resumen`, `fecha` y `tipo` son obligatorios; todo lo demás es opcional y aparece en la ficha solo si existe.

```mdx
---
titulo: "Título de la reflexión"
resumen: "Una o dos líneas."
fecha: 2026-11-20
tipo: "reflexion"         # reflexion | investigacion
destacado: false
etiquetas: ["salarios", "datos de panel"]   # opcional; para buscar en el panel Explorar
programas:               # opcional; código en pestañas
  - { programa: "R", archivo: "mi-tema/analisis.R" }
looker:                  # opcional; dashboard
  url: "https://lookerstudio.google.com/embed/reporting/..."
presentacion:            # opcional; una de estas tres formas
  formato: "slides"      # Google Slides: Archivo → Compartir → Publicar en la web
  url: "https://docs.google.com/presentation/d/e/.../pub"
  # formato: "pdf" o "pptx" + archivo: "mi-charla.pdf"   (en public/presentaciones/)
datos:                   # opcional; CSV o Excel en public/datos/
  - { archivo: "mi-tema/base.csv", titulo: "Base de salarios", fuente: "INEI" }
---
Texto en Markdown.
```

Todo lo que está en `public/` y en el repositorio es público: no subas datos con información personal ni que no tengas derecho a compartir. Un archivo de datos o de presentación que no exista hace fallar la compilación con un mensaje claro.

### El panel "Explorar" del inicio
Muestra todo el contenido (servicios, material e investigación) con búsqueda y filtros por tipo, herramienta y recurso. Se arma solo con lo que publiques: solo aparecen los filtros que existen. `etiquetas` (en servicios, material e investigación) ayuda a encontrar por tema.

### El gancho (solo en Destacados)
Cualquier servicio, material o investigación puede llevar `gancho: "Frase de hasta 140 caracteres"`. Se muestra únicamente en la lista **Destacados** del Inicio, debajo del título, y solo si la entrada tiene `destacado: true`. No aparece en Novedades, en Explorar, en las listas ni en la página de la publicación.

### Lo que sale solo
- **Novedades** (inicio): las 5 entradas más recientes por `fecha`.
- **Destacados** (inicio): hasta 5 con `destacado: true`.

### Datos del sitio
`src/config/site.ts`: número de WhatsApp, título y bajada del inicio, foto, biografía, año de inicio (para calcular los años de experiencia) y enlaces. Mientras alguno diga `PENDIENTE` (o `null`), `npm run build:prod` falla a propósito, para no publicar la página incompleta.

## Publicación (GitHub Pages)

El flujo `.github/workflows/deploy.yml` prueba, compila con `build:prod` y publica cuando se sube a la rama `main`. En GitHub, en *Settings → Pages* la fuente debe ser **GitHub Actions**, y en *Settings → Secrets and variables → Actions → Variables* se definen:

- `SITE_URL`: la dirección pública, por ejemplo `https://usuario.github.io` (o tu dominio propio).
- `BASE_PATH`: `/nombre-del-repositorio` si se publica en `usuario.github.io/nombre-del-repositorio`; `/` con dominio propio.

### Bloque de acceso por WhatsApp (solicitud)
Una investigación puede mostrar, arriba de todo y antes del resumen, un recuadro con un botón que abre tu WhatsApp con un mensaje ya escrito. Sirve para ofrecer materiales (por ejemplo, una hoja de cálculo) sin publicarlos en la página:

```yaml
solicitud:
  titulo: "Acceso inmediato: base de datos y gráficos"
  texto: "Frase que explica qué se ofrece."
  boton: "Pedir la base de datos por WhatsApp"
  mensaje: "Mensaje que llegará escrito a tu WhatsApp."
```

Los archivos que se entregan por WhatsApp no se suben al repositorio.
