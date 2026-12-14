# Análisis visual de datos de reservas hoteleras

> **Reportaje publicado:** <https://fps1001.github.io/cazadores-mitos-viajeros/>
> (web interactiva «Cazadores de mitos viajeros», generada a partir de este
> análisis; su código fuente está en `web/` y se sincroniza con `publicar_web.ps1`)

Análisis exploratorio y visual del conjunto de datos de **reservas hoteleras**
(Antonio, de Almeida y Nunes, 2019) para mostrar el potencial de la
visualización de datos en la inspección y el análisis de un conjunto de datos.

El repositorio parte de un tutorial original escrito en **R**
(`hotel_bookings.R`) y ofrece:

- su traducción a **Python** como cuaderno de Jupyter (`hotel_bookings.ipynb`);
- el propio script de R reorganizado como **cuaderno de R Markdown**
  (`hotel_bookings.Rmd`), ejecutable bloque a bloque en RStudio.

Ambos cuadernos siguen la misma estructura e incluyen el diccionario de
variables del conjunto de datos, la limpieza de datos y el tratamiento de
valores atípicos, la estimación visual de la distribución de la tarifa media
diaria (ADR), el análisis de variables categóricas (incluidos gráficos
Marimekko), las series temporales de llegadas y una pequeña ingeniería de
variables basada en reglas.

## Contenido del repositorio

| Archivo | Descripción |
|---|---|
| `hotel_bookings.R` | Script original en R (Julià Minguillón, septiembre de 2026). |
| `hotel_bookings.ipynb` | Traducción del script a Python y al castellano (`pandas`, `matplotlib`, `seaborn`, `scipy`). |
| `hotel_bookings.Rmd` | El script de R dividido en bloques de código (*chunks*) en R Markdown, con comentarios y textos en castellano. |
| `hotel_bookings.csv` | Conjunto de datos: 119.390 reservas × 32 variables. |
| `hotel_bookings_paper.pdf` | Artículo de referencia del conjunto de datos. |

## El conjunto de datos

Los datos proceden del artículo de referencia incluido en el repositorio:

> Antonio, N., de Almeida, A. y Nunes, L. (2019). *Hotel booking demand
> datasets*. **Data in Brief** 22, 41–49.
> <https://doi.org/10.1016/j.dib.2018.11.126>

Puntos clave:

- Reservas de dos hoteles de Portugal: **H1**, un *resort* de la región del
  Algarve (40.060 reservas), y **H2**, un hotel urbano de Lisboa (79.330
  reservas). El CSV une ambos conjuntos y añade la columna `hotel`.
- Cada fila es una reserva hotelera, con llegada prevista entre el **1 de julio
  de 2015 y el 31 de agosto de 2017**, tanto si la estancia se produjo como si
  la reserva se acabó cancelando.
- Datos **anonimizados** (tipos de habitación, agencias y empresas aparecen como
  códigos) y extraídos del PMS (*Property Management System*) de cada hotel el
  día anterior a la llegada prevista, para evitar fugas de información.
- En `agent`, `company` y `country`, el valor `"NULL"` significa "no aplicable",
  no un dato perdido.

El significado de cada una de las 32 variables se documenta en el apartado
*Diccionario de variables* de ambos cuadernos. Para las condiciones de uso de
los datos, consultar el artículo de referencia.

## Cómo ejecutar los cuadernos

Los cuadernos asumen que el cuaderno de trabajo está en la raíz del
repositorio, para que `hotel_bookings.csv` se resuelva correctamente.

### Cuaderno de Python (`hotel_bookings.ipynb`)

Requisitos: Python 3.9 o superior.

```bash
pip install numpy pandas matplotlib seaborn scipy
jupyter notebook hotel_bookings.ipynb
```

Opcionalmente, `pip install country_converter` permite traducir los códigos de
país ISO3 a nombres; si no está instalado, el cuaderno usa un diccionario
propio con los principales países emisores.

### Cuaderno de R (`hotel_bookings.Rmd`)

Requisitos: [R](https://www.r-project.org/) y
[RStudio](https://posit.co/downloads/), más los paquetes del tutorial:

```r
install.packages(c("ggplot2", "ggstatsplot", "marimekko", "fitdistrplus",
                   "MASS", "survival", "tidyverse", "lubridate", "countrycode"))
```

Abre `hotel_bookings.Rmd` en RStudio y trabaja con él como un *R Notebook*:

- ejecutar un bloque completo: botón **Run Current Chunk** (▶) del bloque o
  **Ctrl + Shift + Intro**;
- ejecutar una línea o la selección actual: **Ctrl + Intro**;
- la salida de cada bloque aparece de forma interactiva bajo el propio bloque;
- **Knit** (Ctrl + Shift + K) genera el informe HTML completo.

Alternativamente, el script `hotel_bookings.R` puede abrirse y ejecutarse
directamente con [RStudio](https://posit.co/downloads/).

## Estructura del análisis

1. **Carga de librerías**.
2. **Carga de datos y dimensiones** (N × M).
3. **Los datos: descripción de las variables** (diccionario de las 32 columnas).
4. **Limpieza de datos y variables numéricas**: valores atípicos de `adults`,
   `children`, `babies` y `adr`, filtros operativos y estimación visual de la
   distribución del ADR (gráfico de Cullen y Frey y ajuste de Weibull, Gamma y
   Lognormal).
5. **Variables categóricas**: comparación del ADR por tipo de hotel, países de
   origen, tasas de cancelación (local frente a internacional) y gráficos
   Marimekko.
6. **Series temporales**: llegadas diarias y semanales, y fechas de volumen
   máximo.
7. **Ingeniería de variables: clasificación basada en reglas**: duración de la
   estancia, día de llegada y tipo de estancia (trabajo, fin de semana,
   paquete de una semana o vacaciones).

## Referencias

- Antonio, N., de Almeida, A. y Nunes, L. (2019). *Hotel booking demand
  datasets*. **Data in Brief** 22, 41–49.
  <https://doi.org/10.1016/j.dib.2018.11.126>
- Wickham, H. *ggplot2: Elegant Graphics for Data Analysis*.
  <https://ggplot2.tidyverse.org/> · extensiones:
  <https://exts.ggplot2.tidyverse.org/gallery/>
- Patil, I. *ggstatsplot*: "ggplot2" Graphics with Details from Statistical
  Tests. <https://indrajeetpatil.github.io/ggstatsplot/>
- *fitdistrplus*: Fitting of Nonparametric and Parametric Distributions.
  <https://cran.r-project.org/package=fitdistrplus>
- *marimekko*: Marimekko Charts. <https://cran.r-project.org/package=marimekko>
- Artículo de referencia sobre el diseño del flujo de trabajo:
  <https://ieeexplore.ieee.org/stamp/stamp.jsp?arnumber=10891192>
