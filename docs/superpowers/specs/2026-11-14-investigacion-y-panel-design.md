# Sección "Investigación" y panel explorador — Diseño (adenda al diseño del sitio)

Fecha: 2026-11-14 · Estado: aprobado por el docente en conversación ("Sigamos con el A, implementalo") · Amplía `2026-11-07-sitio-cdp-design.md`.

## Intención
El docente quiere publicar resúmenes de sus **reflexiones e investigaciones** y que los visitantes accedan a los **recursos empleados**; a veces será solo una reflexión rápida con datos y código. Además, un **panel interactivo en el Inicio** para llegar al contenido que más interese, sin importar su categoría.

## Cambios respecto al diseño original
- El menú pasa de 4 a **5 opciones**: **Inicio · Servicios · Investigación · Material · Contacto** (sustituye la restricción "exactamente 4").
- Se añade la colección `investigacion` (reflexiones e investigaciones juntas).
- El Inicio gana un panel **Explorar** con búsqueda y filtros (opción A elegida entre tres).

## Ficha de investigación (flexible)
- Obligatorios: `titulo`, `fecha`, `resumen`, `tipo` (`reflexion` | `investigacion`). Todo lo demás es opcional: una reflexión puede llevar solo texto, datos y código.
- Recursos opcionales, mostrados solo si existen: **código** (pestañas R / Stata / Python, ya existente), **dashboard** de Looker Studio (ya existente), **presentación** y **datos**.
- **Presentación:** Google Slides incrustada (publicada en la web) con enlace de respaldo; si es PDF, incrustado y descargable; si es PowerPoint, solo descarga.
- **Datos:** CSV o Excel que sube el docente, en `public/datos/<carpeta>/`; se muestran como descarga con nombre, tamaño y fuente. Un archivo referido que no existe hace fallar la compilación con un mensaje claro.
- Cada ficha termina con el botón de WhatsApp.
- Campo opcional `etiquetas` (texto libre) en servicios, material e investigación, para buscar y filtrar por tema.

## Panel Explorar (opción A)
- Búsqueda de texto (título, resumen, etiquetas; sin distinguir mayúsculas ni acentos; todas las palabras deben coincidir) y chips de filtro: **Tipo**, **Herramienta** (R, Stata, Python, Looker Studio, Otro) y **Recurso** (Código, Presentación, Dashboard, Datos). Dentro de un grupo, los chips se suman (O); entre grupos, se combinan (Y).
- Solo se muestran chips de valores que existan en el contenido publicado.
- Todas las tarjetas se generan al compilar con el mismo componente `Tarjeta`; un script pequeño solo muestra u oculta las que coinciden. Sin JavaScript se ve la lista completa. Sin contenido, el panel dice "Próximamente".
- Sin animaciones, sin librerías de terceros, sin servidor.
- Novedades y Destacados incluyen también las entradas de Investigación.

## No objetivos
- Sin búsqueda de texto completo del cuerpo de los textos (posible mejora con Pagefind si el contenido crece a cientos de entradas).
- Sin límite ni paginación del panel por ahora: con muchas entradas habrá que paginar.
- No se sube contenido de ejemplo: todo ejemplo debe ser del docente y público.

## Calls míos (el docente puede corregirlos)
- Orden del menú, etiquetas "Reflexión"/"Investigación", y chips visibles solo si hay contenido.
- Los datos se sirven como archivos estáticos; no se previsualizan en la página.
