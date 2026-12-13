# Decisiones técnicas

## App Router y funcionalidades

Se adoptó Next.js con React y TypeScript estricto. El grupo público comparte un layout propio y las rutas componen funcionalidades pequeñas. Mantener el formulario en una ruta permite acceder directamente a la cotización y compartir una preferencia desde la portada.

## Contacto voluntario

El formulario genera un mensaje verificable que el visitante puede copiar. Cuando se configura el número oficial, aparece el enlace a WhatsApp. Se pospone la persistencia hasta acordar un backend y las responsabilidades sobre los datos.

## Marca y fotografía

El monograma vectorial reproduce provisionalmente la referencia visual del usuario. Cuatro escenas editoriales generadas permiten evaluar encuadre y legibilidad antes de incorporar material propio. El catálogo centralizado permite sustituirlas sin cambiar la disposición de las secciones.

## Accesibilidad e indexación

Se eligieron controles HTML nativos para el acordeón y el diálogo. La galería y el hero avanzan a petición del visitante. El origen canónico se configura cuando exista un dominio confirmado. En desarrollo, los robots reciben una regla de exclusión y el sitemap queda vacío.

## Dependencias

Se consultaron las guías oficiales de instalación de [Next.js](https://nextjs.org/docs/app/getting-started/installation), [Tailwind CSS](https://tailwindcss.com/docs/installation/framework-guides/nextjs) y [Motion](https://motion.dev/docs/react-installation). El archivo de bloqueo registra las versiones instaladas. Playwright es una dependencia de desarrollo para probar navegación, accesibilidad de teclado y resoluciones de referencia.

## Menús de muestra y estimación

Cada menú define en `src/features/quotes/menus.ts` el recorrido de platos y un precio ilustrativo por persona en COP. El total multiplica ese precio por la cantidad entera de asistentes. Juan confirma por WhatsApp la disponibilidad, los platos y el importe final. Se conserva el formulario anterior comentado para una futura revisión. Los ingredientes regionales inspiraron propuestas originales de parrilla y barril. [Referencia gastronómica de Colombia Travel](https://colombia.travel/es/blog/revista-colombia-co/pais-de-regiones)
