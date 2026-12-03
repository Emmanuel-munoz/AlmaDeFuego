# Arquitectura

## Rutas

El layout raíz declara idioma y metadatos de marca. El grupo `(public)` comparte header, salto al contenido y footer. La portada compone las secciones. `/contacto` interpreta la preferencia opcional de la URL y pasa un valor permitido al formulario. Un futuro grupo administrativo puede tener su propio layout y controles de acceso.

## Responsabilidades

| Ubicación                          | Responsabilidad                                                                |
| ---------------------------------- | ------------------------------------------------------------------------------ |
| `features/home`                    | Portada, esencia, relato humano, proceso y preguntas frecuentes                |
| `features/experiences`             | Momentos configurables, ocasiones propuestas y preferencias comerciales        |
| `features/gallery`                 | Cuadrícula, selección y diálogo ampliado                                       |
| `features/quotes`                  | Validación Zod, revisión del resumen y composición del mensaje                 |
| `shared/components`                | Marca, navegación, imágenes y patrones visuales repetidos                      |
| `content/media.ts`                 | Rutas, descripciones, textos alternativos, diapositivas y selección de galería |
| `config/site.ts`                   | Nombre, eslogan, navegación y configuración oficial                            |
| `app/robots.ts` y `app/sitemap.ts` | Indexación condicionada al dominio configurado                                 |
| `tests`                            | Reglas de cotización y comportamiento en Chromium                              |

Las rutas componen funcionalidades. Las funcionalidades consumen datos y elementos compartidos. El formulario reutiliza las ocasiones de experiencias. Las reglas de validación y serialización son funciones puras que pueden reutilizarse cuando exista integración de servidor.

## Datos del visitante

Los campos se validan localmente. El visitante revisa el texto antes de copiarlo o abrir WhatsApp. Modificar un campo descarta el resumen anterior. El servidor recibe únicamente la preferencia comercial cuando se llega desde la portada. Los demás campos permanecen en el navegador hasta que el visitante los comparte.
