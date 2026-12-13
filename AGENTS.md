# Desarrollo de Alma de Fuego

Alma de Fuego lleva experiencias gastronómicas personalizadas de parrilla y barril al lugar de eventos privados. Juan lidera las preparaciones. Cada experiencia tiene la cantidad de momentos acordada con el cliente.

## Código y arquitectura

- Usa funciones y variables en inglés y contenido visible en español.
- Mantén TypeScript estricto, imports con `@/`, npm y el archivo de bloqueo.
- Compón rutas y metadata en App Router. Mantén la lógica por funcionalidad en `features`, los componentes transversales en `shared` y la configuración comercial centralizada.
- Prioriza Server Components. Introduce componentes cliente para interacciones concretas.
- Mantén el formulario sin persistencia mientras se define un backend. El contacto por WhatsApp requiere número oficial y acción voluntaria del visitante.

## Diseño y contenido

- Conserva el monograma, la fotografía protagonista, el contraste carbón-marfil y los acentos cobre y brasa del sistema de diseño.
- Usa textos confirmados. Registra en el roadmap las tarifas, cobertura, testimonios, trayectoria, datos sociales y demás información pendiente.
- Identifica el material ilustrativo. Conserva los originales cuando ingresen recursos oficiales y publica derivados optimizados con alt y proporciones adecuadas.
- Revisa legibilidad, zoom, teclado, foco visible, preferencia de movimiento reducido y navegación móvil.

## Verificación

Revisa cambios previos del usuario antes de editar. Ejecuta Prettier, lint, tipado, pruebas unitarias y compilación. Para cambios de interfaz ejecuta las pruebas de navegador sobre el build y revisa el encuadre en móvil y escritorio. Actualiza la documentación de decisiones, diseño y roadmap según el alcance. Reporta las comprobaciones ejecutadas y los límites observados.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
