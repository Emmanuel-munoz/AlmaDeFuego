# Alma de Fuego

Sitio de catering de parrilla y barril para eventos privados. Permite explorar los momentos gastronómicos, conocer al equipo y consultar por WhatsApp. La ruta de cotización calcula una estimación por asistente y prepara un mensaje editable con la selección. Las propuestas y tarifas ilustrativas están en `src/features/quotes/menus.ts`.

## Puesta en marcha

Se requiere Node.js 22.18 o posterior y npm. Desde la raíz del repositorio, ejecuta `npm ci` y después `npm run dev`. Abre [la portada local](http://localhost:3000) o [el formulario de cotización](http://localhost:3000/contacto).

Para probar la versión optimizada, ejecuta `npm run build` y luego `npm start`.

## Configuración

WhatsApp e Instagram están configurados en `src/config/contact.ts`. Ambos funcionan con el entorno vacío. Para cambiar el destino de WhatsApp en un despliegue concreto, configura la variable opcional en `.env.local`.

| Variable                      | Uso                                                                                                                             |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL`                    | Origen público con protocolo. Activa las URLs de sitemap, la indexación y la imagen social absoluta.                            |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número oficial con indicativo de país y solo dígitos. Habilita el enlace voluntario a WhatsApp después de revisar la solicitud. |

Reinicia el servidor de desarrollo o recompila después de cambiar la configuración. El formulario conserva la información en memoria durante la visita. Copiar el resumen es una acción explícita del visitante.

## Comandos

| Comando                                   | Función                                                                                                  |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `npm run dev`                             | Desarrollo con recarga automática                                                                        |
| `npm run build` / `npm start`             | Compilar y servir la versión de producción                                                               |
| `npm run lint` / `npm run typecheck`      | ESLint y TypeScript estricto                                                                             |
| `npm run format` / `npm run format:check` | Aplicar o comprobar Prettier                                                                             |
| `npm test`                                | Pruebas de validación, fechas, mensaje y enlace de WhatsApp                                              |
| `npm run test:e2e`                        | Pruebas de navegación, galería, formulario y seis anchos de pantalla sobre una compilación de producción |

Antes de las pruebas de navegador ejecuta `npm run build` y `npx playwright install chromium`. También puedes usar Chrome ya instalado definiendo `PLAYWRIGHT_CHANNEL=chrome`. Playwright inicia y detiene su propio servidor en el puerto 3287.

## Organización

Next.js App Router y React componen las rutas. TypeScript, Tailwind CSS, Motion, Lucide y Zod cubren presentación, interacción y validaciones. npm fija las versiones resueltas en `package-lock.json`. Las fuentes se sirven desde el proyecto.

- `src/app` contiene las rutas públicas, metadata y estilos.
- `src/features` reúne inicio, experiencias, galería y cotizaciones.
- `src/shared` contiene navegación, pie de página y elementos compartidos.
- `src/config` y `src/content` reúnen identidad, contacto y catálogo multimedia.
- `public` contiene el monograma de referencia y las fotografías ilustrativas.

Consulta los detalles de [arquitectura](docs/architecture.md), [diseño](docs/design-system.md), [recursos](docs/media.md), [decisiones](docs/decisions.md) y [próximas fases](docs/roadmap.md).
