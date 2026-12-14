/* =====================================================================
   format.js — formatos numéricos en español (coma decimal, punto de millar)
   ===================================================================== */
window.CAZA = window.CAZA || {};

CAZA.fmt = (function () {
  const nf = (min, max) => new Intl.NumberFormat('es-ES', {
    minimumFractionDigits: min, maximumFractionDigits: max
  });

  return {
    // 117395 -> "117.395"
    num: (v) => nf(0, 0).format(v),
    // 102.7 -> "102,7"
    num1: (v) => nf(1, 1).format(v),
    // 102.7 -> "102,7 €"
    eur: (v) => nf(1, 1).format(v) + ' €',
    // 107 -> "107 €"
    eur0: (v) => nf(0, 0).format(v) + ' €',
    // 0.189 -> "18,9 %"
    pct: (v) => nf(1, 1).format(v * 100) + ' %',
    // 0.189 -> "19 %"
    pct0: (v) => nf(0, 0).format(v * 100) + ' %'
  };
})();

// Traducción de los segmentos de mercado a lenguaje comprensible
CAZA.fmt.segmento = (function () {
  const MAPA = {
    'Online TA': 'Agencias online',
    'Offline TA/TO': 'Agencias y turoperadores',
    'Direct': 'Venta directa',
    'Corporate': 'Empresas',
    'Groups': 'Grupos',
    'Aviation': 'Aviación',
    'Complementary': 'Cortesía',
    'Undefined': 'Sin definir',
    'TA/TO': 'Agencias y turoperadores',
    'GDS': 'Sistemas globales (GDS)'
  };
  return (nombre) => MAPA[nombre] || nombre;
})();

// Movimiento reducido: sin transiciones largas
CAZA.rm = window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
CAZA.dur = (ms) => (CAZA.rm ? 0 : (ms === undefined ? 750 : ms));
