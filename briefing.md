# Proyecto: Cazadores de mitos viajeros
## Una investigación sobre lo que realmente ocurre cuando reservamos un hotel

### 1. Concepto y enfoque editorial

Quiero crear una web de storytelling interactivo basada en D3.js, que presente los resultados de un análisis exploratorio del conjunto de datos Hotel Booking Demand (reservas de hoteles City y Resort en Portugal, entre 2015 y 2017).

La web debe adoptar el aspecto y el tono de un reportaje de una revista especializada en viajes, de esas que podrías encontrar en una agencia de viajes mientras buscas tu próximo destino.

El concepto creativo gira alrededor de una idea:

**«Cazadores de mitos viajeros: ¿reservamos nuestros hoteles como creemos que lo hacemos?»**

El objetivo es desmontar algunas creencias bastante extendidas sobre las reservas hoteleras utilizando los datos como evidencia.

No quiero un dashboard tradicional, ni una página con tarjetas de indicadores y gráficos colocados uno debajo de otro. Quiero un artículo visual, con personalidad editorial, que invite a leer, descubrir y cuestionar nuestras propias intuiciones.

### 2. Estilo visual y tono



Adopta el estilo visual indicado en el enunciado de la actividad, respetándolo como referencia principal.

Como orientación creativa:

- Estética editorial de revista de viajes: elegante, cuidada, visual y con personalidad.
- Combinar fotografías evocadoras de hoteles, destinos, viajes y experiencias con gráficos de datos.
- Utilizar una tipografía expresiva para titulares y otra muy legible para el cuerpo del texto.
- Composición con jerarquía visual clara, espacios en blanco y titulares que despierten curiosidad.
- Utilizar recursos gráficos propios de un reportaje periodístico: destacados, entradillas, pequeñas anotaciones, citas, subtítulos y conclusiones.
- Paleta cromática coherente, inspirada en el mundo de los viajes, pero con suficiente contraste para que los gráficos sean perfectamente legibles.

El tono debe ser divulgativo, curioso y ligeramente provocador. Como un periodista que quiere comprobar si lo que siempre hemos dado por cierto sobre los viajes es realmente verdad.

Evita el lenguaje académico excesivo y también el tono publicitario. La historia debe resultar atractiva sin perder el rigor del análisis de datos.
Como sugerencia te indico esta manera visual:
\### ROL Y OBJETIVO Actúa como un desarrollador web experto en D3.js y Data Storytelling. Tu objetivo es crear una aplicación web interactiva de una sola página (Single Page Application) basada en la técnica de \*\*Scrollytelling\*\* (narrativa con scroll). La web debe estar tematizada como un artículo de una \*\*revista de viajes editorial\*\* ("Cazadores de Mitos del Viajero") y utilizará el dataset real de reservas hoteleras de Portugal para desmitificar creencias populares sobre cómo reservamos nuestros viajes. --- ### 1\. CONCEPTO EDITORIAL Y ESTILO VISUAL (UI/UX) - \*\*Metáfora:\*\* Portada y reportaje central de una revista de viajes de alta gama de agencia. - \*\*Tipografía:\*\* Encabezados con fuente Serif elegante y con carácter (ej. Playfair Display o Georgia) y cuerpo de texto en Sans-Serif limpia (ej. Inter o Montserrat). - \*\*Paleta de Colores:\*\* Estilo editorial cálido mediterráneo. - Fondo general: Blanco roto / tono papel kraft suave (\`#FDFBF7\`). - Colores primarios: Azulejo portugués (\`#1A5B8C\`) y Terracota / Sol de verano (\`#E06D53\`). - Acentos: Verde pino y gris neutro para elementos secundarios. - \*\*Disposición (Layout):\*\* Patrón \*Sticky Graphic\*. La pantalla se divide en dos columnas en escritorio: - \*\*Columna Izquierda (Texto explicativo):\*\* Tarjetas flotantes legibles que el usuario desplaza mediante scroll. - \*\*Columna Derecha (Lienzo SVG de D3.js \`position: sticky\`):\*\* Gráfico dinámico vectorizado en D3.js que no se mueve de la pantalla, sino que se transforma suavemente (\`d3.transition()\`) según el paso activo en el scroll.
### 3. Estructura narrativa: scrollytelling

La navegación debe construirse como un reportaje vertical en el que el lector avanza mediante el scroll.

Utiliza D3.js para construir las visualizaciones y desarrollar las transiciones entre ellas.

La página debe tener un flujo narrativo continuo:

- Cada sección introduce una pregunta o una creencia popular.
- El texto plantea el mito.
- La visualización aparece o se transforma a medida que el lector avanza.
- Los datos aportan la evidencia.
- Una conclusión breve revela si el mito se confirma o se desmonta.
- La siguiente sección enlaza narrativamente con la anterior.

Quiero transiciones fluidas y naturales entre ideas. No debe parecer que estamos pasando de una diapositiva a otra, sino que estamos leyendo un reportaje cuyas ilustraciones cobran vida.

Se pueden utilizar técnicas como:
- Animaciones de entrada y salida de elementos.
- Transformaciones progresivas de gráficos.
- Cambios de escala, enfoque o resaltado.
- Aparición de anotaciones explicativas en momentos concretos.
- Comparaciones visuales que se construyen progresivamente.

Las animaciones deben tener sentido narrativo y ayudar a comprender los datos, no ser meramente decorativas.

### 4. Hilo conductor y mitos seleccionados

\### 2\. ESTRUCTURA NARRATIVA Y TRANSICIONES D3 (PASO A PASO) #### SECCIÓN 0: PORTADA Y PRESENTACIÓN - \*\*Texto:\*\* Título principal: \*"Cazadores de Mitos de los Viajes: La Guía Definitiva de Reservas Hoteleras"\*. Introducción al estudio analítico sobre 120.000 reservas en Portugal. - \*\*Visual D3:\*\* Vista panorámica general (un mapa o constelación de puntos de reservas que cobran vida al cargar la página). #### SECCIÓN 1: MITO 1 — "Reservar con mucha antelación garantiza que harás el viaje" (¡FALSO!) - \*\*Insight:\*\* Cuanto mayor es el tiempo de antelación (\`LeadTime\`), mayor es la probabilidad estadística de cancelación. - \*\*Visual D3:\*\* Un gráfico de barras o área apilada que muestra en el eje X los tramos de antelación (&lt;30 días, 30-90 días, &gt;90 días, &gt;200 días) y en el eje Y el porcentaje de cancelaciones (\`IsCanceled\`). - \*\*Animación D3:\*\* Al llegar a esta tarjeta, los datos se agrupan y resaltan con un color naranja vibrante las barras de antelación superior a 100 días, mostrando el pico de cancelaciones. #### SECCIÓN 2: MITO 2 — "Reservar a última hora te garantiza precios chollo" (¡FALSO!) - \*\*Insight:\*\* Esperar al último minuto no asegura un menor precio medio diario (\`ADR\`). Las tarifas de última hora se mantienen estables o incluso suben en épocas de alta ocupación. - \*\*Visual D3 (Transición fluida):\*\* El gráfico de barras se transforma mediante morphing en un gráfico de líneas/dispersión (Scatter Plot) donde el eje X sigue siendo \`LeadTime\` y el eje Y pasa a ser la tarifa media diaria \`ADR\`. - \*\*Animación D3:\*\* Se dibuja la línea de tendencia de precios cerca de la fecha de llegada (\`LeadTime\` &lt; 7 días), demostrando que no hay una caída drástica de precios. #### SECCIÓN 3: MITO 3 — "Reservar directo en la web del hotel es SIEMPRE más barato que con agencias" (¡FALSO!) - \*\*Insight:\*\* Los Touroperadores y Agencias de Viajes tradicionales (\`Offline TA/TO\`) negocian paquetes de bloques de habitaciones con tarifas medias por noche más bajas que la venta directa. - \*\*Visual D3 (Transición fluida):\*\* El gráfico anterior se reorganiza en un Diagrama de Cajas (Boxplots) o Gráfico de Barras Comparativas desglosado por Canal de Distribución (\`Direct\`, \`Online TA\`, \`Offline TA/TO\`, \`Corporate\`). - \*\*Animación D3:\*\* Las cajas/barras del canal \`Direct\` y \`Offline TA/TO\` se destacan comparativamente, mostrando cómo la venta directa presenta medianas de precio superiores a los paquetes negociados. #### SECCIÓN 4: CONCLUSIÓN E INTERACTIVIDAD FINAL (MANTRA DE SHNEIDERMAN) - \*\*Texto:\*\* "El veredicto del viajero inteligente". Consejos finales basados en datos. - \*\*Visual D3:\*\* Cuadro final interactivo donde el usuario puede activar filtros (por ejemplo, comparar entre \`City Hotel\` vs \`Resort Hotel\`) o pasar el ratón (\*hovering\* / tooltips) para explorar los detalles bajo demanda.

### 5. Hallazgos secundarios

La estacionalidad de las cancelaciones también puede aparecer como un pequeño descubrimiento complementario dentro del reportaje, si encaja visualmente y no rompe el hilo principal.

En particular, abril, mayo y junio presentan tasas de cancelación más elevadas, aunque no concentran necesariamente el mayor número absoluto de reservas canceladas.

Puede funcionar como una pequeña sorpresa o recuadro editorial, pero no debe convertirse en un mito principal.

No incluir el análisis de las peticiones especiales de los clientes como parte de esta historia: pertenece a una línea de investigación diferente.

### 6. Rigor y fidelidad a los datos

Es fundamental que la narrativa no distorsione los resultados:

- Utilizar exclusivamente los datos y resultados del análisis realizado.
- No inventar cifras, porcentajes, relaciones ni conclusiones.
- No confundir correlación con causalidad.
- Diferenciar siempre valores absolutos y porcentajes.
- Incorporar las limitaciones de interpretación cuando sean relevantes.
- No presentar los resultados de 2015-2017 como una descripción del mercado hotelero actual.
- No afirmar que una relación demuestra por sí misma el comportamiento o las motivaciones de los viajeros.

Los gráficos deben ser fieles a las visualizaciones y conclusiones del análisis original. Si necesitas información adicional para construirlos, solicítala en lugar de inventarla.

### 7. Requisitos técnicos y de interacción

\### 3\. ESPECIFICACIONES TÉCNICAS 1\. Usar \*\*D3.js v7\*\* cargado por CDN. 2\. Usar \*\*Scrollama.js\*\* o \`IntersectionObserver\` para detectar el elemento visible y desencadenar las funciones de cambio en D3 (\`triggerStepChange(stepIndex)\`). 3\. Asegurar adaptabilidad \*responsive\*: si la pantalla es móvil, las tarjetas de texto se intercalan verticalmente sobre el gráfico SVG. 4\. Implementar detalles bajo demanda (\*tooltips\*) limpios y vectoriales en D3.

- Implementar las visualizaciones con D3.js.
- Utilizar una estructura de scrollytelling basada en el desplazamiento vertical.
- Diseñar las transiciones con IntersectionObserver, Scrollama o una solución equivalente.
- Hacer que las visualizaciones reaccionen al avance del lector, manteniendo una transición fluida.
- Evitar recargas de gráficos innecesarias: cuando sea posible, transformar la visualización existente.
- Adaptar el diseño a escritorio, tablet y móvil.
- Garantizar la legibilidad de textos, ejes, leyendas y anotaciones.
- Incluir una navegación discreta que permita conocer el progreso del reportaje.

### 8. Resultado esperado

El resultado debe parecer un reportaje digital de una revista de viajes, no un trabajo académico ni un panel de análisis.

Quiero que el lector tenga curiosidad por seguir bajando, que cada gráfico le aporte una sorpresa y que las conclusiones se vayan construyendo de manera natural.

La tecnología debe estar al servicio de la historia: primero está el relato, después las visualizaciones que lo hacen comprensible.

Prioriza una experiencia narrativa coherente, visualmente atractiva y rigurosa frente a la cantidad de gráficos o efectos.