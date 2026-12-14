# Plan: «Cazadores de mitos viajeros» — reportaje scrollytelling con D3.js

Plan de implementación a partir de `briefing.md` y del análisis de
`hotel_bookings.Rmd`. Regla de oro del briefing: **solo cifras del análisis
real**; el relato se construye sobre los datos, no al revés.

---

## 1. Qué se pide (resumen)

- Una **SPA de scrollytelling** con aspecto de reportaje de revista de
  viajes, no un dashboard.
- **D3.js v7 (CDN)** para las visualizaciones; **Scrollama.js** (o
  `IntersectionObserver`) para detectar los pasos del scroll.
- Patrón **sticky graphic**: texto en tarjetas (izquierda) + lienzo SVG
  pegajoso (derecha) que se transforma con `d3.transition()` en cada paso.
- Hilo narrativo: **portada → Mito 1 (antelación y cancelación) → Mito 2
  (última hora y precio) → Mito 3 (directo vs agencias) → veredicto +
  explorador interactivo** (filtros y tooltips, mantra de Shneiderman).
- Recuadro opcional: **estacionalidad** (abril-junio). **Fuera**: peticiones
  especiales (es otra línea de investigación).
- Responsive (escritorio, tablet, móvil), legible, con navegación discreta
  de progreso.

## 2. Mapeo mitos ↔ análisis (`hotel_bookings.Rmd`)

| Sección del reportaje | Fuente en el análisis | Evidencia disponible |
|---|---|---|
| Mito 1 — antelación y cancelación | **P2** | Tasa por tramo: <30 días **18,9 %**, 31-90 **37,9 %**, 91-180 **44,9 %**, >180 **57,2 %** (en >180: **64,2 %** City, **41,7 %** Resort). Mediana de antelación: 113 días (canceladas) vs 47 (no canceladas) |
| Mito 2 — última hora y precio | **P9** | ADR medio por tramo: **102,7 € / 107,3 € / 109,7 € / 93,5 €** (último tramo el más barato; mediana 66,0 € en Resort <30). Ajustado: **-2,00 €** por noche y cada 30 días de antelación (IC 95 % [-2,05; -1,94]); clientes finales -3,36 € |
| Mito 3 — directo vs agencias | **P7** | Por canal: corporativo **65 €**, TA/TO **96 €**, Direct **99 €** (medianas). Por segmento: Offline TA/TO **86,5 €**, Direct **107 €**, Online TA **110 €**, Groups **70,5 €**, Corporate **65 €** |
| Recuadro estacionalidad | **P4** | Tasas por mes: junio **41,8 %**, abril **41,1 %**, mayo **40,1 %**; enero 31,0 % y noviembre 31,8 % |
| Contexto de portada | Secciones 2-3 | 119.390 filas (117.395 tras la limpieza del análisis), 2 hoteles, llegadas del 1-jul-2015 al 31-ago-2017 |

Los textos del reportaje citarán estas cifras **tal cual salen del JSON**
generado desde el mismo CSV con la misma limpieza que el Rmd. Nota: los
tramos de antelación se recalcularán con los cortes del briefing (<30,
30-90, 90-200, >200 días), que son los que verá el lector; las cifras de
esta tabla (cortes del análisis) quedan como referencia de control.

## 3. Decisiones tomadas

1. **Título de portada**: «Cazadores de mitos viajeros: ¿reservamos
   nuestros hoteles como creemos que lo hacemos?» (unificado en el
   briefing).
2. **Tramos de antelación**: cortes del briefing — <30, 30-90, 90-200 y
   >200 días, disjuntos — recalculados desde el CSV en `datos_web.R`.
3. **Mito 3**: gráfico por `market_segment` (`direct`, `online TA`,
   `offline TA/TO`, `corporate`), que son las etiquetas del briefing; el
   canal agregado *TA/TO* queda solo como matiz si aporta.
4. **Fotografías**: imágenes originales generadas con IA, coherentes con la
   paleta editorial, guardadas en `web/assets/`.
5. **"120.000 reservas"**: en el texto irá la cifra exacta (119.390 filas;
   117.395 en el análisis tras la limpieza).

## 4. Arquitectura técnica

Sin paso de build: se abre con doble clic o Live Server.

```
web/
  index.html            # reportaje completo (semántico, accesible)
  css/styles.css        # tipografías, paleta, layout sticky, responsive
  js/
    main.js             # init, Scrollama, triggerStepChange(stepIndex)
    scenes/portada.js   # constelación/puntos de reservas
    scenes/mito1.js     # barras/área apilada de cancelación por antelación
    scenes/mito2.js     # morphing a dispersión lead_time vs ADR
    scenes/mito3.js     # boxplots/barras por segmento
    scenes/cierre.js    # veredicto + explorador (filtros, tooltips)
    utils/tooltip.js    # tooltips vectoriales
    utils/format.js     # formatos ES (euros, %, millares)
  data/datos.json       # series agregadas, generado por R
  assets/               # fotografías y fondos
datos_web.R             # CSV → datos.json (misma limpieza que el Rmd)
```

- **CDN**: D3.js v7 + Scrollama.js. Tipografías: Playfair Display
  (titulares) + Inter o Montserrat (cuerpo).
- **Skills** (`.agents/skills/`): `d3-data-visualization` (arquitectura de
  módulos, data joins, transiciones, tooltips, pulido SVG) y
  `scrollytelling-and-parallax-data-visualization` (sticky graphic con
  Scrollama, escenas, `prefers-reduced-motion`). `gsap-scrolltrigger`
  solo si aporta a escenas ancladas; el brief pide Scrollama/
  `IntersectionObserver` como base.
- **Paleta**: fondo `#FDFBF7`; primarios `#1A5B8C` (azulejo) y `#E06D53`
  (terracota); acentos verde pino y gris neutro. Contraste AA.

## 5. Datos (rigor)

`datos_web.R` reproducirá la limpieza del Rmd (`adults < 5`,
`children/babies < 5`, `0 < adr < 1000`, estancia y personas > 0) y
exportará `web/data/datos.json` con:

- `meta`: filas, hoteles, periodo, notas de limitaciones.
- `mito1`: reservas y tasa de cancelación por tramo de antelación (cortes
  del briefing), global y por hotel; mediana de antelación por estado.
- `mito2`: ADR por tramo (n, media, mediana, p25, p75), global y por hotel;
  dispersión agregada (muestreo representativo + medias por bin de
  antelación); resumen `lead_time < 7` frente al resto.
- `mito3`: estadísticos de caja por `market_segment` (y por
  `distribution_channel` como matiz).
- `estacionalidad`: tasa de cancelación por mes, global y por hotel.
- Todo con su split `City Hotel` / `Resort Hotel` para el explorador final.

Verificación obligatoria: cada cifra del texto debe existir en el JSON y
coincidir con `hotel_bookings.Rmd`.

## 6. Fases de implementación

1. **Andamiaje**: HTML semántico + CSS (tipografías, paleta, layout sticky,
   tarjetas, navegación de progreso) con contenido estático.
2. **Datos**: `datos_web.R` → `datos.json`, contrastado con el Rmd.
3. **Portada**: constelación/puntos que cobran vida al cargar (119k puntos →
   muestreo o agregación para rendimiento).
4. **Mito 1**: barras/área apilada por tramos; animación de agrupado y
   resaltado naranja de los tramos de antelación elevada; anotaciones.
5. **Mito 2**: *morphing* de barras a dispersión (`lead_time` → `adr`);
   línea de tendencia cerca de la llegada (`lead_time < 7`); anotación del
   efecto ajustado (-2,00 €/mes).
6. **Mito 3**: cajas/barras por segmento; destacar `direct` frente a
   `offline TA/TO`; matiz del canal agregado *TA/TO*.
7. **Recuadro de estacionalidad** (abril-junio), solo si no rompe el hilo.
8. **Cierre**: "El veredicto del viajero inteligente" + explorador con
   filtros (City/Resort) y tooltips (overview → zoom/filter → details).
9. **Responsive y accesibilidad**: móvil con tarjetas sobre el SVG,
   contraste, `prefers-reduced-motion`, textos alternativos.
10. **Revisión de rigor**: checklist de cifras texto ↔ JSON ↔ Rmd,
    absolutos vs porcentajes, y limitaciones donde toque (correlación ≠
    causalidad; 2015-2017 no describe el mercado actual).

Cada fase termina con el reportaje navegable de principio a fin, sin
agujeros narrativos.

## 7. Criterios de aceptación

- Recorrer el scroll en 1440/1024/375 px sin saltos ni gráficos rotos.
- Transiciones entre escenas fluidas (sin recargar gráficos desde cero).
- Todas las cifras del texto verificadas contra el análisis.
- Sin errores en consola; carga razonable; legibilidad AA.
- Tono de reportaje de revista de viajes, no de dashboard ni de trabajo
  académico.

---

## 8. Estado de la implementación

- ✅ **Fases 1-8 completadas**: `web/` navegable de principio a fin con
  portada, Mito 1, Mito 2, Mito 3 y cierre con explorador. Verificado en
  navegador, sin errores de consola.
- ✅ **Datos**: `datos_web.R` → `web/data/datos.json` + `datos.js`. Las
  cifras de control coinciden con `hotel_bookings.Rmd`.
- ✅ **Fotografías**: las 6 imágenes generadas con IA están integradas
  (`portada`, `mito1`, `mito2`, `mito3`, `hotel-recepcion` como banda de
  respiro y `cierre` de fondo). Interruptor `CAZA.fotos` en `js/main.js`.
- ✅ **Revisión de estilo (ronda 2)**: recuadro de estacionalidad eliminado
  (decisión editorial: no conectaba con el hilo); narrativa más concisa
  (3 tarjetas por mito, sin estado gris inicial); gráficos renovados —
  lollipop → dumbbell (Mito 1), curva con degradado → nube (Mito 2) y cajas
  corregidas (Mito 3); segmentos de mercado traducidos; explorador ampliado
  (4 métricas × 3 hoteles, tooltips con todo el detalle).
- ⏳ **Pruebas finales**: revisión en tablet/móvil físico (la maquetación
  responsive está implementada) y lectura final del texto.
