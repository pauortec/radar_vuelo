# Radar de Vuelos

Mirá en tiempo real los aviones que están volando cerca de una ciudad elegida.

Radar de Vuelos es una aplicación desarrollada con Ionic y Angular que muestra, con datos reales obtenidos de una API pública, los aviones que están en el aire (o en tierra) dentro de un radio elegido alrededor de una zona. Permite ver el detalle de cada avión, agruparlos por aerolínea y consultar estadísticas del tráfico aéreo de la zona. Está empaquetada como aplicación nativa de Android mediante Capacitor.

El proyecto fue desarrollado como trabajo práctico final de la materia Programación VI.

**Universidad del Norte** — Ingeniería en Informática — 4to año, 8vo semestre, turno noche

**Docente:** Richard Núñez

**Fecha de entrega:** 2 de diciembre de 2026

## Autora

- Paula Regina Ortega Cardozo.

## Funcionalidades

### Radar

- Mapa tipo radar (dibujado en SVG) con los aviones reales de la zona elegida.
- Panel de filtros: Zona, Radio de búsqueda (en km) y Altura (Todos/Altos/Medios/Bajos).
- Ficha con el detalle del avión seleccionado: estado, matrícula, altura, velocidad, rumbo, variación vertical, distancia al centro y código transpondedor.
- Botón Actualizar para volver a pedir los datos a la API.

### Aerolíneas

- Agrupa los mismos vuelos por código de aerolínea, en paneles que se abren y cierran.
- Los vuelos que no coinciden con ninguna aerolínea conocida se agrupan como "Vuelo privado".
- Ordenados de mayor a menor cantidad de aviones.

### Estadísticas

- Resumen numérico: cantidad de aviones en el aire, altura promedio y velocidad máxima de la zona.
- Cuántos aviones suben, bajan, vuelan parejo o están en tierra.
- Reparto de los aviones en tres grupos según su altura (Altos/Medios/Bajos), con barras de progreso y porcentajes.
- Modelos de avión más vistos en la zona.

### Manejo de errores

Si la API no responde (por ejemplo, por CORS al correr en el navegador), las 3 pestañas muestran un mensaje de error junto con un botón "Reintentar".

## Tecnologías utilizadas

| Tecnología | Versión | Uso en el proyecto |
| --- | --- | --- |
| Ionic | ^9.0.0 | Componentes visuales y navegación por pestañas (ion-tabs). |
| Angular | 22.3.0 | Componentes standalone (sin NgModules) y signals para el estado reactivo. |
| Capacitor | 8.6.3 | Empaqueta la app Angular como aplicación nativa de Android. |
| API adsb.lol | `GET /v2/point/{lat}/{lon}/{radioNM}` | Devuelve, en JSON, los aviones detectados dentro del radio elegido alrededor de una zona. |

## Componentes de Ionic utilizados

| Componente | Dónde se usa |
| --- | --- |
| ion-accordion | Panel de Filtros en Radar; agrupar vuelos por aerolínea en Aerolíneas. |
| ion-select | Elegir la Zona dentro del panel de filtros de Radar. |
| ion-range | Elegir el Radio de búsqueda (en km) en Radar. |
| ion-segment | Elegir el filtro de Altura (Todos/Altos/Medios/Bajos) en Radar. |
| ion-list / ion-item | Listas de vuelos, de aerolíneas y filas de datos en las 3 pestañas. |
| ion-skeleton-text | Indicador de carga mientras se espera la respuesta de la API, en las 3 pestañas. |
| ion-button | Actualizar, Reintentar y cerrar la ficha del avión. |
| ion-chip | Código de 3 letras de cada aerolínea, en Aerolíneas. |
| ion-badge | Cantidad de vuelos por aerolínea, en Aerolíneas. |
| ion-card | Ficha del avión seleccionado; las tarjetas de Estadísticas. |
| ion-progress-bar | Barras de altura y de modelos más vistos, en Estadísticas. |

## Requisitos previos

Para instalar y ejecutar el proyecto se necesita:

- Node.js y npm.
- Git.
- Conexión a internet, para consumir los datos reales de la API.

Para generar el APK de Android también se necesita:

- Android Studio (incluye el JDK y el Android SDK).

No es necesario instalar Ionic globalmente, ya que se utilizan comandos mediante `npx`.

## Instalación y ejecución

**1. Clonar el repositorio**

```bash
git clone https://github.com/pauortec/radar_vuelo.git
```

**2. Ingresar a la carpeta**

```bash
cd radar_vuelo
```

**3. Instalar las dependencias**

```bash
npm install
```

**4. Ejecutar la aplicación en el navegador**

```bash
ionic serve
```

La aplicación estará disponible en `http://localhost:8100`.

> **Nota sobre CORS en el navegador:** al correr con `ionic serve`, el navegador bloquea los pedidos a `adsb.lol` por CORS: es normal ver el mensaje de error con "Reintentar". Los datos reales solo se ven en el APK, gracias al plugin CapacitorHttp.

## Generar el APK de Android

```bash
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

En Android Studio: **Build → Generate App Bundles or APKs → Generate APK(s)**.

El APK de depuración se genera en:

```
android/app/build/outputs/apk/debug/app-debug.apk
```

También está disponible para descargar directamente, sin necesidad de compilar, en la sección de [Releases del repositorio](https://github.com/pauortec/radar_vuelo/releases/tag/v1.0.0).

## Estructura principal del proyecto

```
radar_vuelo/
│
├── android/                  # Proyecto nativo de Android (generado por Capacitor)
├── resources/                # Imagenes fuente para el icono y el splash screen
├── docs/
│   ├── capturas/              # Capturas usadas en este README
│   └── evidencias-radar-de-vuelos.pdf
│
├── src/
│   ├── app/
│   │   ├── componentes/      # Piezas reutilizables entre páginas
│   │   │   ├── ficha-aeronave/
│   │   │   ├── franja-filtro/
│   │   │   └── mapa-radar/
│   │   ├── radar/             # Página: pestaña Radar
│   │   ├── aerolineas/        # Página: pestaña Aerolíneas
│   │   ├── estadisticas/      # Página: pestaña Estadísticas
│   │   ├── tabs/              # Navegación por pestañas (ion-tabs)
│   │   ├── services/          # VuelosService y FiltrosService
│   │   ├── models/            # Interfaces Aeronave y Zona
│   │   ├── datos/             # Las 6 zonas fijas y diccionarios de aerolíneas/modelos
│   │   ├── utils/             # Funciones de conversión y cálculo de estado
│   │   ├── app.routes.ts
│   │   └── app.component.ts
│   │
│   ├── assets/
│   ├── environments/          # environment.ts y environment.prod.ts (urlBaseApi)
│   └── theme/                 # Variables de estilo (tema oscuro)
│
├── capacitor.config.ts
├── angular.json
├── IA.md
├── package.json
└── README.md
```

## Capturas de pantalla

| Ícono de la app | Radar |
| --- | --- |
| ![Ícono de Radar de Vuelos en el cajón de aplicaciones](docs/capturas/icono.png) | ![Pestaña Radar con aviones reales sobre Asunción](docs/capturas/radar.png) |

| Aerolíneas | Estadísticas |
| --- | --- |
| ![Pestaña Aerolíneas agrupando los vuelos por aerolínea](docs/capturas/aerolineas.png) | ![Pestaña Estadísticas con el resumen del tráfico aéreo](docs/capturas/estadisticas.png) |

El resto de las capturas de todas las pantallas, junto con la documentación técnica completa, están en el PDF de evidencias: [`docs/evidencias-radar-de-vuelos.pdf`](docs/evidencias-radar-de-vuelos.pdf).

## Uso de inteligencia artificial

El uso de herramientas de inteligencia artificial como apoyo durante el desarrollo del proyecto se encuentra documentado en el archivo [`IA.md`](IA.md).
