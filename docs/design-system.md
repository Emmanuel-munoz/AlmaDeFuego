# Sistema de diseño

## Color y tipografía

Los tokens globales viven en `src/app/globals.css`. Carbón (#141311) sostiene la portada, la barra fija y las secciones oscuras. Ceniza (#24211D) complementa el fondo oscuro. Marfil (#F1E9DC) y blanco cálido (#FAF7F2) crean el ritmo de lectura. Brasa (#B65A32) señala las acciones, con una variante más oscura para legibilidad sobre superficies claras. Cobre (#B99A67) marca líneas y detalles. Los tokens de texto secundario, foco y error distinguen estados.

Cormorant Garamond Variable da forma a títulos y énfasis en cursiva. Manrope Variable se usa en texto, navegación y formularios. Las fuentes se distribuyen localmente mediante Fontsource. Los títulos escalan con `clamp()`.

## Composición

El contenedor comparte margen fluido y ancho máximo. El espaciado vertical de sección se define con `--section`. La portada usa la fotografía en todo el ancho, con el titular alineado a la izquierda y espacio reservado a la parrilla. Las secciones inferiores alternan composición editorial, secuencias verticales e imágenes a diferentes escalas.

En teléfono, los bloques se apilan, el menú se despliega bajo el encabezado y los campos ocupan una columna. Los destinos de ancla compensan el alto del encabezado fijo. La galería conserva dos columnas en teléfono y el diálogo ajusta la imagen con `contain`.

## Interacción

Los enlaces principales usan relleno brasa, los secundarios usan trazo o subrayado. El foco tiene contorno visible. El lightbox usa un diálogo nativo con Escape, flechas y controles táctiles. El acordeón utiliza `details` y `summary`. Los errores del formulario se asocian a cada campo y el foco conduce al primer error.

Las fotografías admiten una transición breve al cambiar. Botones y enlaces responden al foco y al puntero. La preferencia de movimiento reducido elimina desplazamientos animados y reduce la duración de las transiciones.
