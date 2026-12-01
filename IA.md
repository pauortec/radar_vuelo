# Declaración de uso de IA

Este archivo documenta el uso de inteligencia artificial durante el desarrollo del proyecto "Radar de Vuelos", trabajo práctico final de Programación VI.

## Herramienta utilizada

- **Claude Code** (Anthropic), mediante la terminal.

## Cómo se usó

Desde el inicio le pedí a la IA que actuara como tutor: que no escribiera código ni archivos del proyecto, que solo me explicara qué debía contener cada archivo (en palabras y listas) y por qué, para escribirlo yo misma. También la usé para verificar si lo que yo iba escribiendo estaba bien, revisando el código y probando la app en el navegador o el emulador. La única excepción fue cuando le pedí expresamente que escribiera un archivo completo (el PDF de evidencias, el `README.md` y este mismo `IA.md`), dejándolo anotado acá.

## Prompts principales

| N.º | Prompt (resumen) | Resultado y uso aplicado |
|---|---|---|
| 1 | "¿Dónde debo configurar `zone.js` en un proyecto Angular/Ionic para habilitar la detección de cambios?" | Me explicó qué es zone.js, por qué faltaba en el proyecto (no estaba en los polyfills) y qué archivo de configuración debía editar. Yo escribí el cambio. |
| 2 | "La app compila y carga, pero no se renderiza ningún texto, solo el fondo oscuro, ¿a qué se debe?" | Me ayudó a diagnosticar que era un problema del archivo de estilos (`variables.scss` / `global.scss`) y qué revisar. |
| 3 | "Al consumir la API desde el navegador en modo desarrollo, solo obtengo el estado de error con el botón Reintentar, ¿cuál es la causa?" | Me explicó que era el bloqueo de CORS del navegador al pedir datos a la API, y por qué la pantalla mostraba ese estado de error. |
| 4 | "¿Por qué conviene probar primero con datos de prueba (mock) antes de integrar el consumo real de la API?" | Me explicó la razón de probar primero con datos de prueba antes de conectar la API real. |
| 5 | "¿Cómo mejorar la jerarquía visual de la pestaña Estadísticas para que los números y estados se diferencien mejor?" (adjuntando una captura) | Me sugirió ideas de mejora visual en palabras (tamaños, espaciados, jerarquía); yo escribí el HTML/SCSS final. |
| 6 | "Ayudame a armar la estructura y el contenido del archivo `IA.md` de declaración de uso de IA" | Propuso la estructura (herramienta, prompts, distribución del desarrollo) y redactó un primer borrador, que fui corrigiendo. |
| 7 | "Generá el PDF de evidencias con mis capturas, usando una paleta blanco/celeste/azul oscuro, con un diseño distinto al de un compañero" (a lo largo de varios mensajes, puliendo el resultado) | La IA generó un script propio (no forma parte de la app) para maquetar `docs/evidencias-radar-de-vuelos.pdf` con mis capturas, y redactó los textos de portada y documentación técnica. |
| 8 | "Redactá el contenido completo del `README.md` a partir de la información real del proyecto (versiones, estructura, componentes)" | Redactó el contenido completo del `README.md`, a partir de la información real del proyecto (versiones, estructura de carpetas, componentes usados). |
| 9 | "En la pestaña Aerolíneas el marco de una tarjeta no entra completo en la pantalla, ¿cómo corrijo el margen/ancho en el estilo?" | Me indicó en qué regla del archivo `.scss` estaba el ancho/margen mal calculado y cómo ajustarlo; yo escribí la corrección en el código. |
| 10 | "Quiero cambiar la foto y el nombre que figura de la app en Android, ¿dónde se configura eso?" | Me indicó en qué archivos cambiar el nombre (`strings.xml`, `capacitor.config.ts`) y cómo generar el ícono nuevo con `@capacitor/assets` a partir de mi imagen. |
| 11 | "¿Cómo publico el `app-debug.apk` en una Release de GitHub para que el profesor lo descargue sin compilar?" | Me guió paso a paso dentro de la interfaz de GitHub (crear el tag, título, adjuntar el archivo y publicar); yo hice la publicación de la Release desde mi cuenta. |

## Contenido generado por la IA y usado directamente

- El texto completo del PDF `docs/evidencias-radar-de-vuelos.pdf` (portada, ficha técnica, páginas de documentación técnica y los textos descriptivos de cada captura de evidencia).
- El texto completo de `README.md`.
- La estructura y redacción de este archivo `IA.md`, a partir de ejemplos reales de prompts que yo fui dando durante la conversación.

## Distribución del desarrollo

| Archivo o carpeta | Origen | Detalle |
|---|---|---|
| `src/app/**` (páginas, componentes, servicios, modelos, utils) | Desarrollo propio | Escribí todo el código yo misma. La IA revisaba lo que yo escribía y me explicaba errores o conceptos cuando se lo pedía. |
| `src/theme/variables.scss`, `src/global.scss` | Desarrollo propio con consulta puntual | Pregunté qué debía contener el bloque `:root`, pero lo escribí yo en el archivo. |
| `android/`, `capacitor.config.ts` | Desarrollo propio con consulta puntual | Seguí la guía de comandos del profesor y las explicaciones de la IA; yo ejecuté los comandos y configuré la plataforma Android. |
| `docs/evidencias-radar-de-vuelos.pdf` | Generado por la IA | Armado completo por la IA (script y textos), a partir de mis capturas de pantalla reales. |
| `README.md` | Generado por la IA | Redactado completo por la IA a mi pedido. |
| `IA.md` | Generado por la IA | Redactado completo por la IA. |

## Trabajo realizado por mí

- Escribí todo el código de la aplicación: componentes standalone, páginas (Radar, Aerolíneas, Estadísticas), servicios (`VuelosService`, `FiltrosService`), modelos, utilidades y estilos.
- Resolví y apliqué las correcciones de los errores que fueron apareciendo (zone.js, CORS, detección de cambios con signals, etc.), guiada por las explicaciones de la IA.
- Tomé todas las capturas de pantalla usadas como evidencia.
- Elegí el ícono, el nombre de la app y las imágenes de splash screen.
- Configuré la plataforma Android y generé el APK siguiendo la guía paso a paso.
- Hice todos los commits del repositorio y el push al repositorio remoto.
- Publiqué la Release `v1.0.0` en GitHub con el `app-debug.apk`, desde mi propia cuenta.
