# Sitio web de Comunidad para el Desarrollo (CDP) — Diseño

Fecha: 2026-11-07 · Estado: borrador para aprobación

## Intención y por qué

El docente (Renzo Alvarez) dicta en la universidad, tiene amplia experiencia enseñando y ha asesorado a muchos clientes. Hasta ahora los clientes llegaron por referidos o por sus videos de YouTube (canal @cpdperu). Quiere dar el paso a un enfoque más profesional con un canal propio: una página corta pero de impacto, que haga ver a alumnos y clientes la seriedad del docente.

La página cumple tres funciones:
1. **Confirmar la confianza** de quien ya llega recomendado (referidos y YouTube).
2. **Vitrina de trabajo**: demostrar con ejemplos propios que domina R, Python, Stata y Looker Studio.
3. **Apoyo a sus clases**: alojar el material de enseñanza.

La marca es **Comunidad para el Desarrollo (CDP)**, no una web personal. El docente aparece como cabeza de la comunidad.

## Quién llega y qué pide

- Mayoría: tesistas (pregrado, maestría) que piden primero **asesoría de modelado de datos y estimación econométrica**.
- También piden tareas puntuales, sobre todo **procesamiento de datos**.
- Alumnos de la universidad y de sus cursos usan el material.

## Objetivos

- Que un visitante entienda en pocos segundos qué ofrece CDP y cómo contactar.
- Que el contacto por WhatsApp sea de un clic y **esté siempre a la vista en todas las páginas**: botón flotante fijo (visible al desplazarse, sin tapar el contenido en móvil) además del botón del inicio. Es lo más importante para el docente: el material novedoso es el gancho para que el visitante lo contacte.
- Que el material público sea una **selección estratégica** del docente, pensada para invitar a contactarlo, y no un archivo completo de sus clases.
- Que se perciba serio, sobrio y profesional.
- Que sea fácil de actualizar cada 1–2 semanas (lo hace Claude a pedido del docente).

## No objetivos

- Sin panel de edición ni cuentas de usuario: el docente no edita solo.
- Sin tienda, pagos en línea ni login.
- Sin contador de visitas ni "más visitados" automático (ver Inicio → Destacados).
- Sin usar trabajos ni datos de clientes anteriores.

## Anti-objetivos (sería un fracaso aunque funcione)

- Página recargada, con muchas animaciones o demasiados botones.
- Aspecto de "curso barato".
- Que el visitante se confunda sobre dónde hacer clic.

## Estilo (decidido por el docente)

Base: **maqueta C "laboratorio de datos"**, más ordenada: fondo claro, tarjetas simples, bloques de código, tipografía sans-serif, acento sobrio. Referencias que le gustan: tutoriales con numeración y sin decoración (carlos-mendez.org) y sitios educativos limpios. **Sin animaciones.** Logos disponibles en la carpeta del proyecto (isotipo y logo completo, en blanco y negro). La maqueta de referencia está en `docs/superpowers/mockups/propuestas.html` (la opción C; incluye copias de los logos). Todos los textos allí son provisionales. Los logos originales están en la raíz de la carpeta del proyecto: `LOGO_2.png` (isotipo), `CPD-LOGO-FINAL-06.jpg` (logo completo negro sobre blanco), `CPD-LOGO-FINAL-05.png` (blanco sobre negro, 9067 px) y `CPD-LOGO-FINAL-02.jpg`. No hay SVG; el constructor puede vectorizarlos o usarlos optimizados.

## Estructura

Menú con solo 4 opciones: **Inicio · Servicios · Material · Contacto**.

### Inicio
- Frase principal y un único botón: Escribir por WhatsApp.
- **Novedades**: lo más reciente publicado (1 destacado grande + 4 tarjetas: clase nueva, script, dashboard, aviso de curso). Se llena con lo que se publique.
- **Destacados**: 5 elementos que el docente elige en cada actualización. (Propuesta del builder/diseño, no pedido literal: sustituye el "top 5 más visitados", que exigiría analítica.)
- **Línea de confianza**: docente universitario, años de experiencia, enlace a YouTube.

### Servicios (la vitrina)
- Organizados por **tema específico** (ej.: "Análisis de precios de …"). Cada tema muestra el análisis completo: planteamiento, datos, modelo, resultados, interpretación y código.
- El código aparece en **pestañas por programa** (R / Stata / Python / otro) cuando el mismo análisis está resuelto en varios; si el tema se aplica solo a un programa, muestra uno.
- Orden de importancia: asesoría de modelado y estimación (principal) → procesamiento de datos → cursos.
- Todos los ejemplos son **propios**; los dashboards de Looker Studio se incrustan.
- Incluye una breve presentación del docente (reemplaza el botón "Sobre el profesor").

### Material (para sus clases)
- Jerarquía **Curso → Tema → clase / script / dashboard**.

### Contacto
- WhatsApp (enlace directo con mensaje precargado, ej. "Hola, vengo de la página de CDP y quiero una asesoría"), YouTube (https://www.youtube.com/@cpdperu) y LinkedIn (https://www.linkedin.com/in/renzoaac/).

## Enfoques considerados

1. **HTML a mano**: simple, pero cada tema nuevo exige editar páginas completas y armar listados a mano; poco práctico con actualizaciones cada 1–2 semanas.
2. **Generador de sitio estático (Astro) con cada curso/tema/servicio en un archivo de texto** — *elegido (recomendación aceptada por el docente)*. Menús, filtros, Novedades y pestañas por programa se generan solos. Rápido, sin base de datos, hosting gratuito, compatible con dominio propio.
3. **WordPress o similar**: el docente podría editar solo, pero no lo necesita; más pesado, requiere mantenimiento de seguridad y cuesta más lograr el estilo sobrio.

## Decisiones técnicas (mías, no del docente)

- Astro, contenido en archivos Markdown/MDX, sin framework de interfaz pesado.
- Hosting estático gratuito (Cloudflare Pages o GitHub Pages) con opción de dominio propio.
- WhatsApp vía enlace `wa.me` con mensaje precargado.
- Dashboards de Looker Studio por iframe.
- Node.js LTS ya instalado en el equipo del docente.
- Adaptable a móvil (la mayoría de alumnos entra desde el celular).

## Restricciones

- El docente actualiza pidiéndolo a Claude cada 1–2 semanas; no edita código.
- Aún no existen videos propios para la página (se enlaza al canal de YouTube).
- **Todo el material publicado es público**, sin acceso restringido (decidido por el docente, que escoge qué subir).
- **Publicación:** el docente tiene cuenta de GitHub, por lo que se publica con GitHub Pages (dueño de la cuenta: el docente). La primera entrega es la página funcionando en local; el despliegue en línea se hace después con los datos reales.
- Cada publicación que haga Claude en nombre del docente (subir al repositorio, desplegar) requerirá su aprobación en el momento.
- La carpeta del proyecto no es un repositorio git.

## Pendiente de datos del docente (placeholders hasta entonces)

(El docente indicó que ya tiene WhatsApp, foto y el resto; falta que los entregue.) Número de WhatsApp, foto, breve biografía y años de experiencia, frase principal, nombre del dominio (si desea uno), lista inicial de cursos/temas/servicios y los primeros ejemplos propios a publicar.

## Calls tomadas tras la revisión (mías; el docente puede corregirlas)

- **Primera entrega:** sitio completo compilado y visible en local, con contenido provisional. El despliegue en línea se hace después, cuando haya datos reales.
- **Contenido provisional:** textos "Próximamente" y estructura visible; **no se inventan ejemplos de econometría**. El número de WhatsApp provisional debe impedir la publicación: la compilación para producción falla mientras queden marcadores provisionales (número, foto, frase).
- **Modelo de contenido:** cada Servicio-tema y cada Material es un archivo Markdown/MDX con fecha y un campo "destacado" (sí/no). **Novedades** se deriva de la fecha; **Destacados** de ese campo. El código vive en archivos separados (`.R`, `.do`, `.py`) importados en las pestañas; opcionalmente con enlace de descarga. Si el resaltado de sintaxis de Stata es débil, se muestra como texto plano con formato.
- **Looker Studio:** cada dashboard se incrusta con un enlace de respaldo y una captura, porque el iframe puede fallar si el informe no es público o en móviles lentos.
- **Años de experiencia:** se calcula a partir de un año de inicio configurable, para que no quede desactualizado.
- **Idioma y URL:** solo español. La URL base del sitio es configurable (dominio propio después).

## Dejado al constructor

Elección de tipografía exacta y acento de color dentro del estilo C, nombres de rutas, estructura interna de carpetas, componentes de pestañas y tarjetas, accesibilidad y SEO básicos.
