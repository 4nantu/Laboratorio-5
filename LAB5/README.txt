Eye Tracking y Análisis de Atención Visual en Entornos Web
1. Objetivo del ejercicio

El objetivo de este ejercicio es aplicar técnicas de eye-tracking en un entorno web para analizar el comportamiento visual de los usuarios durante la interacción con una página específica. Para ello, se integró la librería WebGazer.js con el fin de capturar las coordenadas de la mirada del usuario y la biblioteca Heatmap.js para generar un mapa de calor superpuesto a la interfaz.

El análisis busca identificar las zonas de mayor atención visual, evaluar si la atención del usuario se dirige hacia el llamado a la acción principal y relacionar los resultados con principios de usabilidad y diseño centrado en el usuario.

2. Descripción de la página web analizada

La página web utilizada está basada en la plantilla Phantom de HTML5 UP y fue adaptada para realizar el experimento de eye-tracking. La estructura de la página incluye:

Un encabezado superior con logotipo y título del sitio.

Un menú de navegación con enlaces a “Home”, “Registro” e “Información”.

Un bloque de contenido principal con una instrucción clara para el usuario: “Explora la página y encuentra el botón de registro”.

Una sección de tarjetas visuales (tiles) que contienen enlaces a distintas secciones, siendo la tarjeta “Registro” el principal Call To Action.

Un pie de página con información general del sitio.

Esta estructura permite analizar cómo los usuarios distribuyen su atención visual entre elementos informativos, decorativos y funcionales.

3. Tarea asignada al usuario

La tarea definida para el usuario fue:

“Explora la página y encuentra el botón de registro”.

Durante la ejecución de esta tarea, el usuario interactúa libremente con la página mientras el sistema registra los puntos de fijación visual generados por el seguimiento de la mirada.

4. Implementación de eye-tracking
WebGazer.js

WebGazer.js fue integrado mediante un CDN y se utilizó para capturar en tiempo real las coordenadas X e Y de la mirada del usuario a través de la cámara web. El sistema solicita acceso a la cámara y realiza el seguimiento visual durante la interacción del usuario con la página.

Las coordenadas obtenidas se utilizan como entrada para la generación del mapa de calor, sin modificar la estructura original de la página.

5. Visualización mediante mapa de calor
Heatmap.js

Para la visualización de los datos de eye-tracking se utilizó Heatmap.js. Se añadió un contenedor superpuesto (heatmapContainer) que cubre toda la ventana del navegador sin interferir con la interacción del usuario.

Los puntos de mirada capturados por WebGazer.js se representan visualmente en forma de mapa de calor, permitiendo identificar las zonas donde se concentra mayor atención visual durante la ejecución de la tarea.

6. Registro de la interacción

La interacción visual del usuario se registró durante un periodo aproximado de 30 a 60 segundos mientras exploraba la página y buscaba el botón de registro. Durante este tiempo se almacenaron múltiples puntos de fijación visual que posteriormente fueron utilizados para generar el mapa de calor.

7. Análisis de las zonas de atención visual

A partir del mapa de calor generado, se observaron los siguientes patrones:

El encabezado de la página concentra atención inicial, debido a su ubicación superior y a la presencia del logotipo.

La sección central del contenido, especialmente el texto de instrucción, recibe una cantidad significativa de atención visual.

La tarjeta correspondiente al enlace “Registro” presenta acumulación de puntos de mirada, indicando que los usuarios logran identificar el llamado a la acción.

Las tarjetas secundarias (“Información” y “Contacto”) reciben menor atención en comparación con el botón de registro.

8. Relación con principios de usabilidad

Los resultados obtenidos pueden relacionarse con los siguientes principios de usabilidad:

Visibilidad del estado del sistema: La instrucción principal es visible y guía al usuario sobre qué acción debe realizar.

Reconocimiento antes que recuerdo: El botón de registro está claramente identificado mediante texto e imagen, facilitando su reconocimiento.

Jerarquía visual y diseño claro: El uso de tarjetas visuales permite diferenciar acciones principales y secundarias.

9. Propuestas de mejora

Con base en los resultados del eye-tracking y el mapa de calor generado, se proponen las siguientes mejoras:

Incrementar la diferenciación visual del botón de registro frente a las demás tarjetas, por ejemplo, mediante color o tamaño, para captar la atención de forma más inmediata.

Reducir la competencia visual de los elementos secundarios cuando la tarea principal es encontrar el registro, reforzando la jerarquía visual de la página.