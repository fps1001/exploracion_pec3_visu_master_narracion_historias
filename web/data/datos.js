// Generado por datos_web.R: no editar a mano
window.CAZA_DATOS = {
  "meta": {
    "titulo": "Cazadores de mitos viajeros",
    "filas_csv": 119390,
    "filas_analisis": 117395,
    "periodo": {
      "desde": "2015-07-01",
      "hasta": "2017-08-31"
    },
    "hoteles": ["City Hotel", "Resort Hotel"],
    "nota_rigor": "Cifras calculadas sobre hotel_bookings.csv con la misma limpieza que hotel_bookings.Rmd. Datos de 2015-2017 de dos hoteles de Portugal: no describen el mercado hotelero actual."
  },
  "mito1": {
    "tramos": [
      {
        "tramo": "< 30 días",
        "reservas": 37248,
        "canceladas": 7051,
        "no_canceladas": 30197,
        "tasa_cancelacion": 0.189298754295533
      },
      {
        "tramo": "30-90 días",
        "reservas": 29292,
        "canceladas": 11111,
        "no_canceladas": 18181,
        "tasa_cancelacion": 0.379318585279257
      },
      {
        "tramo": "90-200 días",
        "reservas": 30331,
        "canceladas": 13665,
        "no_canceladas": 16666,
        "tasa_cancelacion": 0.450529161583858
      },
      {
        "tramo": "> 200 días",
        "reservas": 20524,
        "canceladas": 12182,
        "no_canceladas": 8342,
        "tasa_cancelacion": 0.593549015786396
      }
    ],
    "tramos_hotel": [
      {
        "hotel": "City Hotel",
        "tramo": "< 30 días",
        "reservas": 22401,
        "tasa_cancelacion": 0.228159457167091
      },
      {
        "hotel": "City Hotel",
        "tramo": "30-90 días",
        "reservas": 20649,
        "tasa_cancelacion": 0.40103636979999
      },
      {
        "hotel": "City Hotel",
        "tramo": "90-200 días",
        "reservas": 20780,
        "tasa_cancelacion": 0.484359961501444
      },
      {
        "hotel": "City Hotel",
        "tramo": "> 200 días",
        "reservas": 14259,
        "tasa_cancelacion": 0.667297846973841
      },
      {
        "hotel": "Resort Hotel",
        "tramo": "< 30 días",
        "reservas": 14847,
        "tasa_cancelacion": 0.130666127837274
      },
      {
        "hotel": "Resort Hotel",
        "tramo": "30-90 días",
        "reservas": 8643,
        "tasa_cancelacion": 0.327432604419762
      },
      {
        "hotel": "Resort Hotel",
        "tramo": "90-200 días",
        "reservas": 9551,
        "tasa_cancelacion": 0.376923882315988
      },
      {
        "hotel": "Resort Hotel",
        "tramo": "> 200 días",
        "reservas": 6265,
        "tasa_cancelacion": 0.425698324022346
      }
    ],
    "control_tramos_analisis": [
      {
        "tramo_ctrl": "< 30 días",
        "reservas": 37248,
        "canceladas": 7051,
        "no_canceladas": 30197,
        "tasa_cancelacion": 0.189298754295533
      },
      {
        "tramo_ctrl": "31-90 días",
        "reservas": 29292,
        "canceladas": 11111,
        "no_canceladas": 18181,
        "tasa_cancelacion": 0.379318585279257
      },
      {
        "tramo_ctrl": "91-180 días",
        "reservas": 26304,
        "canceladas": 11802,
        "no_canceladas": 14502,
        "tasa_cancelacion": 0.44867700729927
      },
      {
        "tramo_ctrl": "> 180 días",
        "reservas": 24551,
        "canceladas": 14045,
        "no_canceladas": 10506,
        "tasa_cancelacion": 0.57207445725225
      }
    ],
    "antelacion_mediana": {
      "cancelada": 113,
      "no_cancelada": 47
    }
  },
  "mito2": {
    "tramos": [
      {
        "tramo": "< 30 días",
        "reservas": 37248,
        "adr_medio": 102.719667901632,
        "adr_mediana": 93.33,
        "adr_p25": 65,
        "adr_p75": 130
      },
      {
        "tramo": "30-90 días",
        "reservas": 29292,
        "adr_medio": 107.291487095453,
        "adr_mediana": 97,
        "adr_p25": 75,
        "adr_p75": 130
      },
      {
        "tramo": "90-200 días",
        "reservas": 30331,
        "adr_medio": 109.500155946062,
        "adr_mediana": 100.3,
        "adr_p25": 79.8,
        "adr_p75": 130
      },
      {
        "tramo": "> 200 días",
        "reservas": 20524,
        "adr_medio": 90.6205193919314,
        "adr_mediana": 87.46,
        "adr_p25": 62,
        "adr_p75": 110
      }
    ],
    "tramos_hotel": [
      {
        "hotel": "City Hotel",
        "tramo": "< 30 días",
        "reservas": 22401,
        "adr_medio": 112.581196375162,
        "adr_mediana": 104
      },
      {
        "hotel": "City Hotel",
        "tramo": "30-90 días",
        "reservas": 20649,
        "adr_medio": 107.770681873214,
        "adr_mediana": 100
      },
      {
        "hotel": "City Hotel",
        "tramo": "90-200 días",
        "reservas": 20780,
        "adr_medio": 110.235643407122,
        "adr_mediana": 105
      },
      {
        "hotel": "City Hotel",
        "tramo": "> 200 días",
        "reservas": 14259,
        "adr_medio": 91.7585216354583,
        "adr_mediana": 90
      },
      {
        "hotel": "Resort Hotel",
        "tramo": "< 30 días",
        "reservas": 14847,
        "adr_medio": 87.8406957634539,
        "adr_mediana": 66
      },
      {
        "hotel": "Resort Hotel",
        "tramo": "30-90 días",
        "reservas": 8643,
        "adr_medio": 106.146642369548,
        "adr_mediana": 84
      },
      {
        "hotel": "Resort Hotel",
        "tramo": "90-200 días",
        "reservas": 9551,
        "adr_medio": 107.899964401633,
        "adr_mediana": 86
      },
      {
        "hotel": "Resort Hotel",
        "tramo": "> 200 días",
        "reservas": 6265,
        "adr_medio": 88.0304517158819,
        "adr_mediana": 76.8
      }
    ],
    "control_tramos_analisis": [
      {
        "tramo_ctrl": "< 30 días",
        "reservas": 37248,
        "adr_medio": 102.719667901632,
        "adr_mediana": 93.33,
        "adr_p25": 65,
        "adr_p75": 130
      },
      {
        "tramo_ctrl": "31-90 días",
        "reservas": 29292,
        "adr_medio": 107.291487095453,
        "adr_mediana": 97,
        "adr_p25": 75,
        "adr_p75": 130
      },
      {
        "tramo_ctrl": "91-180 días",
        "reservas": 26304,
        "adr_medio": 109.673538625304,
        "adr_mediana": 100.3,
        "adr_p25": 79.2,
        "adr_p75": 130.035
      },
      {
        "tramo_ctrl": "> 180 días",
        "reservas": 24551,
        "adr_medio": 93.5315062522912,
        "adr_mediana": 89.98,
        "adr_p25": 62.8,
        "adr_p75": 112.5
      }
    ],
    "scatter": [
      {
        "lead_time": 320,
        "adr": 88.2,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 1,
        "adr": 37,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 118,
        "adr": 59,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 12,
        "adr": 149,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 13,
        "adr": 98,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 106,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 85,
        "adr": 117,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 99,
        "adr": 58.95,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 143,
        "adr": 108.54,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 80,
        "adr": 68,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 125,
        "adr": 117,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 289,
        "adr": 67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 312,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 123,
        "adr": 76.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 3,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 39,
        "adr": 197.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 136,
        "adr": 221.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 60,
        "adr": 90.6,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 80,
        "adr": 32.8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 17,
        "adr": 165,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 113,
        "adr": 190,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 131,
        "adr": 64.14,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 94,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 41,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 16,
        "adr": 166.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 73,
        "adr": 47.4,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 72,
        "adr": 79.65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 10,
        "adr": 51,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 82,
        "adr": 120,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 9,
        "adr": 35.12,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 325,
        "adr": 93.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 58,
        "adr": 237,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 123,
        "adr": 143.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 28,
        "adr": 90.25,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 116,
        "adr": 100,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 32,
        "adr": 124,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 61,
        "adr": 99.28,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 3,
        "adr": 79,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 188,
        "adr": 137.75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 43,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 43,
        "adr": 55.64,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 4,
        "adr": 99,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 50,
        "adr": 76.92,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 171,
        "adr": 64.83,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 6,
        "adr": 132,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 11,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 140,
        "adr": 231,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 38,
        "adr": 54,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 93,
        "adr": 80,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 351,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 119,
        "adr": 140.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 292,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 158,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 7,
        "adr": 82,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 14,
        "adr": 84,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 116,
        "adr": 238.1,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 97,
        "adr": 125,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 304,
        "adr": 90.67,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 35,
        "adr": 149,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 3,
        "adr": 185.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 38,
        "adr": 81.9,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 28,
        "adr": 113.79,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 168,
        "adr": 86,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 16,
        "adr": 105,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 173,
        "adr": 140,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 118,
        "adr": 29.16,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 100,
        "adr": 83,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 27,
        "adr": 104,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 124,
        "adr": 116.49,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 74,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 101,
        "adr": 100.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 133,
        "adr": 289.9,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 294,
        "adr": 76.8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 6,
        "adr": 56,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 177,
        "adr": 85.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 167,
        "adr": 184.05,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 30,
        "adr": 145,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 88,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 123,
        "adr": 140,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 175,
        "adr": 83.01,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 115,
        "adr": 76,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 43,
        "adr": 100.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 81,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 22,
        "adr": 80,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 130,
        "adr": 137.7,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 234,
        "adr": 145,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 45,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 197,
        "adr": 113.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 137,
        "adr": 70,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 60,
        "adr": 100.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 98,
        "adr": 97.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 12,
        "adr": 118,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 230,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 179,
        "adr": 86,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 212,
        "adr": 67.05,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 205,
        "adr": 80,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 2,
        "adr": 43,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 72,
        "adr": 41.4,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 104,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 231,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 281,
        "adr": 96,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 364,
        "adr": 66,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 12,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 333,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 10,
        "adr": 129,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 17,
        "adr": 97,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 135,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 82,
        "adr": 87,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 92,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 68,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 103,
        "adr": 120,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 48,
        "adr": 118,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 91,
        "adr": 126,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 70,
        "adr": 42,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 15,
        "adr": 115,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 54,
        "adr": 115.6,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 39,
        "adr": 98.94,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 24,
        "adr": 95.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 146,
        "adr": 237.71,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 168,
        "adr": 85,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 18,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 113,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 307,
        "adr": 138.38,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 254,
        "adr": 99,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 104,
        "adr": 160,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 100,
        "adr": 125,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 143,
        "adr": 189,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 253,
        "adr": 80.94,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 169,
        "adr": 46,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 1,
        "adr": 105,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 67,
        "adr": 115,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 86,
        "adr": 180.63,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 60,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 271,
        "adr": 72.05,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 4,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 8,
        "adr": 71,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 21,
        "adr": 159.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 38,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 37,
        "adr": 135.9,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 275,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 96,
        "adr": 80.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 136,
        "adr": 117.36,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 13,
        "adr": 38,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 36,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 66,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 67,
        "adr": 104.55,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 133,
        "adr": 85.59,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 213,
        "adr": 105.75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 32,
        "adr": 72.9,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 21,
        "adr": 107.42,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 2,
        "adr": 109,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 91.33,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 74,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 191,
        "adr": 54.9,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 150,
        "adr": 120,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 41,
        "adr": 105.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 2,
        "adr": 100.47,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 39,
        "adr": 36.45,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 29,
        "adr": 112.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 288,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 152,
        "adr": 76,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 124,
        "adr": 80,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 11,
        "adr": 122,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 2,
        "adr": 159,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 54.4,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 342,
        "adr": 71.56,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 161,
        "adr": 120,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 7,
        "adr": 92.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 14,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 100,
        "adr": 63.75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 61,
        "adr": 100.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 148,
        "adr": 79.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 139,
        "adr": 111.6,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 26,
        "adr": 132.6,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 100,
        "adr": 108,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 97,
        "adr": 120.71,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 129,
        "adr": 211.2,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 2,
        "adr": 34.4,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 108,
        "adr": 195,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 9,
        "adr": 37.8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 17,
        "adr": 110.68,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 5,
        "adr": 92,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 4,
        "adr": 232,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 34,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 42,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 72,
        "adr": 189.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 83,
        "adr": 43.57,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 2,
        "adr": 175.65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 2,
        "adr": 64.08,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 123,
        "adr": 119.85,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 158,
        "adr": 114.75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 70,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 21,
        "adr": 165,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 76,
        "adr": 50,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 148,
        "adr": 98.39,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 15,
        "adr": 85.33,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 7,
        "adr": 58,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 24,
        "adr": 216.67,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 4,
        "adr": 119,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 41,
        "adr": 70,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 316,
        "adr": 109.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 39,
        "adr": 73.81,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 2,
        "adr": 182.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 28,
        "adr": 145,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 89,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 219,
        "adr": 69.33,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 60,
        "adr": 95,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 54,
        "adr": 149.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 17,
        "adr": 180,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 4,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 171,
        "adr": 106.55,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 10,
        "adr": 266,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 25,
        "adr": 160,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 188,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 49,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 37,
        "adr": 135.9,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 275,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 112,
        "adr": 104.85,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 46,
        "adr": 99,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 13,
        "adr": 89.68,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 162,
        "adr": 117.85,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 25,
        "adr": 33.3,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 1,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 462,
        "adr": 78,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 162,
        "adr": 82,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 109,
        "adr": 112.05,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 56,
        "adr": 270,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 28,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 19,
        "adr": 189,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 8,
        "adr": 45,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 290,
        "adr": 72,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 61,
        "adr": 95.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 13,
        "adr": 89,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 414,
        "adr": 122.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 66,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 7,
        "adr": 145,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 57,
        "adr": 103.62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 215,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 11,
        "adr": 84,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 167,
        "adr": 68,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 308,
        "adr": 98.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 161,
        "adr": 186.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 79,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 37,
        "adr": 138.15,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 189,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 15,
        "adr": 219,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 20,
        "adr": 120,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 7,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 277,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 44,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 166,
        "adr": 96.79,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 152,
        "adr": 102.8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 161,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 175,
        "adr": 79.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 420,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 123,
        "adr": 171,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 111,
        "adr": 70,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 465,
        "adr": 112.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 32,
        "adr": 68,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 112,
        "adr": 76.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 164,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 19,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 129,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 16,
        "adr": 200,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 8,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 11,
        "adr": 46.4,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 15,
        "adr": 295,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 40,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 57,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 167,
        "adr": 141,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 80,
        "adr": 123,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 124,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 58,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 51,
        "adr": 108,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 46,
        "adr": 77.93,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 379,
        "adr": 72.2,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 44,
        "adr": 135,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 118,
        "adr": 96.78,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 69,
        "adr": 85.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 104,
        "adr": 125.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 67,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 183,
        "adr": 52,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 461,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 346,
        "adr": 89.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 12,
        "adr": 129,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 6,
        "adr": 152,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 89,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 386,
        "adr": 115,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 78,
        "adr": 130.58,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 2,
        "adr": 43,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 99,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 156,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 78,
        "adr": 92,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 86,
        "adr": 88.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 29,
        "adr": 132.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 38,
        "adr": 83,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 4,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 116,
        "adr": 105.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 34,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 156,
        "adr": 157.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 40,
        "adr": 55,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 105,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 277,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 155,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 204,
        "adr": 76.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 121,
        "adr": 112.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 40,
        "adr": 87.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 30,
        "adr": 53.6,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 181,
        "adr": 37,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 2,
        "adr": 104.79,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 7,
        "adr": 48,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 47,
        "adr": 89.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 142,
        "adr": 82,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 37,
        "adr": 48,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 93,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 33,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 135,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 1,
        "adr": 69.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 177,
        "adr": 82.88,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 66,
        "adr": 73.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 75,
        "adr": 190.67,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 42,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 56,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 97,
        "adr": 101.25,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 24,
        "adr": 107,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 244,
        "adr": 84.8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 7,
        "adr": 35,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 4,
        "adr": 54,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 82,
        "adr": 99.45,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 385,
        "adr": 66,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 103,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 219,
        "adr": 105,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 60,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 103,
        "adr": 73,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 24,
        "adr": 68,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 96,
        "adr": 34,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 61,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 179,
        "adr": 113.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 219,
        "adr": 108,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 17,
        "adr": 145,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 11,
        "adr": 60,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 46,
        "adr": 89.38,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 37,
        "adr": 172,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 80,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 57,
        "adr": 78.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 163,
        "adr": 159.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 201,
        "adr": 150,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 358,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 11,
        "adr": 89,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 35,
        "adr": 116.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 15,
        "adr": 180,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 429,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 61,
        "adr": 162,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 78,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 363,
        "adr": 101,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 294,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 222,
        "adr": 109.3,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 396,
        "adr": 122.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 88,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 97,
        "adr": 140.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 46,
        "adr": 25,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 322,
        "adr": 52,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 76,
        "adr": 79.56,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 60,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 7,
        "adr": 30,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 119,
        "adr": 79.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 152,
        "adr": 96.3,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 97,
        "adr": 85.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 8,
        "adr": 42,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 193,
        "adr": 149,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 10,
        "adr": 136.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 22,
        "adr": 223,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 247,
        "adr": 73.95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 156,
        "adr": 228.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 238,
        "adr": 140.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 124,
        "adr": 209,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 39,
        "adr": 109,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 258,
        "adr": 62.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 93,
        "adr": 71.93,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 56,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 368,
        "adr": 112.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 122,
        "adr": 76.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 78,
        "adr": 147.9,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 101,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 220,
        "adr": 61.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 110,
        "adr": 200,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 292,
        "adr": 70,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 107,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 3,
        "adr": 89.45,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 34,
        "adr": 89.54,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 195,
        "adr": 153.38,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 16,
        "adr": 26.26,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 45,
        "adr": 150,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 27,
        "adr": 207,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 6,
        "adr": 163,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 9,
        "adr": 39,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 287,
        "adr": 62.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 28,
        "adr": 144.33,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 83,
        "adr": 103.7,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 393,
        "adr": 70.53,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 155,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 59,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 58,
        "adr": 79.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 89,
        "adr": 110.43,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 336,
        "adr": 74,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 1,
        "adr": 115,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 6,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 211,
        "adr": 85,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 34,
        "adr": 191,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 90,
        "adr": 78.63,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 14,
        "adr": 148.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 37,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 10,
        "adr": 97,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 36,
        "adr": 135.9,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 73,
        "adr": 62.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 224,
        "adr": 66,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 418,
        "adr": 107,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 38,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 80,
        "adr": 93.6,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 163,
        "adr": 47,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 191,
        "adr": 153.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 89,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 39,
        "adr": 107,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 91,
        "adr": 166,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 99,
        "adr": 81,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 50,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 349,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 96,
        "adr": 118.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 170,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 32,
        "adr": 57,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 208,
        "adr": 157,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 39,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 276,
        "adr": 61,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 96,
        "adr": 133,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 214,
        "adr": 66.6,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 293,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 342,
        "adr": 80.81,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 69,
        "adr": 85.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 115,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 153,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 3,
        "adr": 63.88,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 6,
        "adr": 31.45,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 6,
        "adr": 120,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 7,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 105,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 120,
        "adr": 136.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 81,
        "adr": 112.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 100,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 3,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 16,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 75,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 262,
        "adr": 62.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 72,
        "adr": 73.33,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 40,
        "adr": 72.76,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 92,
        "adr": 170,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 44,
        "adr": 66.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 34,
        "adr": 100.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 17,
        "adr": 107.09,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 21,
        "adr": 79,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 181,
        "adr": 101.75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 11,
        "adr": 50,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 3,
        "adr": 34,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 7,
        "adr": 164,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 12,
        "adr": 247,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 88,
        "adr": 112.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 95,
        "adr": 90.95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 151,
        "adr": 119.97,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 136,
        "adr": 113.4,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 144,
        "adr": 62,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 393,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 173,
        "adr": 84.43,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 20,
        "adr": 89,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 89,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 127,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 152,
        "adr": 46.8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 175,
        "adr": 94.23,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 15,
        "adr": 77.35,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 68,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 167,
        "adr": 44.8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 148,
        "adr": 77.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 75,
        "adr": 80.75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 49,
        "adr": 137.7,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 462,
        "adr": 112.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 37,
        "adr": 149.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 113,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 30,
        "adr": 88,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 6,
        "adr": 73,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 20,
        "adr": 143,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 61,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 333,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 95,
        "adr": 111.31,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 241,
        "adr": 71.2,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 18,
        "adr": 137.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 6,
        "adr": 34,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 12,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 162,
        "adr": 152.43,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 244,
        "adr": 64.21,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 45,
        "adr": 152,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 70,
        "adr": 42,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 30,
        "adr": 136,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 132,
        "adr": 99,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 359,
        "adr": 224.39,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 12,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 197,
        "adr": 110.43,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 144,
        "adr": 66.63,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 253,
        "adr": 54,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 185,
        "adr": 105.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 118,
        "adr": 118.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 69,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 31,
        "adr": 98.93,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 263,
        "adr": 86.63,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 208,
        "adr": 104.62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 86,
        "adr": 90.9,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 175,
        "adr": 200,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 339,
        "adr": 80,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 47,
        "adr": 99.9,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 219,
        "adr": 110.7,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 1,
        "adr": 30,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 7,
        "adr": 129,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 72,
        "adr": 85.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 101,
        "adr": 98,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 134,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 170,
        "adr": 110,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 86,
        "adr": 86,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 222,
        "adr": 117,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 207,
        "adr": 106.25,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 320,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 153,
        "adr": 120,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 320,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 265,
        "adr": 115,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 255,
        "adr": 135,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 181,
        "adr": 120,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 68,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 290,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 33,
        "adr": 220.33,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 31,
        "adr": 78,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 5,
        "adr": 40,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 336,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 71,
        "adr": 120,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 268,
        "adr": 78,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 178,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 3,
        "adr": 138.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 156,
        "adr": 94.91,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 143,
        "adr": 36.05,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 15,
        "adr": 84,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 2,
        "adr": 55,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 33,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 6,
        "adr": 34.4,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 189,
        "adr": 91.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 112,
        "adr": 146.7,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 36,
        "adr": 244,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 62,
        "adr": 104,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 129,
        "adr": 125,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 73,
        "adr": 172,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 38,
        "adr": 88.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 234,
        "adr": 68,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 159,
        "adr": 55.8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 42,
        "adr": 151,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 20,
        "adr": 156,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 292,
        "adr": 38,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 277,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 264,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 96,
        "adr": 94.35,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 140,
        "adr": 50,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 14,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 181,
        "adr": 130.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 405,
        "adr": 114.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 40,
        "adr": 109.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 94,
        "adr": 125,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 86,
        "adr": 123,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 32,
        "adr": 140.7,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 236,
        "adr": 59.4,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 5,
        "adr": 29,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 106,
        "adr": 126.88,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 11,
        "adr": 88,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 420,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 364,
        "adr": 66,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 160,
        "adr": 71.6,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 236,
        "adr": 48,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 140,
        "adr": 50,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 74,
        "adr": 101.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 102,
        "adr": 132.6,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 286,
        "adr": 62.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 192,
        "adr": 244,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 67,
        "adr": 141,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 131,
        "adr": 90.07,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 159,
        "adr": 70.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 177,
        "adr": 101.95,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 244,
        "adr": 8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 71,
        "adr": 120,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 49,
        "adr": 60,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 148,
        "adr": 148.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 16,
        "adr": 170,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 131,
        "adr": 144.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 88,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 322,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 130,
        "adr": 118.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 58,
        "adr": 92,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 31,
        "adr": 62.88,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 113,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 50,
        "adr": 51,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 131,
        "adr": 85.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 16,
        "adr": 161.43,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 319,
        "adr": 74.25,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 93,
        "adr": 90.95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 86,
        "adr": 231,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 96,
        "adr": 43.2,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 318,
        "adr": 155,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 172,
        "adr": 52.46,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 27,
        "adr": 256.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 88,
        "adr": 79.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 61,
        "adr": 85.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 89,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 205,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 40,
        "adr": 48,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 319,
        "adr": 71.29,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 104,
        "adr": 170,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 144,
        "adr": 123.21,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 71,
        "adr": 176.67,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 77,
        "adr": 150,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 110,
        "adr": 101.58,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 122,
        "adr": 117,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 159,
        "adr": 39.13,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 93,
        "adr": 150.56,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 182,
        "adr": 95.86,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 67,
        "adr": 75.83,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 352,
        "adr": 67.58,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 90,
        "adr": 179.63,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 391,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 36,
        "adr": 224,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 22,
        "adr": 161.4,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 170,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 140,
        "adr": 93.6,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 342,
        "adr": 170,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 3,
        "adr": 36.8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 134,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 169,
        "adr": 148.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 53,
        "adr": 93.6,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 20,
        "adr": 85,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 79,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 85,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 48,
        "adr": 183,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 155,
        "adr": 86.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 15,
        "adr": 217,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 21,
        "adr": 108,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 94,
        "adr": 146.7,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 19,
        "adr": 220.6,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 29,
        "adr": 42.11,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 96,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 8,
        "adr": 98,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 151,
        "adr": 104.55,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 4,
        "adr": 240,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 219,
        "adr": 105,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 301,
        "adr": 101.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 5,
        "adr": 96,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 5,
        "adr": 42,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 261,
        "adr": 96,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 17,
        "adr": 53.63,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 226,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 15,
        "adr": 146,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 207,
        "adr": 250,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 4,
        "adr": 170,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 115,
        "adr": 195,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 87.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 52,
        "adr": 100.33,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 315,
        "adr": 160,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 15,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 264,
        "adr": 99,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 13,
        "adr": 75,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 261,
        "adr": 130.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 35,
        "adr": 96.3,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 206,
        "adr": 53.79,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 23,
        "adr": 104,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 184,
        "adr": 76.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 8,
        "adr": 129,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 140,
        "adr": 225.2,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 245,
        "adr": 86,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 97,
        "adr": 104,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 140,
        "adr": 94.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 146,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 43,
        "adr": 116,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 78,
        "adr": 100.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 179,
        "adr": 108.9,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 50,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 106,
        "adr": 84,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 275,
        "adr": 162.68,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 218,
        "adr": 123,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 19,
        "adr": 85,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 69,
        "adr": 139.57,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 17,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 185,
        "adr": 139.52,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 115,
        "adr": 77.18,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 156,
        "adr": 96,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 111,
        "adr": 146.7,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 341,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 233,
        "adr": 96,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 137,
        "adr": 70,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 170,
        "adr": 90,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 2,
        "adr": 166.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 58,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 1,
        "adr": 107,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 222,
        "adr": 115.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 626,
        "adr": 62.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 69,
        "adr": 120,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 496,
        "adr": 62.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 77,
        "adr": 180,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 137,
        "adr": 70,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 72,
        "adr": 108,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 2,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 316,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 9,
        "adr": 119.08,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 19,
        "adr": 190,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 61,
        "adr": 135,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 31,
        "adr": 103.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 13,
        "adr": 96.25,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 157,
        "adr": 250,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 171,
        "adr": 102,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 63,
        "adr": 131.75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 304,
        "adr": 89,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 67,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 38,
        "adr": 110.53,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 2,
        "adr": 159.07,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 17,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 18,
        "adr": 40,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 35,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 213,
        "adr": 178.28,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 13,
        "adr": 70,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 157,
        "adr": 108,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 20,
        "adr": 254,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 69,
        "adr": 120,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 42,
        "adr": 80.76,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 8,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 18,
        "adr": 60,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 1,
        "adr": 112,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 74,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 10,
        "adr": 78,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 179,
        "adr": 127.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 52,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 47,
        "adr": 153.57,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 260,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 86,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 320,
        "adr": 37.8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 66,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 45,
        "adr": 140,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 15,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 45,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 5,
        "adr": 38,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 275,
        "adr": 50,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 124,
        "adr": 136.29,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 211,
        "adr": 89,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 129,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 71,
        "adr": 108,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 45,
        "adr": 68,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 43,
        "adr": 88,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 44,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 316,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 223,
        "adr": 70,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 153,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 143,
        "adr": 299.2,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 3,
        "adr": 67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 20,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 21,
        "adr": 139,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 25,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 76,
        "adr": 100.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 135,
        "adr": 68,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 104,
        "adr": 160,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 22,
        "adr": 85,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 203,
        "adr": 119.16,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 60,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 29,
        "adr": 37,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 214,
        "adr": 54,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 181,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 230,
        "adr": 81.9,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 96,
        "adr": 118.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 193.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 2,
        "adr": 68,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 153,
        "adr": 36,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 131,
        "adr": 87.03,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 40,
        "adr": 160,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 218,
        "adr": 215.86,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 50,
        "adr": 94.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 32,
        "adr": 108,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 295,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 22,
        "adr": 198.88,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 41,
        "adr": 92,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 103,
        "adr": 205,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 157,
        "adr": 106.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 147,
        "adr": 165,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 106,
        "adr": 92.28,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 66,
        "adr": 135,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 287,
        "adr": 44.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 72,
        "adr": 85.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 21,
        "adr": 102,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 175,
        "adr": 155.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 61,
        "adr": 78.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 89,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 208,
        "adr": 58.95,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 113,
        "adr": 57.54,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 51,
        "adr": 106.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 299,
        "adr": 201.6,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 12,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 24,
        "adr": 68,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 177,
        "adr": 68.68,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 31,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 15,
        "adr": 160,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 2,
        "adr": 93.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 4,
        "adr": 239.08,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 163,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 337,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 51,
        "adr": 108,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 122,
        "adr": 109,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 6,
        "adr": 136,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 178,
        "adr": 107.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 17,
        "adr": 129.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 178,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 60,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 78,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 38,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 31,
        "adr": 80.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 40,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 10,
        "adr": 120,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 22,
        "adr": 293.75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 66,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 317,
        "adr": 120,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 10,
        "adr": 28.1,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 65,
        "adr": 262.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 65,
        "adr": 149.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 95,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 47,
        "adr": 81.9,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 208,
        "adr": 122.86,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 72,
        "adr": 48.75,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 1,
        "adr": 34.4,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 489,
        "adr": 62.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 21,
        "adr": 124.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 240,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 50,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 305,
        "adr": 89,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 259,
        "adr": 40.05,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 134,
        "adr": 93.6,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 8,
        "adr": 127,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 84,
        "adr": 127,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 205,
        "adr": 90.95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 144,
        "adr": 140.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 162,
        "adr": 108,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 138,
        "adr": 117.3,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 184,
        "adr": 122.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 167,
        "adr": 96.9,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 27,
        "adr": 54,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 27,
        "adr": 108,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 219,
        "adr": 52,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 242,
        "adr": 100.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 68,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 146,
        "adr": 68.43,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 47,
        "adr": 164,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 150,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 188,
        "adr": 90.95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 35,
        "adr": 73.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 83,
        "adr": 98.76,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 40,
        "adr": 134.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 284,
        "adr": 104.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 176,
        "adr": 85.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 190,
        "adr": 70,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 16,
        "adr": 82.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 20,
        "adr": 149,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 132,
        "adr": 144,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 28,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 46,
        "adr": 204,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 30,
        "adr": 94.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 126,
        "adr": 130.67,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 259,
        "adr": 40.05,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 165,
        "adr": 237,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 149,
        "adr": 256.75,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 63,
        "adr": 76,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 95,
        "adr": 150,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 153,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 13,
        "adr": 137.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 209,
        "adr": 182,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 106,
        "adr": 154,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 27,
        "adr": 104.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 38,
        "adr": 77.23,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 132,
        "adr": 259,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 78,
        "adr": 214,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 183,
        "adr": 120,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 6,
        "adr": 42,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 27,
        "adr": 123.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 8,
        "adr": 91.18,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 94,
        "adr": 115,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 95,
        "adr": 98,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 15,
        "adr": 108,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 271,
        "adr": 125.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 145,
        "adr": 93.8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 29,
        "adr": 68.77,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 22,
        "adr": 224,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 164,
        "adr": 60,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 139,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 12,
        "adr": 115.12,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 221,
        "adr": 74,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 85,
        "adr": 140.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 68,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 46,
        "adr": 128.6,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 239,
        "adr": 60,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 51.21,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 141,
        "adr": 80.75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 78,
        "adr": 132.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 195,
        "adr": 241.6,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 265,
        "adr": 115,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 302,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 7,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 102,
        "adr": 72.25,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 97.56,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 2,
        "adr": 59.4,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 26,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 105,
        "adr": 138,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 13,
        "adr": 369,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 47,
        "adr": 72.36,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 129,
        "adr": 127.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 7,
        "adr": 79.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 302,
        "adr": 81,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 2,
        "adr": 52.4,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 55,
        "adr": 154,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 40,
        "adr": 39,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 42,
        "adr": 230,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 521,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 131,
        "adr": 85.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 11,
        "adr": 43.2,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 4,
        "adr": 35,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 31,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 468,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 102,
        "adr": 63,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 86,
        "adr": 100.48,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 91,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 11,
        "adr": 91,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 92,
        "adr": 120.58,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 54,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 2,
        "adr": 70,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 23,
        "adr": 119,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 72,
        "adr": 115,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 51,
        "adr": 149,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 124,
        "adr": 143.28,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 20,
        "adr": 118,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 120,
        "adr": 210.14,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 44,
        "adr": 112.91,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 150,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 45,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 135,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 220,
        "adr": 134.43,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 136,
        "adr": 125,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 10,
        "adr": 158.4,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 36,
        "adr": 64,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 107,
        "adr": 124.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 215,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 76,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 21,
        "adr": 125.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 12,
        "adr": 41.4,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 9,
        "adr": 35,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 249,
        "adr": 85,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 14,
        "adr": 118,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 25,
        "adr": 124.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 12,
        "adr": 187.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 7,
        "adr": 125.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 272,
        "adr": 62.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 83,
        "adr": 60,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 244,
        "adr": 85.85,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 147,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 67,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 37,
        "adr": 142.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 346,
        "adr": 115,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 171,
        "adr": 36,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 350,
        "adr": 140,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 28,
        "adr": 214,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 279,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 5,
        "adr": 117,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 129,
        "adr": 131.1,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 97,
        "adr": 115,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 103,
        "adr": 74.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 58,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 134,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 192,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 70,
        "adr": 99,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 22,
        "adr": 80,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 46,
        "adr": 79.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 56,
        "adr": 60,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 85,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 74,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 224,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 137,
        "adr": 105.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 156,
        "adr": 30,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 25,
        "adr": 88.76,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 183,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 39,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 128,
        "adr": 130.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 78,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 203,
        "adr": 60.13,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 179,
        "adr": 52.2,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 305,
        "adr": 53.1,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 108,
        "adr": 108,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 8,
        "adr": 128,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 11,
        "adr": 153.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 121,
        "adr": 54,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 179,
        "adr": 109.2,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 90,
        "adr": 77.6,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 104,
        "adr": 114,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 225,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 157,
        "adr": 116.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 51,
        "adr": 209,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 121,
        "adr": 155,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 11,
        "adr": 196,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 26,
        "adr": 89,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 7,
        "adr": 100,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 5,
        "adr": 117.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 39,
        "adr": 129,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 133,
        "adr": 118.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 28,
        "adr": 118.15,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 28,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 6,
        "adr": 118,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 36,
        "adr": 130.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 73,
        "adr": 205.38,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 337,
        "adr": 66.28,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 3,
        "adr": 89,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 85,
        "adr": 98,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 122,
        "adr": 222.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 123,
        "adr": 88,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 90,
        "adr": 74.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 30,
        "adr": 49,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 117,
        "adr": 22.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 29,
        "adr": 55.89,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 153,
        "adr": 115.56,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 187,
        "adr": 86.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 275,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 52,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 89,
        "adr": 80.75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 16,
        "adr": 152,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 23,
        "adr": 45.37,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 95,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 51,
        "adr": 187.11,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 22,
        "adr": 145,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 2,
        "adr": 72.75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 109,
        "adr": 43.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 89,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 22,
        "adr": 160,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 116,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 155,
        "adr": 56,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 357,
        "adr": 176,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 69,
        "adr": 76.08,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 12,
        "adr": 242,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 629,
        "adr": 59,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 278,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 271,
        "adr": 87.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 138,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 54,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 85,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 45,
        "adr": 82,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 89,
        "adr": 83.66,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 23,
        "adr": 119,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 25,
        "adr": 139,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 405,
        "adr": 91.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 222,
        "adr": 83.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 55,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 82,
        "adr": 171,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 281,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 223,
        "adr": 78.35,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 198,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 69,
        "adr": 135.9,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 9,
        "adr": 70,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 57,
        "adr": 108,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 272,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 64,
        "adr": 149.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 45,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 1,
        "adr": 110.71,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 280,
        "adr": 80.1,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 34,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 41,
        "adr": 168.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 75,
        "adr": 68,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 55,
        "adr": 79,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 137,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 42,
        "adr": 80.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 210,
        "adr": 86,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 12,
        "adr": 85,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 5,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 239,
        "adr": 89.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 128,
        "adr": 115,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 2,
        "adr": 205,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 35,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 31,
        "adr": 71.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 37,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 7,
        "adr": 27,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 10,
        "adr": 117.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 11,
        "adr": 340.71,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 334,
        "adr": 64.1,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 7,
        "adr": 48,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 225,
        "adr": 141,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 106,
        "adr": 97.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 10,
        "adr": 116,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 16,
        "adr": 63,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 5,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 94,
        "adr": 134,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 36,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 19,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 65,
        "adr": 86,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 457,
        "adr": 122.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 156,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 54,
        "adr": 36.45,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 18,
        "adr": 120,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 35,
        "adr": 91.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 121,
        "adr": 135,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 461,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 6,
        "adr": 149.33,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 64,
        "adr": 140.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 92,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 94,
        "adr": 153,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 35,
        "adr": 104.85,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 133,
        "adr": 58.2,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 121,
        "adr": 72.25,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 31,
        "adr": 48,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 38,
        "adr": 6,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 76,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 161,
        "adr": 148.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 200,
        "adr": 86,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 105,
        "adr": 64.9,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 35,
        "adr": 150.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 405,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 6,
        "adr": 42,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 84,
        "adr": 52.85,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 18,
        "adr": 178,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 69,
        "adr": 88.83,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 55,
        "adr": 60.98,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 303,
        "adr": 91.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 218,
        "adr": 117.19,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 132,
        "adr": 37,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 386,
        "adr": 51,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 40,
        "adr": 190,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 63,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 9,
        "adr": 56.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 110,
        "adr": 90.95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 209,
        "adr": 162,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 44,
        "adr": 133.33,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 103,
        "adr": 94.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 19,
        "adr": 102,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 98,
        "adr": 75.36,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 38,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 84,
        "adr": 160,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 43,
        "adr": 88.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 100,
        "adr": 132.18,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 288,
        "adr": 71,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 140,
        "adr": 80.75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 244,
        "adr": 8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 305,
        "adr": 89,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 96,
        "adr": 76.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 55,
        "adr": 93.6,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 305,
        "adr": 116.57,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 471,
        "adr": 47,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 465,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 96,
        "adr": 84.58,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 177,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 218,
        "adr": 54,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 49,
        "adr": 93.15,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 27,
        "adr": 118,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 70,
        "adr": 154.98,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 39,
        "adr": 109,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 24,
        "adr": 120,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 163,
        "adr": 115,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 309,
        "adr": 62.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 52,
        "adr": 76.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 84,
        "adr": 150.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 22,
        "adr": 89,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 12,
        "adr": 98,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 85,
        "adr": 144,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 81,
        "adr": 123,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 6,
        "adr": 201,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 19,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 163,
        "adr": 166.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 41,
        "adr": 88,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 16,
        "adr": 142,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 3,
        "adr": 57,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 30,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 132,
        "adr": 143.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 56,
        "adr": 194.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 2,
        "adr": 124,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 14,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 61,
        "adr": 149.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 7,
        "adr": 60,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 100,
        "adr": 146.7,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 108,
        "adr": 79.85,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 65,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 15,
        "adr": 173,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 221,
        "adr": 85.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 145,
        "adr": 95.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 177,
        "adr": 99.9,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 98,
        "adr": 224.43,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 82,
        "adr": 176.8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 157,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 61,
        "adr": 87.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 208,
        "adr": 83.85,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 37,
        "adr": 277.67,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 15,
        "adr": 79,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 75,
        "adr": 123,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 120,
        "adr": 76,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 105,
        "adr": 150.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 9,
        "adr": 47.36,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 48,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 213,
        "adr": 54.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 105,
        "adr": 18.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 15,
        "adr": 119,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 368,
        "adr": 80.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 18,
        "adr": 78.54,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 289,
        "adr": 64,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 49.07,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 42,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 51,
        "adr": 30,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 60,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 129,
        "adr": 93.6,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 288,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 82,
        "adr": 142.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 39,
        "adr": 101.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 43,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 116,
        "adr": 59.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 192,
        "adr": 48.75,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 166,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 405,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 20,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 23,
        "adr": 225,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 54,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 134,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 8,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 17,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 9,
        "adr": 160,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 136,
        "adr": 181,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 162,
        "adr": 84,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 109,
        "adr": 121,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 80,
        "adr": 137.7,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 286,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 213,
        "adr": 104,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 16,
        "adr": 84,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 55,
        "adr": 88.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 59,
        "adr": 79.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 64,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 95,
        "adr": 98,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 96,
        "adr": 8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 11,
        "adr": 170,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 23,
        "adr": 49.8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 97,
        "adr": 140,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 222,
        "adr": 42.19,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 241,
        "adr": 69.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 162,
        "adr": 139.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 242,
        "adr": 96.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 118,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 230,
        "adr": 135.9,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 9,
        "adr": 153,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 117,
        "adr": 123.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 168,
        "adr": 189,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 114,
        "adr": 207,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 75,
        "adr": 114.3,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 40,
        "adr": 204,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 97,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 245,
        "adr": 110,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 43,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 203,
        "adr": 90,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 41,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 89,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 175,
        "adr": 164.7,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 9,
        "adr": 65,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 204,
        "adr": 76.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 193,
        "adr": 36.2,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 94,
        "adr": 73.95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 198,
        "adr": 54,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 148,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 322,
        "adr": 92,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 24,
        "adr": 63,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 324,
        "adr": 131.4,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 40,
        "adr": 100.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 30,
        "adr": 140,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 18,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 106,
        "adr": 84,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 214,
        "adr": 81,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 76,
        "adr": 71.05,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 9,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 335,
        "adr": 55,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 103,
        "adr": 73,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 31,
        "adr": 99,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 27,
        "adr": 132.24,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 72,
        "adr": 101.21,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 56,
        "adr": 132.25,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 112,
        "adr": 191.43,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 221,
        "adr": 83.43,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 117,
        "adr": 219,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 2,
        "adr": 88.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 13,
        "adr": 74.8,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 91,
        "adr": 126,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 234,
        "adr": 119.85,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 57,
        "adr": 300.86,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 141,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 105,
        "adr": 162,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 46,
        "adr": 149.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 7,
        "adr": 160,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 76,
        "adr": 80.75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 8,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 7,
        "adr": 125,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 8,
        "adr": 128,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 89,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 187,
        "adr": 143.1,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 113,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 246,
        "adr": 79.05,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 5,
        "adr": 189,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 20,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 123,
        "adr": 60,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 2,
        "adr": 140,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 20,
        "adr": 211,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 18,
        "adr": 166,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 135,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 93,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 163,
        "adr": 99.45,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 103,
        "adr": 124.53,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 247,
        "adr": 73.47,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 99,
        "adr": 32,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 143,
        "adr": 84,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 262,
        "adr": 73.95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 68,
        "adr": 144,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 12,
        "adr": 80,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 6,
        "adr": 26,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 207,
        "adr": 37.8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 30,
        "adr": 70.97,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 56,
        "adr": 185,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 264,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 174,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 55,
        "adr": 86.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 43,
        "adr": 90.9,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 6,
        "adr": 88,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 42,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 53,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 7,
        "adr": 60,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 161,
        "adr": 130.78,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 73,
        "adr": 100,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 129,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 193,
        "adr": 224,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 60,
        "adr": 110.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 72,
        "adr": 162,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 48,
        "adr": 140,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 2,
        "adr": 67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 98,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 213,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 140,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 82,
        "adr": 66,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 182,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 39,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 136,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 57,
        "adr": 112.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 323,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 282,
        "adr": 76.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 181,
        "adr": 250,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 161,
        "adr": 130.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 23,
        "adr": 104,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 145,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 138,
        "adr": 187,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 22,
        "adr": 85,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 40,
        "adr": 74.61,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 259,
        "adr": 40.05,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 11,
        "adr": 100.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 68,
        "adr": 98.94,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 77,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 119,
        "adr": 102.6,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 61,
        "adr": 80,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 131,
        "adr": 148.14,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 151,
        "adr": 164.05,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 97,
        "adr": 140,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 55,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 72,
        "adr": 96,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 70,
        "adr": 135,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 9,
        "adr": 65,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 51,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 250,
        "adr": 125.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 15,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 103,
        "adr": 115,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 28,
        "adr": 68,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 34,
        "adr": 90,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 32,
        "adr": 176.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 198,
        "adr": 105.91,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 239,
        "adr": 80,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 29,
        "adr": 84.65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 115,
        "adr": 126,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 81,
        "adr": 79.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 99,
        "adr": 135,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 177,
        "adr": 55.8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 95,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 3,
        "adr": 101,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 139,
        "adr": 107.1,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 19,
        "adr": 147.67,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 2,
        "adr": 43.2,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 28,
        "adr": 109,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 79,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 7,
        "adr": 156,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 54,
        "adr": 121.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 3,
        "adr": 30,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 26,
        "adr": 77,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 69,
        "adr": 85.67,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 83,
        "adr": 113.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 239,
        "adr": 112.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 11,
        "adr": 116,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 3,
        "adr": 79,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 8,
        "adr": 171,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 9,
        "adr": 88,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 91,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 12,
        "adr": 126,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 289,
        "adr": 77.61,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 316,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 418,
        "adr": 75,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 176,
        "adr": 125,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 545,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 8,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 236,
        "adr": 107.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 3,
        "adr": 84,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 189,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 60,
        "adr": 43.65,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 151,
        "adr": 71,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 64,
        "adr": 115.03,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 49,
        "adr": 105,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 72,
        "adr": 119,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 137,
        "adr": 103.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 342,
        "adr": 80.81,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 192,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 83,
        "adr": 216.5,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 68,
        "adr": 208,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 109,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 2,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 85,
        "adr": 81.9,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 33,
        "adr": 130,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 54,
        "adr": 60,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 58,
        "adr": 198,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 98,
        "adr": 190,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 208,
        "adr": 85.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 47,
        "adr": 76.8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 2,
        "adr": 85,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 33,
        "adr": 40,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 26,
        "adr": 160,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 16,
        "adr": 170,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 25,
        "adr": 96,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 4,
        "adr": 141,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 17,
        "adr": 166,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 305,
        "adr": 179,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 107,
        "adr": 125,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 16,
        "adr": 63,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 238,
        "adr": 70.4,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 72,
        "adr": 134,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 245,
        "adr": 80,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 1,
        "adr": 95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 38,
        "adr": 170.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 41,
        "adr": 85.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 41,
        "adr": 54.4,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 28,
        "adr": 133.95,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 39,
        "adr": 112,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 207,
        "adr": 98.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 178,
        "adr": 131.67,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 31,
        "adr": 54,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 264,
        "adr": 64.8,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 277,
        "adr": 107.1,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 207,
        "adr": 75.6,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 5,
        "adr": 190,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 6,
        "adr": 83.67,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 246,
        "adr": 122.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 29,
        "adr": 104,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 67,
        "adr": 122.6,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 139,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 29,
        "adr": 68.34,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 37,
        "adr": 94.18,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 115,
        "adr": 106,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 89,
        "adr": 170,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 5,
        "adr": 65,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 25,
        "adr": 46,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 58,
        "adr": 79.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 83,
        "adr": 87,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 102,
        "adr": 101.5,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 189,
        "adr": 100,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 47,
        "adr": 205,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 0,
        "adr": 133.3,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 71,
        "adr": 120,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 164,
        "adr": 160,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 66,
        "adr": 122.04,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 35,
        "adr": 128.4,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 67,
        "adr": 81.9,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 379,
        "adr": 62,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 56,
        "adr": 85,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 2,
        "adr": 97,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 0,
        "adr": 54,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 289,
        "adr": 13,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 32,
        "adr": 40,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 1,
        "adr": 179,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 6,
        "adr": 166,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 51,
        "adr": 96,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 45,
        "adr": 204,
        "hotel": "Resort Hotel"
      },
      {
        "lead_time": 175,
        "adr": 129.2,
        "hotel": "City Hotel"
      },
      {
        "lead_time": 1,
        "adr": 211,
        "hotel": "City Hotel"
      }
    ],
    "tendencia": [
      {
        "bin30": "[0,30]",
        "lead_time_medio": 10.1727878006873,
        "adr_medio": 102.719667901632,
        "reservas": 37248
      },
      {
        "bin30": "(30,60]",
        "lead_time_medio": 44.3539596596656,
        "adr_medio": 107.186820967454,
        "reservas": 16807
      },
      {
        "bin30": "(60,90]",
        "lead_time_medio": 74.794793752503,
        "adr_medio": 107.432386063276,
        "reservas": 12485
      },
      {
        "bin30": "(90,120]",
        "lead_time_medio": 104.804236880116,
        "adr_medio": 108.158937891189,
        "reservas": 10385
      },
      {
        "bin30": "(120,150]",
        "lead_time_medio": 135.237560192616,
        "adr_medio": 109.150608717126,
        "reservas": 8099
      },
      {
        "bin30": "(150,180]",
        "lead_time_medio": 165.124296675192,
        "adr_medio": 112.226523017903,
        "reservas": 7820
      },
      {
        "bin30": "(180,210]",
        "lead_time_medio": 194.437344692936,
        "adr_medio": 106.889178203763,
        "reservas": 5634
      },
      {
        "bin30": "(210,240]",
        "lead_time_medio": 223.687339706225,
        "adr_medio": 99.069344835626,
        "reservas": 4289
      },
      {
        "bin30": "(240,270]",
        "lead_time_medio": 255.463083284111,
        "adr_medio": 91.4254075605434,
        "reservas": 3386
      },
      {
        "bin30": "(270,300]",
        "lead_time_medio": 283.487232169064,
        "adr_medio": 85.7122600528324,
        "reservas": 3407
      },
      {
        "bin30": "(300,330]",
        "lead_time_medio": 313.863138686131,
        "adr_medio": 88.5334233576642,
        "reservas": 2740
      },
      {
        "bin30": "(330,360]",
        "lead_time_medio": 343.832254267216,
        "adr_medio": 91.8916715715127,
        "reservas": 1699
      },
      {
        "bin30": "(360,390]",
        "lead_time_medio": 375.320715036803,
        "adr_medio": 76.007770767613,
        "reservas": 951
      },
      {
        "bin30": "(390,420]",
        "lead_time_medio": 405.005760368664,
        "adr_medio": 85.1320046082949,
        "reservas": 868
      },
      {
        "bin30": "(420,450]",
        "lead_time_medio": 434.190476190476,
        "adr_medio": 79.5394409937888,
        "reservas": 483
      },
      {
        "bin30": "(450,480]",
        "lead_time_medio": 463.685557586837,
        "adr_medio": 85.8254844606947,
        "reservas": 547
      },
      {
        "bin30": "(480,510]",
        "lead_time_medio": 497.625899280576,
        "adr_medio": 75.501582733813,
        "reservas": 139
      },
      {
        "bin30": "(510,540]",
        "lead_time_medio": 524.634615384615,
        "adr_medio": 75.4108653846154,
        "reservas": 104
      },
      {
        "bin30": "(540,570]",
        "lead_time_medio": 552.2,
        "adr_medio": 64.5868888888889,
        "reservas": 90
      },
      {
        "bin30": "(570,600]",
        "lead_time_medio": 583.5,
        "adr_medio": 61.6470588235294,
        "reservas": 68
      },
      {
        "bin30": "(600,630]",
        "lead_time_medio": 615.206896551724,
        "adr_medio": 61.5448275862069,
        "reservas": 145
      },
      {
        "bin30": "(690,720]",
        "lead_time_medio": 709,
        "adr_medio": 68,
        "reservas": 1
      }
    ],
    "ultima_hora": {
      "lt7": {
        "reservas": 17302,
        "adr_medio": 95.4064501213733,
        "adr_mediana": 88
      },
      "resto": {
        "reservas": 100093,
        "adr_medio": 104.895515170891,
        "adr_mediana": 96
      }
    },
    "ajustado": {
      "efecto_30_dias": -2,
      "ic_95": [-2.05, -1.94]
    }
  },
  "mito3": {
    "segmentos": [
      {
        "market_segment": "Undefined",
        "reservas": 2,
        "min": 12,
        "q1": 12,
        "mediana": 15,
        "q3": 15,
        "max": 18,
        "media": 15
      },
      {
        "market_segment": "Complementary",
        "reservas": 63,
        "min": 1,
        "q1": 5.6,
        "mediana": 20,
        "q3": 20,
        "max": 56,
        "media": 34.0407936507937
      },
      {
        "market_segment": "Corporate",
        "reservas": 5210,
        "min": 1,
        "q1": 45,
        "mediana": 65,
        "q3": 65,
        "max": 88.2,
        "media": 70.4709500959693
      },
      {
        "market_segment": "Groups",
        "reservas": 19557,
        "min": 13,
        "q1": 62,
        "mediana": 70.53,
        "q3": 70.53,
        "max": 95,
        "media": 80.5118791225648
      },
      {
        "market_segment": "Offline TA/TO",
        "reservas": 23883,
        "min": 8,
        "q1": 68.5,
        "mediana": 86.53,
        "q3": 86.53,
        "max": 109,
        "media": 88.3428145542855
      },
      {
        "market_segment": "Aviation",
        "reservas": 231,
        "min": 79,
        "q1": 95,
        "mediana": 95,
        "q3": 95,
        "max": 110,
        "media": 102.743203463203
      },
      {
        "market_segment": "Direct",
        "reservas": 12361,
        "min": 2,
        "q1": 76.5,
        "mediana": 107,
        "q3": 107,
        "max": 150,
        "media": 117.702004692177
      },
      {
        "market_segment": "Online TA",
        "reservas": 56088,
        "min": 0.5,
        "q1": 85.5,
        "mediana": 110,
        "q3": 110,
        "max": 142.2,
        "media": 117.985853658537
      }
    ],
    "segmentos_hotel": [
      {
        "hotel": "City Hotel",
        "market_segment": "Aviation",
        "reservas": 231,
        "mediana": 95,
        "media": 102.743203463203
      },
      {
        "hotel": "City Hotel",
        "market_segment": "Complementary",
        "reservas": 34,
        "mediana": 36.165,
        "media": 41.4538235294118
      },
      {
        "hotel": "City Hotel",
        "market_segment": "Corporate",
        "reservas": 2953,
        "mediana": 80,
        "media": 84.0143108703014
      },
      {
        "hotel": "City Hotel",
        "market_segment": "Direct",
        "reservas": 5978,
        "mediana": 112.5,
        "media": 121.718016058883
      },
      {
        "hotel": "City Hotel",
        "market_segment": "Groups",
        "reservas": 13830,
        "mediana": 75,
        "media": 85.812
      },
      {
        "hotel": "City Hotel",
        "market_segment": "Offline TA/TO",
        "reservas": 16508,
        "mediana": 90,
        "media": 94.0238593409256
      },
      {
        "hotel": "City Hotel",
        "market_segment": "Online TA",
        "reservas": 38553,
        "mediana": 114.3,
        "media": 119.486061266309
      },
      {
        "hotel": "City Hotel",
        "market_segment": "Undefined",
        "reservas": 2,
        "mediana": 15,
        "media": 15
      },
      {
        "hotel": "Resort Hotel",
        "market_segment": "Complementary",
        "reservas": 29,
        "mediana": 9.14,
        "media": 25.3496551724138
      },
      {
        "hotel": "Resort Hotel",
        "market_segment": "Corporate",
        "reservas": 2257,
        "mediana": 42,
        "media": 52.7511696942844
      },
      {
        "hotel": "Resort Hotel",
        "market_segment": "Direct",
        "reservas": 6383,
        "mediana": 95,
        "media": 113.940808397305
      },
      {
        "hotel": "Resort Hotel",
        "market_segment": "Groups",
        "reservas": 5727,
        "mediana": 66,
        "media": 67.7127396542693
      },
      {
        "hotel": "Resort Hotel",
        "market_segment": "Offline TA/TO",
        "reservas": 7375,
        "mediana": 65.07,
        "media": 75.6265179661017
      },
      {
        "hotel": "Resort Hotel",
        "market_segment": "Online TA",
        "reservas": 17535,
        "mediana": 95.71,
        "media": 114.687450242372
      }
    ],
    "canales": [
      {
        "distribution_channel": "Undefined",
        "reservas": 5,
        "min": 12,
        "q1": 12,
        "mediana": 18,
        "q3": 18,
        "max": 76.5,
        "media": 46.24
      },
      {
        "distribution_channel": "Corporate",
        "reservas": 6482,
        "min": 1,
        "q1": 45,
        "mediana": 65,
        "q3": 65,
        "max": 90,
        "media": 71.395
      },
      {
        "distribution_channel": "TA/TO",
        "reservas": 96886,
        "min": 0.26,
        "q1": 73.1,
        "mediana": 96,
        "q3": 96,
        "max": 126,
        "media": 104.268598455917
      },
      {
        "distribution_channel": "Direct",
        "reservas": 13833,
        "min": 1,
        "q1": 72,
        "mediana": 99,
        "q3": 99,
        "max": 145,
        "media": 112.888108147184
      },
      {
        "distribution_channel": "GDS",
        "reservas": 189,
        "min": 59.5,
        "q1": 94,
        "mediana": 116,
        "q3": 116,
        "max": 149,
        "media": 123.105714285714
      }
    ]
  },
  "estacionalidad": {
    "meses": [
      {
        "mes_num": 1,
        "reservas": 5799,
        "tasa_cancelacion": 0.309536126918434,
        "mes": "enero"
      },
      {
        "mes_num": 2,
        "reservas": 7919,
        "tasa_cancelacion": 0.337921454729132,
        "mes": "febrero"
      },
      {
        "mes_num": 3,
        "reservas": 9636,
        "tasa_cancelacion": 0.325446243254462,
        "mes": "marzo"
      },
      {
        "mes_num": 4,
        "reservas": 10952,
        "tasa_cancelacion": 0.411249086924763,
        "mes": "abril"
      },
      {
        "mes_num": 5,
        "reservas": 11608,
        "tasa_cancelacion": 0.401361130254997,
        "mes": "mayo"
      },
      {
        "mes_num": 6,
        "reservas": 10817,
        "tasa_cancelacion": 0.418138115928631,
        "mes": "junio"
      },
      {
        "mes_num": 7,
        "reservas": 12487,
        "tasa_cancelacion": 0.378153279410587,
        "mes": "julio"
      },
      {
        "mes_num": 8,
        "reservas": 13707,
        "tasa_cancelacion": 0.38141095790472,
        "mes": "agosto"
      },
      {
        "mes_num": 9,
        "reservas": 10349,
        "tasa_cancelacion": 0.395400521789545,
        "mes": "septiembre"
      },
      {
        "mes_num": 10,
        "reservas": 10928,
        "tasa_cancelacion": 0.385157393850659,
        "mes": "octubre"
      },
      {
        "mes_num": 11,
        "reservas": 6635,
        "tasa_cancelacion": 0.318010550113037,
        "mes": "noviembre"
      },
      {
        "mes_num": 12,
        "reservas": 6558,
        "tasa_cancelacion": 0.359103385178408,
        "mes": "diciembre"
      }
    ],
    "meses_hotel": [
      {
        "hotel": "City Hotel",
        "mes_num": 1,
        "reservas": 3669,
        "tasa_cancelacion": 0.402289452166803,
        "mes": "enero"
      },
      {
        "hotel": "City Hotel",
        "mes_num": 2,
        "reservas": 4873,
        "tasa_cancelacion": 0.387030576646829,
        "mes": "febrero"
      },
      {
        "hotel": "City Hotel",
        "mes_num": 3,
        "reservas": 6364,
        "tasa_cancelacion": 0.373821495914519,
        "mes": "marzo"
      },
      {
        "hotel": "City Hotel",
        "mes_num": 4,
        "reservas": 7405,
        "tasa_cancelacion": 0.465901417960837,
        "mes": "abril"
      },
      {
        "hotel": "City Hotel",
        "mes_num": 5,
        "reservas": 8118,
        "tasa_cancelacion": 0.448755851194876,
        "mes": "mayo"
      },
      {
        "hotel": "City Hotel",
        "mes_num": 6,
        "reservas": 7814,
        "tasa_cancelacion": 0.450601484514973,
        "mes": "junio"
      },
      {
        "hotel": "City Hotel",
        "mes_num": 7,
        "reservas": 7976,
        "tasa_cancelacion": 0.412863590772317,
        "mes": "julio"
      },
      {
        "hotel": "City Hotel",
        "mes_num": 8,
        "reservas": 8858,
        "tasa_cancelacion": 0.40550914427636,
        "mes": "agosto"
      },
      {
        "hotel": "City Hotel",
        "mes_num": 9,
        "reservas": 7280,
        "tasa_cancelacion": 0.425824175824176,
        "mes": "septiembre"
      },
      {
        "hotel": "City Hotel",
        "mes_num": 10,
        "reservas": 7466,
        "tasa_cancelacion": 0.435172783284222,
        "mes": "octubre"
      },
      {
        "hotel": "City Hotel",
        "mes_num": 11,
        "reservas": 4260,
        "tasa_cancelacion": 0.388028169014084,
        "mes": "noviembre"
      },
      {
        "hotel": "City Hotel",
        "mes_num": 12,
        "reservas": 4006,
        "tasa_cancelacion": 0.431852221667499,
        "mes": "diciembre"
      },
      {
        "hotel": "Resort Hotel",
        "mes_num": 1,
        "reservas": 2130,
        "tasa_cancelacion": 0.149765258215962,
        "mes": "enero"
      },
      {
        "hotel": "Resort Hotel",
        "mes_num": 2,
        "reservas": 3046,
        "tasa_cancelacion": 0.25935653315824,
        "mes": "febrero"
      },
      {
        "hotel": "Resort Hotel",
        "mes_num": 3,
        "reservas": 3272,
        "tasa_cancelacion": 0.231356968215159,
        "mes": "marzo"
      },
      {
        "hotel": "Resort Hotel",
        "mes_num": 4,
        "reservas": 3547,
        "tasa_cancelacion": 0.297152523259092,
        "mes": "abril"
      },
      {
        "hotel": "Resort Hotel",
        "mes_num": 5,
        "reservas": 3490,
        "tasa_cancelacion": 0.291117478510029,
        "mes": "mayo"
      },
      {
        "hotel": "Resort Hotel",
        "mes_num": 6,
        "reservas": 3003,
        "tasa_cancelacion": 0.333666333666334,
        "mes": "junio"
      },
      {
        "hotel": "Resort Hotel",
        "mes_num": 7,
        "reservas": 4511,
        "tasa_cancelacion": 0.316781201507426,
        "mes": "julio"
      },
      {
        "hotel": "Resort Hotel",
        "mes_num": 8,
        "reservas": 4849,
        "tasa_cancelacion": 0.337389152402557,
        "mes": "agosto"
      },
      {
        "hotel": "Resort Hotel",
        "mes_num": 9,
        "reservas": 3069,
        "tasa_cancelacion": 0.323232323232323,
        "mes": "septiembre"
      },
      {
        "hotel": "Resort Hotel",
        "mes_num": 10,
        "reservas": 3462,
        "tasa_cancelacion": 0.277296360485269,
        "mes": "octubre"
      },
      {
        "hotel": "Resort Hotel",
        "mes_num": 11,
        "reservas": 2375,
        "tasa_cancelacion": 0.192421052631579,
        "mes": "noviembre"
      },
      {
        "hotel": "Resort Hotel",
        "mes_num": 12,
        "reservas": 2552,
        "tasa_cancelacion": 0.244905956112853,
        "mes": "diciembre"
      }
    ]
  },
  "cierre": {
    "global": [
      {
        "reservas": 117395,
        "tasa_cancelacion": 0.374879679713787,
        "adr_mediana": 95,
        "antelacion_mediana": 71
      }
    ],
    "hoteles": [
      {
        "hotel": "City Hotel",
        "reservas": 78089,
        "tasa_cancelacion": 0.422236166425489,
        "adr_mediana": 100,
        "antelacion_mediana": 75
      },
      {
        "hotel": "Resort Hotel",
        "reservas": 39306,
        "tasa_cancelacion": 0.280796824912227,
        "adr_mediana": 76.8,
        "antelacion_mediana": 59
      }
    ]
  }
};
