/* =====================================================================
   mito3.js — Canal de compra y precio (diagrama de cajas por segmento)
   Pasos: cajas → destacar venta directa frente a turoperadores
   tradicionales → anotación de matiz.
   ===================================================================== */
window.CAZA = window.CAZA || {};
CAZA.scenes = CAZA.scenes || {};

CAZA.scenes.mito3 = (function () {
  const M = { top: 96, right: 34, bottom: 60, left: 150 };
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
      .domain([0, d3.max(segs, d => d.max) * 1.06]).range([0, iw]);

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

    svg.selectAll('text.chart-title').data([null]).join('text')
      .attr('class', 'chart-title').attr('x', M.left - 140).attr('y', 34)
      .text('Lo que paga cada tipo de cliente');
    svg.selectAll('text.chart-subtitle').data([null]).join('text')
      .attr('class', 'chart-subtitle').attr('x', M.left - 140).attr('y', 56)
      .text('Tarifa media diaria (ADR) por segmento de mercado · caja: rango central · línea: mediana');
    svg.selectAll('text.x-label').data([null]).join('text')
      .attr('class', 'chart-subtitle')
      .attr('x', M.left + iw).attr('y', h - 16).attr('text-anchor', 'end')
      .text('Tarifa media diaria (euros)');

    const destacados = ['Direct', 'Offline TA/TO'];
    const colorCaja = d => {
      if (paso === 0) return '#C9C2B4';
      if (paso >= 2) {
        if (d.market_segment === 'Direct') return '#E06D53';
        if (d.market_segment === 'Offline TA/TO') return '#2E5E4E';
        return '#D8D2C4';
      }
      return '#1A5B8C';
    };
    const opacidad = d => (paso >= 2 && !destacados.includes(d.market_segment)) ? 0.5 : 1;

    const gCajas = g.selectAll('g.cajas').data([null]).join('g').attr('class', 'cajas');
    const grupos = gCajas.selectAll('g.caja')
      .data(segs, d => d.market_segment)
      .join('g').attr('class', 'caja')
      .attr('transform', d => `translate(0,${y(d.market_segment) + y.bandwidth() / 2})`)
      .attr('opacity', d => opacidad(d))
      .style('cursor', 'default')
      .on('mousemove touchstart', function (event, d) {
        CAZA.tooltip.show(
          `<b>${d.market_segment}</b><br>` +
          `Mediana: ${CAZA.fmt.eur(d.mediana)}<br>` +
          `Media: ${CAZA.fmt.eur(d.media)}<br>` +
          `Reservas: ${CAZA.fmt.num(d.reservas)}`,
          event.clientX, event.clientY);
      })
      .on('mouseleave', () => CAZA.tooltip.hide());

    // Bigotes
    grupos.selectAll('line.whisker').data(d => [d]).join('line')
      .attr('class', 'whisker')
      .attr('stroke', '#5C554A').attr('stroke-width', 1)
      .transition().duration(t)
      .attr('x1', d => x(d.min)).attr('x2', d => x(d.max));
    // Caja
    grupos.selectAll('rect.cuerpo').data(d => [d]).join('rect')
      .attr('class', 'cuerpo')
      .attr('height', y.bandwidth()).attr('rx', 3)
      .attr('stroke', '#5C554A').attr('stroke-width', 0.8)
      .transition().duration(t)
      .attr('x', d => x(d.q1)).attr('width', d => x(d.q3) - x(d.q1))
      .attr('fill', d => colorCaja(d));
    // Mediana
    grupos.selectAll('line.mediana').data(d => [d]).join('line')
      .attr('class', 'mediana')
      .attr('stroke', '#26221C').attr('stroke-width', 2.2)
      .transition().duration(t)
      .attr('x1', d => x(d.mediana)).attr('x2', d => x(d.mediana))
      .attr('y1', -y.bandwidth() / 2).attr('y2', y.bandwidth() / 2);
    // Etiqueta de mediana
    grupos.selectAll('text.valor').data(d => [d]).join('text')
      .attr('class', 'valor data-label')
      .attr('text-anchor', 'start')
      .transition().duration(t)
      .attr('x', d => x(d.q3) + 8).attr('y', 4)
      .attr('fill', '#26221C')
      .text(d => CAZA.fmt.eur(d.mediana));

    // ---- Anotaciones ----
    const textos = {
      2: ['86,5 € con turoperadores tradicionales', 'frente a 107 € en la venta directa'],
      3: ['La venta directa no es la más barata', 'corporativo: 65 € · grupos: 70,5 € · online: 110 €']
    };
    const anota = svg.selectAll('g.anota').data(
      textos[paso] ? [paso] : [], d => d
    ).join('g').attr('class', 'anota annotation')
      .attr('transform', `translate(${M.left - 130},${M.top + ih - 86})`)
      .attr('opacity', 0);
    anota.each(function (d) {
      const s = d3.select(this);
      s.selectAll('rect').data([null]).join('rect')
        .attr('rx', 8).attr('width', 300).attr('height', 52);
      s.selectAll('text').data(textos[d]).join('text')
        .attr('x', 12).attr('y', (dd, i) => 21 + i * 18)
        .attr('fill', (dd, i) => i === 0 ? '#26221C' : '#5C554A')
        .text(dd => dd);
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
