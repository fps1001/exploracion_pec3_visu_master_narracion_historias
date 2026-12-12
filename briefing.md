# Proyecto: Cazadores de mitos viajeros

## Una investigación sobre lo que realmente ocurre cuando reservamos un hotel

> **Rol y objetivo.** Actúa como un desarrollador web experto en D3.js y
> data storytelling. El objetivo es crear una aplicación web interactiva de
> una sola página (*single page application*) basada en la técnica de
> *scrollytelling* (narrativa con scroll). La web debe estar tematizada
> como un artículo de una revista de viajes editorial ("Cazadores de Mitos
> del Viajero") y utilizará el dataset real de reservas hoteleras de
> Portugal para desmitificar creencias populares sobre cómo reservamos
> nuestros viajes.

---

## 1. Concepto y enfoque editorial

Quiero crear una web de storytelling interactivo basada en D3.js, que
presente los resultados de un análisis exploratorio del conjunto de datos
*Hotel Booking Demand* (reservas de hoteles City y Resort en Portugal,
entre 2015 y 2017).

La web debe adoptar el aspecto y el tono de un reportaje de una revista
especializada en viajes, de esas que podrías encontrar en una agencia de
viajes mientras buscas tu próximo destino.

El concepto creativo gira alrededor de una idea:

**«Cazadores de mitos viajeros: ¿reservamos nuestros hoteles como creemos
que lo hacemos?»**

El objetivo es desmontar algunas creencias bastante extendidas sobre las
reservas hoteleras utilizando los datos como evidencia.

No quiero un dashboard tradicional, ni una página con tarjetas de
indicadores y gráficos colocados uno debajo de otro. Quiero un artículo
visual, con personalidad editorial, que invite a leer, descubrir y
cuestionar nuestras propias intuiciones.

## 2. Estilo visual y tono

### 2.1. Tono editorial

- Adopta el estilo visual indicado en el enunciado de la actividad,
  respetándolo como referencia principal.
- Estética editorial de revista de viajes: elegante, cuidada, visual y con
  personalidad.
- Combinar fotografías evocadoras de hoteles, destinos, viajes y
  experiencias con gráficos de datos.
- Utilizar una tipografía expresiva para titulares y otra muy legible para
  el cuerpo del texto.
- Composición con jerarquía visual clara, espacios en blanco y titulares
  que despierten curiosidad.
- Utilizar recursos gráficos propios de un reportaje periodístico:
  destacados, entradillas, pequeñas anotaciones, citas, subtítulos y
  conclusiones.
- Paleta cromática coherente, inspirada en el mundo de los viajes, pero con
  suficiente contraste para que los gráficos sean perfectamente legibles.

El tono debe ser divulgativo, curioso y ligeramente provocador. Como un
periodista que quiere comprobar si lo que siempre hemos dado por cierto
sobre los viajes es realmente verdad.

Evita el lenguaje académico excesivo y también el tono publicitario. La
historia debe resultar atractiva sin perder el rigor del análisis de datos.

### 2.2. Especificación visual (UI/UX)

- **Metáfora:** portada y reportaje central de una revista de viajes de
  alta gama de agencia.
- **Tipografía:** encabezados con fuente *serif* elegante y con carácter
  (p. ej., Playfair Display o Georgia) y cuerpo de texto en *sans-serif*
  limpia (p. ej., Inter o Montserrat).
- **Paleta de colores:** estilo editorial cálido mediterráneo.
  - Fondo general: blanco roto / tono papel kraft suave (`#FDFBF7`).
  - Colores primarios: azulejo portugués (`#1A5B8C`) y terracota / sol de
    verano (`#E06D53`).
  - Acentos: verde pino y gris neutro para elementos secundarios.
- **Disposición (*layout*):** patrón *sticky graphic*. La pantalla se
  divide en dos columnas en escritorio:
  - **Columna izquierda (texto explicativo):** tarjetas flotantes legibles
    que el usuario desplaza mediante scroll.
  - **Columna derecha (lienzo SVG de D3.js `position: sticky`):** gráfico
    dinámico vectorizado en D3.js que no se mueve de la pantalla, sino que
    se transforma suavemente (`d3.transition()`) según el paso activo en el
    scroll.

## 3. Estructura narrativa y scrollytelling

La navegación debe construirse como un reportaje vertical en el que el
lector avanza mediante el scroll. Utiliza D3.js para construir las
visualizaciones y desarrollar las transiciones entre ellas.

La página debe tener un flujo narrativo continuo:

- Cada sección introduce una pregunta o una creencia popular.
- El texto plantea el mito.
- La visualización aparece o se transforma a medida que el lector avanza.
- Los datos aportan la evidencia.
- Una conclusión breve revela si el mito se confirma o se desmonta.
- La siguiente sección enlaza narrativamente con la anterior.

Quiero transiciones fluidas y naturales entre ideas. No debe parecer que
estamos pasando de una diapositiva a otra, sino que estamos leyendo un
reportaje cuyas ilustraciones cobran vida.

Se pueden utilizar técnicas como:

- Animaciones de entrada y salida de elementos.
- Transformaciones progresivas de gráficos.
- Cambios de escala, enfoque o resaltado.
- Aparición de anotaciones explicativas en momentos concretos.
- Comparaciones visuales que se construyen progresivamente.

Las animaciones deben tener sentido narrativo y ayudar a comprender los
datos, no ser meramente decorativas.

## 4. Hilo conductor: portada y mitos

Estructura narrativa paso a paso del reportaje.

### 4.0. Sección 0 — Portada y presentación

- **Texto:** título principal: *"Cazadores de mitos viajeros: ¿reservamos
  nuestros hoteles como creemos que lo hacemos?"*. Introducción al estudio
  analítico sobre 120.000 reservas en Portugal.
- **Visual D3:** vista panorámica general (un mapa o constelación de puntos
  de reservas que cobran vida al cargar la página).

### 4.1. Sección 1 — Mito 1: «Reservar con mucha antelación garantiza que harás el viaje» (¡FALSO!)

- **Insight:** cuanto mayor es el tiempo de antelación (`lead_time`), mayor
  es la probabilidad estadística de cancelación (`is_canceled`).
- **Visual D3:** un gráfico de barras o área apilada que muestra en el eje
  X los tramos de antelación (< 30 días, 30-90 días, > 90 días, > 200
  días) y en el eje Y el porcentaje de cancelaciones.
- **Animación D3:** al llegar a esta tarjeta, los datos se agrupan y se
  resaltan con un color naranja vibrante las barras de antelación superior
  a 100 días, mostrando el pico de cancelaciones.

### 4.2. Sección 2 — Mito 2: «Reservar a última hora te garantiza precios chollo» (¡FALSO!)

- **Insight:** esperar al último minuto no asegura un menor precio medio
  diario (`adr`). Las tarifas de última hora se mantienen estables o
  incluso suben en épocas de alta ocupación.
- **Visual D3 (transición fluida):** el gráfico de barras se transforma
  mediante *morphing* en un gráfico de líneas/dispersión (*scatter plot*)
  donde el eje X sigue siendo `lead_time` y el eje Y pasa a ser la tarifa
  media diaria `adr`.
- **Animación D3:** se dibuja la línea de tendencia de precios cerca de la
  fecha de llegada (`lead_time` < 7 días), demostrando que no hay una caída
  drástica de precios.

### 4.3. Sección 3 — Mito 3: «Reservar directo en la web del hotel es SIEMPRE más barato que con agencias» (¡FALSO!)

- **Insight:** los turoperadores y agencias de viajes tradicionales
  (*offline TA/TO*) negocian paquetes de bloques de habitaciones con
  tarifas medias por noche más bajas que la venta directa.
- **Visual D3 (transición fluida):** el gráfico anterior se reorganiza en
  un diagrama de cajas (*boxplots*) o gráfico de barras comparativas
  desglosado por canal de distribución (`direct`, `online TA`,
  `offline TA/TO`, `corporate`).
- **Animación D3:** las cajas/barras del canal `direct` y `offline TA/TO`
  se destacan comparativamente, mostrando cómo la venta directa presenta
  medianas de precio superiores a los paquetes negociados.

### 4.4. Sección 4 — Conclusión e interactividad final (mantra de Shneiderman)

- **Texto:** *"El veredicto del viajero inteligente"*. Consejos finales
  basados en datos.
- **Visual D3:** cuadro final interactivo donde el usuario puede activar
  filtros (por ejemplo, comparar entre `City Hotel` y `Resort Hotel`) o
  pasar el ratón (*hover* / *tooltips*) para explorar los detalles bajo
  demanda.

## 5. Hallazgos secundarios

La estacionalidad de las cancelaciones también puede aparecer como un
pequeño descubrimiento complementario dentro del reportaje, si encaja
visualmente y no rompe el hilo principal.

En particular, abril, mayo y junio presentan tasas de cancelación más
elevadas, aunque no concentran necesariamente el mayor número absoluto de
reservas canceladas.

Puede funcionar como una pequeña sorpresa o recuadro editorial, pero no
debe convertirse en un mito principal.

No incluir el análisis de las peticiones especiales de los clientes como
parte de esta historia: pertenece a una línea de investigación diferente.

## 6. Rigor y fidelidad a los datos

Es fundamental que la narrativa no distorsione los resultados:

- Utilizar exclusivamente los datos y resultados del análisis realizado.
- No inventar cifras, porcentajes, relaciones ni conclusiones.
- No confundir correlación con causalidad.
- Diferenciar siempre valores absolutos y porcentajes.
- Incorporar las limitaciones de interpretación cuando sean relevantes.
- No presentar los resultados de 2015-2017 como una descripción del
  mercado hotelero actual.
- No afirmar que una relación demuestra por sí misma el comportamiento o
  las motivaciones de los viajeros.

Los gráficos deben ser fieles a las visualizaciones y conclusiones del
análisis original. Si necesitas información adicional para construirlos,
solicítala en lugar de inventarla.

## 7. Requisitos técnicos y de interacción

- Usar **D3.js v7** cargado por CDN para construir las visualizaciones.
- Usar **Scrollama.js** o `IntersectionObserver` para detectar el elemento
  visible y desencadenar las funciones de cambio en D3
  (`triggerStepChange(stepIndex)`).
- Estructura de *scrollytelling* basada en el desplazamiento vertical: las
  visualizaciones deben reaccionar al avance del lector, manteniendo una
  transición fluida.
- Evitar recargas de gráficos innecesarias: cuando sea posible, transformar
  la visualización existente.
- Asegurar adaptabilidad *responsive*: si la pantalla es móvil, las tarjetas
  de texto se intercalan verticalmente sobre el gráfico SVG; adaptar el
  diseño a escritorio, tablet y móvil.
- Implementar detalles bajo demanda (*tooltips*) limpios y vectoriales en
  D3.
- Garantizar la legibilidad de textos, ejes, leyendas y anotaciones.
- Incluir una navegación discreta que permita conocer el progreso del
  reportaje.

## 8. Resultado esperado

El resultado debe parecer un reportaje digital de una revista de viajes, no
un trabajo académico ni un panel de análisis.

Quiero que el lector tenga curiosidad por seguir bajando, que cada gráfico
le aporte una sorpresa y que las conclusiones se vayan construyendo de
manera natural.

La tecnología debe estar al servicio de la historia: primero está el
relato, después las visualizaciones que lo hacen comprensible.

Prioriza una experiencia narrativa coherente, visualmente atractiva y
rigurosa frente a la cantidad de gráficos o efectos.
