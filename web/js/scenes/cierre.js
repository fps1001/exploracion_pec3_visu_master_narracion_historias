/* =====================================================================
   cierre.js — explorador final: overview → filtro → details on demand
   ADR mediano por segmento, con filtro de hotel y tooltips.
   ===================================================================== */
window.CAZA = window.CAZA || {};
CAZA.scenes = CAZA.scenes || {};

CAZA.scenes.cierre = (function () {
  const M = { top: 46, right: 30, bottom: 54, left: 150 };
  let container, datos, hotelActivo = 'ambos';

  function datosActivos() {
    const segs = (hotelActivo === 'ambos')
      ? datos.mito3.segmentos
          .filter(d => d.reservas >= 200)
          .map(d => ({ segmento: d.market_segment, reservas: d.reservas,
                       mediana: d.mediana, media: d.media }))
      : datos.mito3.segmentos_hotel
          .filter(d => d.hotel === hotelActivo && d.reservas >= 200)
          .map(d => ({ segmento: d.market_segment, reservas: d.reservas,
                       mediana: d.mediana, media: d.media }));
    return segs.sort((a, b) => a.mediana - b.mediana);
  }

  function statsActivas() {
    if (hotelActivo === 'ambos') return datos.cierre.global;
    return datos.cierre.hoteles.filter(d => d.hotel === hotelActivo);
  }

  function pintarStats() {
    const s = statsActivas();
    const fila = Array.isArray(s) ? s[0] : s;
    const etiquetas = [
      [CAZA.fmt.num(fila.reservas), 'reservas analizadas'],
      [CAZA.fmt.pct(fila.tasa_cancelacion), 'tasa de cancelación'],
      [CAZA.fmt.eur0(fila.adr_mediana), 'tarifa mediana'],
      [CAZA.fmt.num(fila.antelacion_mediana) + ' días', 'antelación mediana']
    ];
    const cont = d3.select('#explorerStats');
    cont.selectAll('div.explorer__stat').data(etiquetas)
      .join('div').attr('class', 'explorer__stat')
      .html(d => `<b>${d[0]}</b><span>${d[1]}</span>`);
  }

  function draw() {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    const iw = w - M.left - M.right, ih = h - M.top - M.bottom;

    const svg = d3.select(container).selectAll('svg').data([null]).join('svg')
      .attr('viewBox', `0 0 ${w} ${h}`);
    const g = svg.selectAll('g.marco').data([null]).join('g').attr('class', 'marco')
      .attr('transform', `translate(${M.left},${M.top})`);

    const data = datosActivos();
    const y = d3.scaleBand().domain(data.map(d => d.segmento))
      .range([0, ih]).padding(0.32);
    const x = d3.scaleLinear().domain([0, d3.max(data, d => d.mediana) * 1.18])
      .range([0, iw]);

    g.selectAll('g.grid').data([null]).join('g').attr('class', 'grid')
      .call(d3.axisBottom(x).ticks(6).tickSize(ih).tickFormat(''))
      .call(s => s.select('.domain').remove());
    g.selectAll('g.ax-x').data([null]).join('g').attr('class', 'ax ax-x')
      .attr('transform', `translate(0,${ih})`)
      .call(d3.axisBottom(x).ticks(6).tickSizeOuter(0).tickPadding(9)
        .tickFormat(v => CAZA.fmt.eur0(v)))
      .call(s => s.select('.domain').attr('stroke', '#D9D0C1'));
    g.selectAll('g.ax-y').data([null]).join('g').attr('class', 'ax ax-y')
      .call(d3.axisLeft(y).tickSizeOuter(0).tickPadding(9))
      .call(s => s.select('.domain').remove());

    svg.selectAll('text.chart-subtitle').data([null]).join('text')
      .attr('class', 'chart-subtitle').attr('x', M.left - 140).attr('y', 24)
      .text('Tarifa mediana por segmento de mercado · pasa el ratón por las barras');

    const color = d3.scaleOrdinal()
      .domain(['Offline TA/TO', 'Direct', 'Online TA', 'Corporate', 'Groups', 'Aviation'])
      .range(['#2E5E4E', '#E06D53', '#1A5B8C', '#7FB2D4', '#B9CDE0', '#C9C2B4']);

    g.selectAll('rect.barra').data(data, d => d.segmento)
      .join(
        en => en.append('rect').attr('class', 'barra')
          .attr('rx', 3).attr('height', y.bandwidth())
          .attr('y', d => y(d.segmento))
          .attr('x', 0).attr('width', 0)
          .attr('fill', d => color(d.segmento) || '#1A5B8C')
          .call(r => r.transition().duration(CAZA.dur(600))
            .attr('width', d => x(d.mediana))),
        ac => ac.call(r => r.transition().duration(CAZA.dur(600))
          .attr('y', d => y(d.segmento)).attr('height', y.bandwidth())
          .attr('width', d => x(d.mediana))
          .attr('fill', d => color(d.segmento) || '#1A5B8C'))
      )
      .on('mousemove touchstart', function (event, d) {
        CAZA.tooltip.show(
          `<b>${d.segmento}</b><br>` +
          `Mediana: ${CAZA.fmt.eur(d.mediana)}<br>` +
          `Media: ${CAZA.fmt.eur(d.media)}<br>` +
          `Reservas: ${CAZA.fmt.num(d.reservas)}`,
          event.clientX, event.clientY);
        d3.select(this).attr('opacity', 0.82);
      })
      .on('mouseleave', function () {
        CAZA.tooltip.hide();
        d3.select(this).attr('opacity', 1);
      });

    g.selectAll('text.valor').data(data, d => d.segmento)
      .join('text').attr('class', 'valor data-label')
      .attr('y', d => y(d.segmento) + y.bandwidth() / 2 + 4)
      .attr('fill', '#26221C')
      .transition().duration(CAZA.dur(600))
      .attr('x', d => x(d.mediana) + 8)
      .text(d => CAZA.fmt.eur(d.mediana));
  }

  function wireControls() {
    d3.selectAll('.explorer__btn').on('click', function () {
      d3.selectAll('.explorer__btn').classed('is-active', false);
      d3.select(this).classed('is-active', true);
      hotelActivo = this.dataset.hotel;
      pintarStats();
      draw();
    });
  }

  return {
    init(cont, data) {
      container = cont;
      datos = data;
      pintarStats();
      wireControls();
      draw();
    },
    update() { /* el explorador se controla con los botones */ },
    resize() { draw(); }
  };
})();
