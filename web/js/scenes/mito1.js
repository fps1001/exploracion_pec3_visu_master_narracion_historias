/* =====================================================================
   mito1.js — Cancelación según la antelación
   Estados: 0) lollipop por tramo · 1) dumbbell City vs Resort (mediana
   de antelación) · 2) veredicto: énfasis en la pendiente.
   ===================================================================== */
window.CAZA = window.CAZA || {};
CAZA.scenes = CAZA.scenes || {};

CAZA.scenes.mito1 = (function () {
  const M = { top: 96, right: 34, bottom: 64, left: 70 };
  const HOTELES = ['City Hotel', 'Resort Hotel'];
  const colorHotel = d3.scaleOrdinal()
    .domain(HOTELES).range(['#1A5B8C', '#2E5E4E']);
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

    // Filas: tasa global y por hotel, por tramo de antelación
    const filas = datos.tramos.map(tr => {
      const hh = datos.tramos_hotel.filter(d => d.tramo === tr.tramo);
      return {
        tramo: tr.tramo,
        reservas: tr.reservas,
        tasa: tr.tasa_cancelacion,
        city: hh.find(d => d.hotel === 'City Hotel').tasa_cancelacion,
        resort: hh.find(d => d.hotel === 'Resort Hotel').tasa_cancelacion
      };
    });
    const centro = d => x(d.tramo) + x.bandwidth() / 2;

    const x = d3.scaleBand().domain(filas.map(d => d.tramo))
      .range([0, iw]).padding(0.45);
    const y = d3.scaleLinear().domain([0, 0.72]).range([ih, 0]);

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

    svg.selectAll('text.chart-title').data([null]).join('text')
      .attr('class', 'chart-title').attr('x', M.left).attr('y', 34)
      .text('La cancelación crece con la antelación');
    svg.selectAll('text.chart-subtitle').data([null]).join('text')
      .attr('class', 'chart-subtitle').attr('x', M.left).attr('y', 56)
      .text(paso === 0
        ? 'Reservas canceladas según cuándo se hicieron · 117.395 reservas'
        : 'City Hotel frente a Resort Hotel en cada tramo de antelación');

    // ---- Estado 0: lollipop (tallo + punto por tramo) ----
    const gSolo = g.selectAll('g.lolli').data(paso === 0 ? [null] : [])
      .join('g').attr('class', 'lolli');
    gSolo.selectAll('line.tallo').data(paso === 0 ? filas : [], d => d.tramo)
      .join('line').attr('class', 'tallo')
      .attr('stroke', '#B9CDE0').attr('stroke-width', 3)
      .attr('x1', centro).attr('x2', centro)
      .transition().duration(t)
      .attr('y1', y(0)).attr('y2', d => y(d.tasa));
    gSolo.selectAll('circle').data(paso === 0 ? filas : [], d => d.tramo)
      .join('circle')
      .attr('cx', centro).attr('r', 9)
      .attr('fill', '#1A5B8C')
      .transition().duration(t)
      .attr('cy', d => y(d.tasa));
    gSolo.selectAll('text').data(paso === 0 ? filas : [], d => d.tramo)
      .join('text').attr('class', 'data-label')
      .attr('x', centro).attr('text-anchor', 'middle')
      .attr('fill', '#26221C')
      .transition().duration(t)
      .attr('y', d => y(d.tasa) - 16)
      .text(d => CAZA.fmt.pct(d.tasa));

    // ---- Estados 1-2: dumbbell City vs Resort ----
    const gDumb = g.selectAll('g.dumb').data(paso >= 1 ? [null] : [])
      .join('g').attr('class', 'dumb');
    gDumb.selectAll('line.conector').data(paso >= 1 ? filas : [], d => d.tramo)
      .join('line').attr('class', 'conector')
      .attr('stroke', '#C9C2B4').attr('stroke-width', 3)
      .attr('x1', centro).attr('x2', centro)
      .transition().duration(t)
      .attr('y1', d => y(d.city)).attr('y2', d => y(d.resort));
    HOTELES.forEach(hotel => {
      const key = hotel === 'City Hotel' ? 'city' : 'resort';
      const lado = hotel === 'City Hotel' ? 1 : -1;
      gDumb.selectAll(`circle.${key}`)
        .data(paso >= 1 ? filas : [], d => d.tramo)
        .join('circle').attr('class', key)
        .attr('cx', centro).attr('r', 8)
        .attr('fill', colorHotel(hotel))
        .transition().duration(t)
        .attr('cy', d => y(d[key]));
      gDumb.selectAll(`text.${key}`)
        .data(paso >= 1 ? filas : [], d => d.tramo)
        .join('text').attr('class', `${key} data-label`)
        .attr('font-size', '10.5px')
        .attr('text-anchor', lado === 1 ? 'start' : 'end')
        .attr('fill', colorHotel(hotel))
        .transition().duration(t)
        .attr('x', d => centro(d) + 13 * lado)
        .attr('y', d => y(d[key]) + 4)
        .text(d => CAZA.fmt.pct(d[key]));
    });

    // Leyenda directa (estados 1-2)
    const leg = svg.selectAll('g.legenda').data(paso >= 1 ? [null] : [])
      .join('g').attr('class', 'legenda')
      .attr('transform', `translate(${M.left + iw - 220},${M.top - 38})`);
    leg.selectAll('g').data(HOTELES).join('g')
      .attr('transform', (d, i) => `translate(${i * 118},0)`)
      .each(function (d) {
        const s = d3.select(this);
        s.selectAll('circle').data([null]).join('circle')
          .attr('r', 5.5).attr('cy', -4).attr('fill', colorHotel(d));
        s.selectAll('text').data([null]).join('text')
          .attr('x', 12).attr('y', 0).attr('font-size', '11.5px')
          .attr('fill', '#5C554A')
          .text(d === 'City Hotel' ? 'City (Lisboa)' : 'Resort (Algarve)');
      });

    // ---- Anotaciones ----
    const textos = {
      1: ['Las canceladas se reservaron antes', 'mediana: 113 días frente a 47'],
      2: ['Más antelación, más cancelación', 'de 18,9 % a 59,4 % entre los extremos']
    };
    const anota = svg.selectAll('g.anota').data(
      textos[paso] ? [paso] : [], d => d
    ).join('g').attr('class', 'anota annotation')
      .attr('transform', paso === 1
        ? `translate(${M.left + 8},${M.top + 8})`
        : `translate(${M.left + iw - 276},${M.top + 8})`)
      .attr('opacity', 0);
    anota.each(function (d) {
      const s = d3.select(this);
      s.selectAll('rect').data([null]).join('rect')
        .attr('rx', 8).attr('width', 266).attr('height', 52);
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
      datos = data.mito1;
      draw(false);
    },
    update(p) {
      paso = p;
      draw(true);
    },
    resize() { draw(false); }
  };
})();
