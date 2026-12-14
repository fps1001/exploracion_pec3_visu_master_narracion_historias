/* =====================================================================
   mito2.js — Última hora y precio
   Estados: 0) curva de la tarifa media, con la escala ajustada a los
   datos · 1) la escala se expande y aparece la nube de reservas con la
   franja de la última semana (zoom out animado).
   ===================================================================== */
window.CAZA = window.CAZA || {};
CAZA.scenes = CAZA.scenes || {};

CAZA.scenes.mito2 = (function () {
  const M = { top: 100, right: 40, bottom: 64, left: 74 };
  // Escalas por estado: ajustadas a la curva / abiertas para la nube
  const ESCALA = {
    0: { x: [0, 500], y: [55, 125] },
    1: { x: [0, 620], y: [0, 290] }
  };
  let container, datos, paso = 0;

  function draw(animar) {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    const iw = w - M.left - M.right, ih = h - M.top - M.bottom;
    const t = animar ? CAZA.dur(800) : 0;
    const esc = ESCALA[paso >= 1 ? 1 : 0];

    const svg = d3.select(container).selectAll('svg').data([null]).join('svg')
      .attr('viewBox', `0 0 ${w} ${h}`);
    const defs = svg.selectAll('defs').data([null]).join('defs');
    const grad = defs.selectAll('linearGradient').data([null]).join('linearGradient')
      .attr('id', 'grad-adr').attr('x1', 0).attr('y1', 0).attr('x2', 0).attr('y2', 1);
    grad.selectAll('stop.offset0').data([null]).join('stop').attr('class', 'offset0')
      .attr('offset', '0%').attr('stop-color', '#1A5B8C').attr('stop-opacity', 0.30);
    grad.selectAll('stop.offset1').data([null]).join('stop').attr('class', 'offset1')
      .attr('offset', '100%').attr('stop-color', '#1A5B8C').attr('stop-opacity', 0.02);

    const g = svg.selectAll('g.marco').data([null]).join('g').attr('class', 'marco')
      .attr('transform', `translate(${M.left},${M.top})`);

    const x = d3.scaleLinear().domain(esc.x).range([0, iw]);
    const y = d3.scaleLinear().domain(esc.y).range([ih, 0]);
    const cx = d => x(Math.min(d.lead_time, esc.x[1]));
    const cy = d => y(Math.min(d.adr, esc.y[1]));

    // Rejilla y ejes (transicionan al cambiar la escala)
    const trans = sel => (animar ? sel.transition().duration(t) : sel);
    trans(g.selectAll('g.grid').data([null]).join('g').attr('class', 'grid'))
      .call(d3.axisLeft(y).ticks(5).tickSize(-iw).tickFormat(''))
      .selection().call(s => s.select('.domain').remove());
    trans(g.selectAll('g.ax-y').data([null]).join('g').attr('class', 'ax ax-y'))
      .call(d3.axisLeft(y).ticks(5).tickSizeOuter(0).tickPadding(7)
        .tickFormat(v => CAZA.fmt.eur0(v)))
      .selection().call(s => s.select('.domain').remove());
    trans(g.selectAll('g.ax-x').data([null]).join('g').attr('class', 'ax ax-x')
        .attr('transform', `translate(0,${ih})`))
      .call(d3.axisBottom(x).ticks(8).tickSizeOuter(0).tickPadding(9)
        .tickFormat(d => d + ' d'))
      .selection().call(s => s.select('.domain').attr('stroke', '#D9D0C1'));

    svg.selectAll('text.chart-title').data([null]).join('text')
      .attr('class', 'chart-title').attr('x', 24).attr('y', 38)
      .text('Los chollos de última hora no aparecen');
    svg.selectAll('text.chart-subtitle').data([null]).join('text')
      .attr('class', 'chart-subtitle').attr('x', 24).attr('y', 62)
      .text(paso === 0
        ? 'Tarifa media diaria (ADR) según la antelación · tramos de 30 días con más de 200 reservas'
        : 'Cada punto es una reserva (muestra de 1.500; se recortan los extremos del eje)');

    // ---- Línea + área de tendencia (siempre visible) ----
    const trend = datos.tendencia.filter(d => d.reservas >= 200);
    const linea = d3.line().x(d => x(d.lead_time_medio)).y(d => y(d.adr_medio));
    const area = d3.area().x(d => x(d.lead_time_medio)).y0(ih).y1(d => y(d.adr_medio));
    const gTrend = g.selectAll('g.trend').data([null]).join('g').attr('class', 'trend');
    trans(gTrend.selectAll('path.area').data([trend]).join('path')
      .attr('class', 'area').attr('fill', 'url(#grad-adr)'))
      .attr('d', area);
    trans(gTrend.selectAll('path.linea').data([trend]).join('path')
      .attr('class', 'linea').attr('fill', 'none')
      .attr('stroke', '#2E5E4E').attr('stroke-width', 2.4))
      .attr('d', linea);
    trans(gTrend.selectAll('circle').data(trend, d => d.lead_time_medio).join('circle')
      .attr('r', 3).attr('fill', '#2E5E4E'))
      .attr('cx', d => x(d.lead_time_medio)).attr('cy', d => y(d.adr_medio));

    // Etiquetas directas en los extremos de la curva (estado 0)
    const extremos = [trend[0], trend[trend.length - 1]];
    const gExtremos = g.selectAll('g.extremos').data(paso === 0 ? [null] : [])
      .join('g').attr('class', 'extremos');
    gExtremos.selectAll('text').data(extremos).join('text')
      .attr('class', 'data-label')
      .attr('x', (d, i) => i === 0 ? x(d.lead_time_medio) + 12 : x(d.lead_time_medio) - 12)
      .attr('text-anchor', (d, i) => i === 0 ? 'start' : 'end')
      .attr('y', d => y(d.adr_medio) - 14).attr('fill', '#26221C')
      .text(d => CAZA.fmt.eur(d.adr_medio));

    // ---- Nube de reservas (estado 1) ----
    const gPuntos = g.selectAll('g.puntos').data(paso >= 1 ? [null] : [])
      .join('g').attr('class', 'puntos');
    const colorHotel = d3.scaleOrdinal()
      .domain(['City Hotel', 'Resort Hotel']).range(['#1A5B8C', '#E06D53']);
    gPuntos.selectAll('circle').data(datos.scatter, (d, i) => i)
      .join('circle')
      .attr('r', 2.7)
      .attr('fill', d => colorHotel(d.hotel))
      .transition().duration(t).delay((d, i) => (i % 40) * 5)
      .attr('fill-opacity', paso >= 1 ? 0.42 : 0)
      .attr('cx', cx)
      .attr('cy', cy);

    // ---- Franja de los últimos 7 días (estado 1) ----
    const gFranja = g.selectAll('g.franja').data(paso >= 1 ? [null] : [])
      .join('g').attr('class', 'franja');
    gFranja.selectAll('rect').data([null]).join('rect')
      .attr('x', x(0)).attr('width', Math.max(8, x(7) - x(0)))
      .attr('y', 0).attr('height', ih)
      .attr('fill', '#E06D53').attr('fill-opacity', 0.18);

    // ---- Anotación (estado 1) ----
    const texto = ['Ajustado: -2,00 € por noche',
                   'por cada 30 días más de antelación'];
    const anota = svg.selectAll('g.anota').data(paso >= 1 ? [texto] : [], d => d[0])
      .join('g').attr('class', 'anota annotation')
      .attr('opacity', 0);
    anota.each(function (d) {
      const s = d3.select(this);
      s.selectAll('rect').data([null]).join('rect').attr('rx', 8);
      s.selectAll('text').data(d).join('text')
        .attr('x', 14).attr('y', (dd, i) => 23 + i * 21)
        .attr('fill', (dd, i) => i === 0 ? '#26221C' : '#5C554A')
        .text(dd => dd);
      const ancho = d3.max(s.selectAll('text').nodes(), n => n.getBBox().width) + 28;
      s.select('rect').attr('width', ancho).attr('height', d.length * 21 + 14)
        .attr('y', 2);
      s.attr('transform', `translate(${M.left + 10},${M.top + 10})`);
    });
    anota.transition().duration(t).attr('opacity', 1);
  }

  return {
    init(cont, data) {
      container = cont;
      datos = data.mito2;
      draw(false);
    },
    update(p) {
      paso = p;
      draw(true);
    },
    resize() { draw(false); }
  };
})();
