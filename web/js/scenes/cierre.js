/* =====================================================================
   cierre.js — explorador final: overview → filtros → details on demand
   Lollipop por segmento (traducido) con 4 métricas y filtro de hotel.
   ===================================================================== */
window.CAZA = window.CAZA || {};
CAZA.scenes = CAZA.scenes || {};

CAZA.scenes.cierre = (function () {
  const M = { top: 40, right: 90, bottom: 54, left: 190 };
  let container, datos, hotelActivo = 'ambos', metricaActiva = 'mediana';

  const METRICAS = {
    mediana: {
      etiqueta: 'Tarifa mediana',
      fmt: v => CAZA.fmt.eur(v),
      eje: v => CAZA.fmt.eur0(v)
    },
    tasa_cancelacion: {
      etiqueta: 'Tasa de cancelación',
      fmt: v => CAZA.fmt.pct(v),
      eje: v => CAZA.fmt.pct0(v)
    },
    antelacion_mediana: {
      etiqueta: 'Antelación mediana',
      fmt: v => CAZA.fmt.num(v) + ' días',
      eje: v => CAZA.fmt.num(v) + ' d'
    },
    reservas: {
      etiqueta: 'Reservas',
      fmt: v => CAZA.fmt.num(v),
      eje: v => CAZA.fmt.num(v)
    }
  };

  function datosActivos() {
    const fuente = (hotelActivo === 'ambos')
      ? datos.mito3.segmentos
      : datos.mito3.segmentos_hotel.filter(d => d.hotel === hotelActivo);
    return fuente
      .filter(d => d.reservas >= 200)
      .map(d => ({ ...d, nombre: CAZA.fmt.segmento(d.market_segment) }))
      .sort((a, b) => b[metricaActiva] - a[metricaActiva]);
  }

  function pintarStats() {
    const global = Array.isArray(datos.cierre.global)
      ? datos.cierre.global[0]
      : datos.cierre.global;
    const fila = (hotelActivo === 'ambos')
      ? global
      : datos.cierre.hoteles.find(d => d.hotel === hotelActivo);
    const etiquetas = [
      [CAZA.fmt.num(fila.reservas), 'reservas analizadas'],
      [CAZA.fmt.pct(fila.tasa_cancelacion), 'tasa de cancelación'],
      [CAZA.fmt.eur0(fila.adr_mediana), 'tarifa mediana'],
      [CAZA.fmt.num(fila.antelacion_mediana) + ' días', 'antelación mediana']
    ];
    d3.select('#explorerStats').selectAll('div.explorer__stat').data(etiquetas)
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
    const meta = METRICAS[metricaActiva];
    const y = d3.scaleBand().domain(data.map(d => d.nombre))
      .range([0, ih]).padding(0.38);
    const x = d3.scaleLinear()
      .domain([0, d3.max(data, d => d[metricaActiva]) * 1.12]).range([0, iw]);

    g.selectAll('g.grid').data([null]).join('g').attr('class', 'grid')
      .call(d3.axisBottom(x).ticks(6).tickSize(ih).tickFormat(''))
      .call(s => s.select('.domain').remove());
    g.selectAll('g.ax-x').data([null]).join('g').attr('class', 'ax ax-x')
      .attr('transform', `translate(0,${ih})`)
      .transition().duration(CAZA.dur(500))
      .call(d3.axisBottom(x).ticks(6).tickSizeOuter(0).tickPadding(9)
        .tickFormat(meta.eje))
      .selection().call(s => s.select('.domain').attr('stroke', '#D9D0C1'));
    g.selectAll('g.ax-y').data([null]).join('g').attr('class', 'ax ax-y')
      .call(d3.axisLeft(y).tickSizeOuter(0).tickPadding(9))
      .call(s => s.select('.domain').remove());

    svg.selectAll('text.chart-subtitle').data([null]).join('text')
      .attr('class', 'chart-subtitle').attr('x', 24).attr('y', 22)
      .text(`${meta.etiqueta} por segmento · pasa el ratón por los puntos para ver el detalle`);

    const color = d3.scaleOrdinal()
      .domain(['Agencias y turoperadores', 'Venta directa', 'Agencias online',
               'Empresas', 'Grupos', 'Aviación'])
      .range(['#2E5E4E', '#E06D53', '#1A5B8C', '#7FB2D4', '#B9CDE0', '#C9C2B4']);

    const cy = d => y(d.nombre) + y.bandwidth() / 2;

    // Tallos del lollipop
    g.selectAll('line.tallo').data(data, d => d.nombre)
      .join('line').attr('class', 'tallo')
      .attr('stroke', '#D9D0C1').attr('stroke-width', 3)
      .attr('y1', cy).attr('y2', cy)
      .transition().duration(CAZA.dur(550))
      .attr('x1', 0).attr('x2', d => x(d[metricaActiva]));
    // Puntos
    g.selectAll('circle.punto').data(data, d => d.nombre)
      .join(
        en => en.append('circle').attr('class', 'punto')
          .attr('cy', cy).attr('cx', 0).attr('r', 8)
          .attr('fill', d => color(d.nombre) || '#1A5B8C')
          .call(r => r.transition().duration(CAZA.dur(550))
            .attr('cx', d => x(d[metricaActiva]))),
        ac => ac.call(r => r.transition().duration(CAZA.dur(550))
          .attr('cy', cy).attr('cx', d => x(d[metricaActiva]))
          .attr('fill', d => color(d.nombre) || '#1A5B8C'))
      );
    // Etiquetas de valor
    g.selectAll('text.valor').data(data, d => d.nombre)
      .join('text').attr('class', 'valor data-label')
      .attr('y', d => y(d.nombre) + y.bandwidth() / 2 + 4)
      .attr('fill', '#26221C')
      .transition().duration(CAZA.dur(550))
      .attr('x', d => x(d[metricaActiva]) + 14)
      .text(d => meta.fmt(d[metricaActiva]));

    // Tooltips con todas las métricas
    g.selectAll('circle.punto')
      .on('mousemove touchstart', function (event, d) {
        CAZA.tooltip.show(
          `<b>${d.nombre}</b><br>` +
          `Tarifa mediana: ${CAZA.fmt.eur(d.mediana)}<br>` +
          `Cancela: ${CAZA.fmt.pct(d.tasa_cancelacion)}<br>` +
          `Antelación mediana: ${CAZA.fmt.num(d.antelacion_mediana)} días<br>` +
          `Reservas: ${CAZA.fmt.num(d.reservas)}`,
          event.clientX, event.clientY);
        d3.select(this).attr('r', 10);
      })
      .on('mouseleave', function () {
        CAZA.tooltip.hide();
        d3.select(this).attr('r', 8);
      });
  }

  function wireControls() {
    d3.selectAll('.explorer__btn[data-hotel]').on('click', function () {
      d3.selectAll('.explorer__btn[data-hotel]').classed('is-active', false);
      d3.select(this).classed('is-active', true);
      hotelActivo = this.dataset.hotel;
      pintarStats();
      draw();
    });
    d3.selectAll('.explorer__btn[data-metrica]').on('click', function () {
      d3.selectAll('.explorer__btn[data-metrica]').classed('is-active', false);
      d3.select(this).classed('is-active', true);
      metricaActiva = this.dataset.metrica;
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
