/* =====================================================================
   estacionalidad.js — recuadro: la tasa de cancelación por mes
   (abril-junio encabezan la tabla). Figura estática del reportaje.
   ===================================================================== */
window.CAZA = window.CAZA || {};
CAZA.scenes = CAZA.scenes || {};

CAZA.scenes.estacionalidad = (function () {
  const M = { top: 40, right: 30, bottom: 52, left: 62 };
  let container, datos;

  function draw() {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    const iw = w - M.left - M.right, ih = h - M.top - M.bottom;

    const svg = d3.select(container).selectAll('svg').data([null]).join('svg')
      .attr('viewBox', `0 0 ${w} ${h}`);
    const g = svg.selectAll('g.marco').data([null]).join('g').attr('class', 'marco')
      .attr('transform', `translate(${M.left},${M.top})`);

    const meses = datos.meses;
    const x = d3.scaleBand().domain(meses.map(d => d.mes))
      .range([0, iw]).padding(0.18);
    const y = d3.scaleLinear().domain([0, 0.48]).range([ih, 0]);

    g.selectAll('g.grid').data([null]).join('g').attr('class', 'grid')
      .call(d3.axisLeft(y).ticks(5).tickSize(-iw).tickFormat(''))
      .call(s => s.select('.domain').remove());
    g.selectAll('g.ax-y').data([null]).join('g').attr('class', 'ax ax-y')
      .call(d3.axisLeft(y).ticks(5).tickSizeOuter(0).tickPadding(7)
        .tickFormat(v => CAZA.fmt.pct0(v)))
      .call(s => s.select('.domain').remove());
    g.selectAll('g.ax-x').data([null]).join('g').attr('class', 'ax ax-x')
      .attr('transform', `translate(0,${ih})`)
      .call(d3.axisBottom(x).tickSizeOuter(0).tickPadding(9))
      .call(s => s.select('.domain').attr('stroke', '#D9D0C1'));

    // Banda abril-junio
    const x0 = x('abril'), x1 = x('junio') + x.bandwidth();
    g.selectAll('rect.banda').data([null]).join('rect')
      .attr('class', 'banda')
      .attr('x', x0).attr('width', x1 - x0)
      .attr('y', 0).attr('height', ih)
      .attr('fill', '#E06D53').attr('fill-opacity', 0.12);

    const linea = d3.line()
      .x(d => x(d.mes) + x.bandwidth() / 2)
      .y(d => y(d.tasa_cancelacion));
    g.selectAll('path.linea').data([meses]).join('path')
      .attr('class', 'linea')
      .attr('fill', 'none').attr('stroke', '#1A5B8C')
      .attr('stroke-width', 2.2).attr('d', linea);

    const destaca = new Set(['abril', 'mayo', 'junio']);
    g.selectAll('circle').data(meses, d => d.mes).join('circle')
      .attr('cx', d => x(d.mes) + x.bandwidth() / 2)
      .attr('cy', d => y(d.tasa_cancelacion))
      .attr('r', d => destaca.has(d.mes) ? 5 : 3)
      .attr('fill', d => destaca.has(d.mes) ? '#E06D53' : '#1A5B8C');

    g.selectAll('text.valor').data(meses.filter(d => destaca.has(d.mes)), d => d.mes)
      .join('text').attr('class', 'valor data-label')
      .attr('x', d => x(d.mes) + x.bandwidth() / 2)
      .attr('y', d => y(d.tasa_cancelacion) - 12)
      .attr('text-anchor', 'middle')
      .attr('fill', '#C2543C')
      .text(d => CAZA.fmt.pct(d.tasa_cancelacion));
  }

  return {
    init(cont, data) {
      container = cont;
      datos = data.estacionalidad;
      draw();
    },
    update() { /* figura estática */ },
    resize() { draw(); }
  };
})();
