/* =====================================================================
   mito2.js — Última hora y precio
   Pasos: barras de ADR por tramo → morphing a dispersión (cada punto es
   una reserva) + línea de tendencia → franja de los últimos 7 días →
   efecto ajustado (-2,00 €/mes de antelación).
   ===================================================================== */
window.CAZA = window.CAZA || {};
CAZA.scenes = CAZA.scenes || {};

CAZA.scenes.mito2 = (function () {
  const M = { top: 92, right: 26, bottom: 64, left: 68 };
  // Rangos reales de cada tramo de antelación (días)
  const RANGOS = {
    '< 30 días': [0, 30],
    '30-90 días': [30, 90],
    '90-200 días': [90, 200],
    '> 200 días': [200, 737]
  };
  let container, datos, paso = 0;

  function tramoDe(lead) {
    if (lead < 30) return '< 30 días';
    if (lead < 90) return '30-90 días';
    if (lead < 200) return '90-200 días';
    return '> 200 días';
  }

  function draw(animar) {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    const iw = w - M.left - M.right, ih = h - M.top - M.bottom;
    const t = animar ? CAZA.dur(750) : 0;

    const svg = d3.select(container).selectAll('svg').data([null]).join('svg')
      .attr('viewBox', `0 0 ${w} ${h}`);
    const g = svg.selectAll('g.marco').data([null]).join('g').attr('class', 'marco')
      .attr('transform', `translate(${M.left},${M.top})`);

    const x = d3.scaleLinear().domain([0, 737]).range([0, iw]);
    // Cambio de escala deliberado: de barras (0-125 €) a dispersión (0-430 €)
    const yMax = paso >= 2 ? 430 : 125;
    const y = d3.scaleLinear().domain([0, yMax]).range([ih, 0]);
    const colorHotel = d3.scaleOrdinal()
      .domain(['City Hotel', 'Resort Hotel'])
      .range(['#1A5B8C', '#E06D53']);

    // Rejilla y ejes
    g.selectAll('g.grid').data([null]).join('g').attr('class', 'grid')
      .transition().duration(t)
      .call(d3.axisLeft(y).ticks(5).tickSize(-iw).tickFormat(''))
      .selection().call(s => s.select('.domain').remove());
    g.selectAll('g.ax-y').data([null]).join('g').attr('class', 'ax ax-y')
      .transition().duration(t)
      .call(d3.axisLeft(y).ticks(5).tickSizeOuter(0).tickPadding(7)
        .tickFormat(v => CAZA.fmt.eur0(v)))
      .selection().call(s => s.select('.domain').remove());
    g.selectAll('g.ax-x').data([null]).join('g').attr('class', 'ax ax-x')
      .attr('transform', `translate(0,${ih})`)
      .call(d3.axisBottom(x).ticks(8).tickSizeOuter(0).tickPadding(9)
        .tickFormat(d => d + ' d'))
      .call(s => s.select('.domain').attr('stroke', '#D9D0C1'));

    svg.selectAll('text.chart-title').data([null]).join('text')
      .attr('class', 'chart-title').attr('x', M.left).attr('y', 34)
      .text('Los chollos de última hora no aparecen');
    svg.selectAll('text.chart-subtitle').data([null]).join('text')
      .attr('class', 'chart-subtitle').attr('x', M.left).attr('y', 56)
      .text(paso >= 2
        ? 'Cada punto es una reserva (muestra de 1.500): antelación frente a tarifa media diaria'
        : 'Tarifa media diaria (ADR) según los días de antelación de la reserva');
    svg.selectAll('text.x-label').data([null]).join('text')
      .attr('class', 'chart-subtitle')
      .attr('x', M.left + iw).attr('y', h - 18).attr('text-anchor', 'end')
      .text('Días de antelación (lead_time)');

    // ---- Barras por tramo (pasos 0-1; se desvanecen en el paso 2) ----
    const barras = datos.tramos.map(d => {
      const [a, b] = RANGOS[d.tramo];
      return { ...d, x0: x(a), x1: x(b) };
    });
    const gBarras = g.selectAll('g.barras').data([null]).join('g').attr('class', 'barras');
    gBarras.selectAll('rect')
      .data(barras, d => d.tramo)
      .join(
        en => en.append('rect')
          .attr('x', d => d.x0).attr('width', d => Math.max(2, d.x1 - d.x0 - 4))
          .attr('y', ih).attr('height', 0)
          .attr('fill', paso === 0 ? '#C9C2B4' : '#1A5B8C')
          .attr('rx', 2)
          .call(r => r.transition().duration(t)
            .attr('y', d => y(d.adr_medio)).attr('height', d => ih - y(d.adr_medio))),
        ac => ac.call(r => r.transition().duration(t)
          .attr('x', d => d.x0).attr('width', d => Math.max(2, d.x1 - d.x0 - 4))
          .attr('y', d => y(d.adr_medio)).attr('height', d => ih - y(d.adr_medio))
          .attr('fill', paso === 0 ? '#C9C2B4' : '#1A5B8C')
          .attr('opacity', paso >= 2 ? 0 : 1))
      );
    gBarras.selectAll('text')
      .data(paso === 1 ? barras : [], d => d.tramo)
      .join('text')
      .attr('class', 'data-label')
      .attr('x', d => (d.x0 + d.x1) / 2).attr('text-anchor', 'middle')
      .attr('fill', '#26221C')
      .transition().duration(t)
      .attr('y', d => y(d.adr_medio) - 8)
      .text(d => CAZA.fmt.eur(d.adr_medio));

    // ---- Dispersión (desde el paso 2): morphing desde la parte superior de
    //      las barras hacia la posición real de cada reserva ----
    const gPuntos = g.selectAll('g.puntos').data([null]).join('g').attr('class', 'puntos');
    const muestra = datos.scatter;
    gPuntos.selectAll('circle')
      .data(muestra, (d, i) => i)
      .join('circle')
      .attr('r', 2.7)
      .attr('fill', d => colorHotel(d.hotel))
      .attr('fill-opacity', 0)
      .transition().duration(t).delay((d, i) => (i % 40) * 6)
      .attr('fill-opacity', paso >= 2 ? 0.45 : 0)
      .attr('cx', d => {
        if (paso >= 2) return x(d.lead_time);
        const [a, b] = RANGOS[tramoDe(d.lead_time)];
        return x((a + b) / 2);
      })
      .attr('cy', d => {
        if (paso >= 2) return y(Math.min(d.adr, 430));
        const tr = datos.tramos.find(k => k.tramo === tramoDe(d.lead_time));
        return y(tr.adr_medio);
      });

    // ---- Línea de tendencia (medias por tramos de 30 días) ----
    const linea = d3.line()
      .x(d => x(d.lead_time_medio))
      .y(d => y(Math.min(d.adr_medio, 430)));
    const gTrend = g.selectAll('g.trend').data(paso >= 2 ? [null] : [])
      .join('g').attr('class', 'trend');
    const path = gTrend.selectAll('path').data([datos.tendencia]).join('path')
      .attr('fill', 'none')
      .attr('stroke', paso >= 4 ? '#C2543C' : '#2E5E4E')
      .attr('stroke-width', paso >= 4 ? 3 : 1.8)
      .attr('d', linea);
    if (animar && paso === 2 && !CAZA.rm) {
      const L = path.node().getTotalLength();
      path.attr('stroke-dasharray', `${L} ${L}`).attr('stroke-dashoffset', L)
        .transition().duration(CAZA.dur(1100)).attr('stroke-dashoffset', 0);
    }

    // ---- Franja de los últimos 7 días (paso 3) ----
    const gFranja = g.selectAll('g.franja').data(paso === 3 ? [null] : [])
      .join('g').attr('class', 'franja');
    gFranja.selectAll('rect').data([null]).join('rect')
      .attr('x', x(0)).attr('width', Math.max(6, x(7) - x(0)))
      .attr('y', 0).attr('height', ih)
      .attr('fill', '#E06D53').attr('fill-opacity', 0.16);
    gFranja.selectAll('text').data([null]).join('text')
      .attr('class', 'data-label')
      .attr('x', x(7) + 8).attr('y', 22).attr('fill', '#C2543C')
      .text('últimos 7 días: 95,4 € de media');

    // ---- Anotaciones ----
    const textos = {
      2: ['Nube plana, con un valle al fondo',
          'la tarifa baja en el extremo de máxima antelación'],
      3: ['Hay descuento de última hora… pero modesto',
          '95,4 € frente a 104,9 € de media del resto'],
      4: ['Ajustando por composición: -2,00 € por noche',
          'por cada 30 días más de antelación (IC 95 %: -2,05 a -1,94)']
    };
    const anota = svg.selectAll('g.anota').data(
      textos[paso] ? [paso] : [], d => d
    ).join('g').attr('class', 'anota annotation')
      .attr('transform', paso === 3
        ? `translate(${M.left + iw - 300},${M.top + ih - 76})`
        : `translate(${M.left + iw - 320},${M.top + 8})`)
      .attr('opacity', 0);
    anota.each(function (d) {
      const s = d3.select(this);
      s.selectAll('rect').data([null]).join('rect')
        .attr('rx', 8).attr('width', 310).attr('height', 52);
      const lines = textos[d];
      s.selectAll('text').data(lines).join('text')
        .attr('x', 12).attr('y', (dd, i) => 21 + i * 18)
        .attr('fill', (dd, i) => i === 0 ? '#26221C' : '#5C554A')
        .text(dd => dd);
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
