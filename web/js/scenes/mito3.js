/* =====================================================================
   mito3.js — Canal de compra y precio (diagrama de cajas por segmento)
   Estados: 0) cajas por segmento (traducidas) · 1) destacar venta
   directa frente a turoperadores · 2) veredicto con matiz de canal.
   ===================================================================== */
window.CAZA = window.CAZA || {};
CAZA.scenes = CAZA.scenes || {};

CAZA.scenes.mito3 = (function () {
  const M = { top: 96, right: 60, bottom: 60, left: 170 };
  let container, datos, paso = 0;

  function draw(animar) {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    const iw = w - M.left - M.right, ih = h - M.top - M.bottom;
    const t = animar ? CAZA.dur(700) : 0;

    const svg = d3.select(container).selectAll('svg').data([null]).join('svg')
      .attr('viewBox', `0 0 ${w} ${h}`);
    const g = svg.selectAll('g.marco').data([null]).join('g').attr('class', 'marco')
      .attr('transform', `translate(${M.left},${M.top})`);

    // Solo segmentos con volumen suficiente (el subtítulo lo indica)
    const segs = datos.segmentos.filter(d => d.reservas >= 200);
    const y = d3.scaleBand()
      .domain(segs.map(d => d.market_segment)).range([0, ih]).padding(0.42);
    const x = d3.scaleLinear()
      .domain([0, d3.max(segs, d => d.max) * 1.14]).range([0, iw]);

    g.selectAll('g.grid').data([null]).join('g').attr('class', 'grid')
      .call(d3.axisBottom(x).ticks(6).tickSize(ih).tickFormat(''))
      .call(s => s.select('.domain').remove());
    g.selectAll('g.ax-x').data([null]).join('g').attr('class', 'ax ax-x')
      .attr('transform', `translate(0,${ih})`)
      .call(d3.axisBottom(x).ticks(6).tickSizeOuter(0).tickPadding(9)
        .tickFormat(v => CAZA.fmt.eur0(v)))
      .call(s => s.select('.domain').attr('stroke', '#D9D0C1'));
    g.selectAll('g.ax-y').data([null]).join('g').attr('class', 'ax ax-y')
      .call(d3.axisLeft(y).tickSizeOuter(0).tickPadding(9)
        .tickFormat(d => CAZA.fmt.segmento(d)))
      .call(s => s.select('.domain').remove());

    svg.selectAll('text.chart-title').data([null]).join('text')
      .attr('class', 'chart-title').attr('x', 24).attr('y', 34)
      .text('Lo que paga cada tipo de cliente');
    svg.selectAll('text.chart-subtitle').data([null]).join('text')
      .attr('class', 'chart-subtitle').attr('x', 24).attr('y', 56)
      .text('Tarifa media diaria por segmento · caja: rango central · línea gruesa: mediana');
    svg.selectAll('text.x-label').data([null]).join('text')
      .attr('class', 'chart-subtitle')
      .attr('x', M.left + iw).attr('y', h - 16).attr('text-anchor', 'end')
      .text('Tarifa media diaria (euros)');

    const destacados = ['Direct', 'Offline TA/TO'];
    const colorCaja = d => {
      if (paso >= 1) {
        if (d.market_segment === 'Direct') return '#E06D53';
        if (d.market_segment === 'Offline TA/TO') return '#2E5E4E';
        return '#D8D2C4';
      }
      return '#1A5B8C';
    };
    const opacidad = d =>
      (paso >= 1 && !destacados.includes(d.market_segment)) ? 0.45 : 1;

    const gCajas = g.selectAll('g.cajas').data([null]).join('g').attr('class', 'cajas');
    const grupos = gCajas.selectAll('g.caja')
      .data(segs, d => d.market_segment)
      .join('g').attr('class', 'caja')
      .attr('transform', d => `translate(0,${y(d.market_segment) + y.bandwidth() / 2})`)
      .attr('opacity', d => opacidad(d))
      .on('mousemove touchstart', function (event, d) {
        CAZA.tooltip.show(
          `<b>${CAZA.fmt.segmento(d.market_segment)}</b><br>` +
          `Mediana: ${CAZA.fmt.eur(d.mediana)}<br>` +
          `Rango central: ${CAZA.fmt.eur(d.q1)} – ${CAZA.fmt.eur(d.q3)}<br>` +
          `Cancela: ${CAZA.fmt.pct(d.tasa_cancelacion)}<br>` +
          `Reservas: ${CAZA.fmt.num(d.reservas)}`,
          event.clientX, event.clientY);
      })
      .on('mouseleave', () => CAZA.tooltip.hide());

    // Bigotes (del mínimo al máximo)
    grupos.selectAll('line.whisker').data(d => [d]).join('line')
      .attr('class', 'whisker')
      .attr('stroke', '#5C554A').attr('stroke-width', 1)
      .transition().duration(t)
      .attr('x1', d => x(d.min)).attr('x2', d => x(d.max));
    // Caja: rango central (q1-q3), centrada en su tick
    grupos.selectAll('rect.cuerpo').data(d => [d]).join('rect')
      .attr('class', 'cuerpo')
      .attr('height', y.bandwidth()).attr('rx', 3)
      .attr('y', -y.bandwidth() / 2)
      .attr('stroke', '#5C554A').attr('stroke-width', 0.8)
      .transition().duration(t)
      .attr('x', d => x(d.q1)).attr('width', d => x(d.q3) - x(d.q1))
      .attr('fill', d => colorCaja(d));
    // Mediana (dentro de la caja)
    grupos.selectAll('line.mediana').data(d => [d]).join('line')
      .attr('class', 'mediana')
      .attr('stroke', '#26221C').attr('stroke-width', 2.6)
      .transition().duration(t)
      .attr('x1', d => x(d.mediana)).attr('x2', d => x(d.mediana))
      .attr('y1', -y.bandwidth() / 2).attr('y2', y.bandwidth() / 2);
    // Valor de la mediana, más allá del bigote para que nada lo tache
    grupos.selectAll('text.valor').data(d => [d]).join('text')
      .attr('class', 'valor data-label')
      .attr('text-anchor', 'start')
      .transition().duration(t)
      .attr('x', d => x(d.max) + 10).attr('y', 4)
      .attr('fill', '#26221C')
      .text(d => CAZA.fmt.eur(d.mediana));

    // ---- Anotación (estado 1): arriba a la derecha, sin tapar las cajas ----
    const texto = ['86,5 € con turoperadores tradicionales',
                   'frente a 107 € en la venta directa'];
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
      s.attr('transform', `translate(${M.left + iw - ancho - 8},${M.top + 6})`);
    });
    anota.transition().duration(t).attr('opacity', 1);
  }

  return {
    init(cont, data) {
      container = cont;
      datos = data.mito3;
      draw(false);
    },
    update(p) {
      paso = p;
      draw(true);
    },
    resize() { draw(false); }
  };
})();
