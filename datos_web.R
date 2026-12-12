# ==============================================================================
# datos_web.R — Genera los datos de la web "Cazadores de mitos viajeros"
# a partir de hotel_bookings.csv, con la MISMA limpieza que hotel_bookings.Rmd,
# para que todas las cifras del reportaje sean reproducibles y rigurosas.
# Salidas: web/data/datos.json (reutilizable) y web/data/datos.js (para la web,
# funciona abriendo index.html directamente, sin servidor).
# ==============================================================================

library("jsonlite")
suppressPackageStartupMessages(library("dplyr"))

setwd("C:/repos/exploracion_pec3_visu_master_narracion_historias")

# --- 1. Carga y limpieza (idéntica a la del análisis) -------------------------
x <- read.csv("hotel_bookings.csv", stringsAsFactors = TRUE)
n_total <- nrow(x)                      # filas del CSV
x[is.na(x$children), 'children'] <- 0
x <- x[x$adults < 5 & x$children < 5 & x$babies < 5, ]
x <- x[x$adr > 0 & x$adr < 1000, ]
x <- x[(x$stays_in_week_nights + x$stays_in_weekend_nights) > 0 &
       (x$adults + x$children + x$babies) > 0, ]
n_analisis <- nrow(x)

MESES_EN <- c("January", "February", "March", "April", "May", "June", "July",
              "August", "September", "October", "November", "December")
MESES_ES <- c("enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
              "agosto", "septiembre", "octubre", "noviembre", "diciembre")
x$dia <- as.Date(paste0(x$arrival_date_year, "-",
                        match(as.character(x$arrival_date_month), MESES_EN), "-",
                        x$arrival_date_day_of_month))
x$mes_num <- as.integer(format(x$dia, "%m"))
x$cancelada01 <- as.numeric(as.character(x$is_canceled))

# Tramos de antelación del briefing (disjuntos) y de control (los del análisis)
x$tramo <- cut(x$lead_time, breaks = c(-Inf, 30, 90, 200, Inf),
               labels = c("< 30 días", "30-90 días", "90-200 días", "> 200 días"))
x$tramo_ctrl <- cut(x$lead_time, breaks = c(-Inf, 30, 90, 180, Inf),
                    labels = c("< 30 días", "31-90 días", "91-180 días", "> 180 días"))
NIVELES_TRAMO <- levels(x$tramo)

resumen_tramos <- function(df, grupo) {
  df %>%
    group_by({{grupo}}) %>%
    summarise(reservas = n(),
              canceladas = sum(cancelada01),
              no_canceladas = n() - sum(cancelada01),
              tasa_cancelacion = mean(cancelada01), .groups = "drop")
}

# --- 2. Mito 1: antelación y cancelación -------------------------------------
mito1_tramos <- resumen_tramos(x, tramo) %>%
  mutate(tramo = factor(tramo, levels = NIVELES_TRAMO)) %>% arrange(tramo)
mito1_tramos_hotel <- x %>%
  group_by(hotel, tramo) %>%
  summarise(reservas = n(), tasa_cancelacion = mean(cancelada01), .groups = "drop") %>%
  mutate(tramo = factor(tramo, levels = NIVELES_TRAMO)) %>% arrange(hotel, tramo)
mito1_control <- resumen_tramos(x, tramo_ctrl)

mito1 <- list(
  tramos = mito1_tramos,
  tramos_hotel = mito1_tramos_hotel,
  control_tramos_analisis = mito1_control,
  antelacion_mediana = list(
    cancelada = median(x$lead_time[x$cancelada01 == 1]),
    no_cancelada = median(x$lead_time[x$cancelada01 == 0])
  )
)

# --- 3. Mito 2: última hora y precio -----------------------------------------
adr_por_tramo <- function(df, grupo) {
  df %>%
    group_by({{grupo}}) %>%
    summarise(reservas = n(),
              adr_medio = mean(adr), adr_mediana = median(adr),
              adr_p25 = quantile(adr, 0.25), adr_p75 = quantile(adr, 0.75),
              .groups = "drop")
}

mito2_tramos <- adr_por_tramo(x, tramo) %>%
  mutate(tramo = factor(tramo, levels = NIVELES_TRAMO)) %>% arrange(tramo)
mito2_tramos_hotel <- x %>%
  group_by(hotel, tramo) %>%
  summarise(reservas = n(), adr_medio = mean(adr), adr_mediana = median(adr),
            .groups = "drop") %>%
  mutate(tramo = factor(tramo, levels = NIVELES_TRAMO)) %>% arrange(hotel, tramo)
mito2_control <- adr_por_tramo(x, tramo_ctrl)

set.seed(2026)
muestra <- x %>% slice_sample(n = 1500)
scatter <- data.frame(
  lead_time = muestra$lead_time,
  adr = round(muestra$adr, 2),
  hotel = as.character(muestra$hotel)
)

# Tendencia: ADR medio por tramos de 30 días de antelación
tendencia <- x %>%
  mutate(bin30 = cut(lead_time, breaks = seq(0, 750, by = 30), include.lowest = TRUE)) %>%
  group_by(bin30) %>%
  summarise(lead_time_medio = mean(lead_time), adr_medio = mean(adr),
            reservas = n(), .groups = "drop")

ultima_hora <- list(
  lt7 = list(reservas = sum(x$lead_time < 7),
             adr_medio = mean(x$adr[x$lead_time < 7]),
             adr_mediana = median(x$adr[x$lead_time < 7])),
  resto = list(reservas = sum(x$lead_time >= 7),
               adr_medio = mean(x$adr[x$lead_time >= 7]),
               adr_mediana = median(x$adr[x$lead_time >= 7]))
)

m_adr <- lm(adr ~ I(lead_time / 30) + hotel + market_segment + customer_type +
              reserved_room_type + meal + adults + children + babies +
              I(stays_in_week_nights + stays_in_weekend_nights) +
              factor(mes_num), data = x)
ic_adr <- confint.default(m_adr, parm = "I(lead_time/30)")

mito2 <- list(
  tramos = mito2_tramos,
  tramos_hotel = mito2_tramos_hotel,
  control_tramos_analisis = mito2_control,
  scatter = scatter,
  tendencia = tendencia,
  ultima_hora = ultima_hora,
  ajustado = list(
    efecto_30_dias = round(unname(coef(m_adr)["I(lead_time/30)"]), 2),
    ic_95 = round(c(unname(ic_adr[1]), unname(ic_adr[2])), 2)
  )
)

# --- 4. Mito 3: canal de compra y precio (market_segment) --------------------
box_stats <- function(df, grupo) {
  df %>%
    group_by({{grupo}}) %>%
    summarise(reservas = n(),
              min = boxplot.stats(adr)$stats[1],
              q1 = boxplot.stats(adr)$stats[2],
              mediana = median(adr),
              q3 = boxplot.stats(adr)$stats[3],
              max = boxplot.stats(adr)$stats[4],
              media = mean(adr),
              .groups = "drop") %>%
    arrange(mediana)
}

mito3 <- list(
  segmentos = box_stats(x, market_segment),
  segmentos_hotel = x %>%
    group_by(hotel, market_segment) %>%
    summarise(reservas = n(), mediana = median(adr), media = mean(adr),
              .groups = "drop"),
  canales = box_stats(x, distribution_channel)
)

# --- 5. Recuadro: estacionalidad de las cancelaciones ------------------------
estacionalidad <- list(
  meses = x %>%
    group_by(mes_num) %>%
    summarise(reservas = n(), tasa_cancelacion = mean(cancelada01), .groups = "drop") %>%
    mutate(mes = MESES_ES[mes_num]) %>% arrange(mes_num),
  meses_hotel = x %>%
    group_by(hotel, mes_num) %>%
    summarise(reservas = n(), tasa_cancelacion = mean(cancelada01), .groups = "drop") %>%
    mutate(mes = MESES_ES[mes_num]) %>% arrange(hotel, mes_num)
)

# --- 6. Cierre: explorador por hotel ----------------------------------------
cierre <- list(
  global = x %>%
    summarise(reservas = n(),
              tasa_cancelacion = mean(cancelada01),
              adr_mediana = median(adr),
              antelacion_mediana = median(lead_time)),
  hoteles = x %>%
    group_by(hotel) %>%
    summarise(reservas = n(),
              tasa_cancelacion = mean(cancelada01),
              adr_mediana = median(adr),
              antelacion_mediana = median(lead_time), .groups = "drop")
)

# --- 7. Meta -----------------------------------------------------------------
datos <- list(
  meta = list(
    titulo = "Cazadores de mitos viajeros",
    filas_csv = n_total,
    filas_analisis = n_analisis,
    periodo = list(desde = "2015-07-01", hasta = "2017-08-31"),
    hoteles = c("City Hotel", "Resort Hotel"),
    nota_rigor = paste("Cifras calculadas sobre hotel_bookings.csv con la misma",
                       "limpieza que hotel_bookings.Rmd. Datos de 2015-2017 de dos",
                       "hoteles de Portugal: no describen el mercado hotelero actual.")
  ),
  mito1 = mito1,
  mito2 = mito2,
  mito3 = mito3,
  estacionalidad = estacionalidad,
  cierre = cierre
)

# --- 8. Escritura ------------------------------------------------------------
dir.create("web/data", recursive = TRUE, showWarnings = FALSE)
json <- toJSON(datos, auto_unbox = TRUE, pretty = TRUE, digits = NA,
               na = "null")
write_json(datos, "web/data/datos.json", auto_unbox = TRUE, pretty = TRUE,
           digits = NA, na = "null")
writeLines(c("// Generado por datos_web.R: no editar a mano",
             paste0("window.CAZA_DATOS = ", json, ";")),
           "web/data/datos.js", useBytes = TRUE)

cat("OK — filas CSV:", n_total, "| filas análisis:", n_analisis, "\n")
cat("Mito1 tasas:", paste(round(100 * mito1_tramos$tasa_cancelacion, 1),
                          collapse = " / "), "\n")
cat("Mito1 control (análisis):",
    paste(round(100 * mito1_control$tasa_cancelacion, 1), collapse = " / "), "\n")
cat("Mito2 ADR tramos:", paste(round(mito2_tramos$adr_medio, 1), collapse = " / "), "\n")
cat("Mito2 control (análisis):",
    paste(round(mito2_control$adr_medio, 1), collapse = " / "), "\n")
cat("Mito2 ajustado:", mito2$ajustado$efecto_30_dias, "€ [",
    mito2$ajustado$ic_95[1], ";", mito2$ajustado$ic_95[2], "]\n")
cat("Última hora (<7d):", round(ultima_hora$lt7$adr_medio, 1), "€ vs",
    round(ultima_hora$resto$adr_medio, 1), "€\n")
cat("Mito3 medianas:", paste(mito3$segmentos$market_segment,
                             round(mito3$segmentos$mediana, 1), sep = "=", collapse = " | "), "\n")
