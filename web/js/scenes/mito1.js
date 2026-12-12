/* =====================================================================
   mito1.js — Cancelación según la antelación de la reserva
   Barras por tramos de antelación; resaltado de alta antelación;
   desglose por hotel; anotación de medianas.
   ===================================================================== */
window.CAZA = window.CAZA || {};
CAZA.scenes = CAZA.scenes || {};

CAZA.scenes.mito1 = (function () {
  const M = { top: 92, right: 26, bottom: 64, left: 68 };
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

    const tramos = datos.tramos.map(d => d.tramo);
    const x = d3.scaleBand().domain(tramos).range([0, iw]).padding(0.34);
    const x1 = d3.scaleBand().domain(HOTELES).range([0, x.bandwidth()]).padding(0.12);
    const y = d3.scaleLinear().domain([0, 0.72]).range([ih, 0]);

    // Rejilla y ejes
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

    // Títulos
    svg.selectAll('text.chart-title').data([null]).join('text')
      .attr('class', 'chart-title').attr('x', M.left).attr('y', 34)
      .text('La cancelación crece con la antelación');
    svg.selectAll('text.chart-subtitle').data([null]).join('text')
      .attr('class', 'chart-subtitle').attr('x', M.left).attr('y', 56)
      .text('Porcentaje de reservas canceladas según cuándo se hicieron · 117.395 reservas');
    svg.selectAll('text.chart-subtitle').data([null]).join('text')
      .attr('class', 'chart-subtitle').attr('x', M.left).attr('y', 78)
      .text('Eje X: tramos de antelación · Eje Y: tasa de cancelación');

    // ---- Barras simples (pasos 0-2) ----
    const colorSolo = (d, i) => {
      if (paso === 0) return '#C9C2B4';
      if (paso === 2) return i >= 2 ? '#E06D53' : '#B9CDE0';
      return '#1A5B8C';
    };
    const gSolo = g.selectAll('g.bars-solo').data(paso <= 2 ? [null] : [])
      .join('g').attr('class', 'bars-solo');
    gSolo.selectAll('rect')
      .data(paso <= 2 ? datos.tramos : [], d => d.tramo)
      .join(
        en => en.append('rect')
          .attr('x', d => x(d.tramo))
          .attr('width', x.bandwidth())
          .attr('y', ih).attr('height', 0)
          .attr('fill', (d, i) => colorSolo(d, i))
          .call(r => r.transition().duration(t)
            .attr('y', d => y(d.tasa_cancelacion))
            .attr('height', d => ih - y(d.tasa_cancelacion))),
        ac => ac.call(r => r.transition().duration(t)
          .attr('x', d => x(d.tramo)).attr('width', x.bandwidth())
          .attr('y', d => y(d.tasa_cancelacion))
          .attr('height', d => ih - y(d.tasa_cancelacion))
          .attr('fill', (d, i) => colorSolo(d, i)))
      );
    gSolo.selectAll('text')
      .data(paso >= 1 ? datos.tramos : [], d => d.tramo)
      .join('text')
      .attr('class', 'data-label')
      .attr('x', d => x(d.tramo) + x.bandwidth() / 2)
      .attr('text-anchor', 'middle')
      .attr('fill', '#26221C')
      .transition().duration(t)
      .attr('y', d => y(d.tasa_cancelacion) - 8)
      .text(d => CAZA.fmt.pct(d.tasa_cancelacion));

    // ---- Barras por hotel (pasos 3-4) ----
    const gHotel = g.selectAll('g.bars-hotel').data(paso >= 3 ? [null] : [])
      .join('g').attr('class', 'bars-hotel');
    gHotel.selectAll('rect')
      .data(paso >= 3 ? datos.tramos_hotel : [], d => d.hotel + '|' + d.tramo)
      .join(
        en => en.append('rect')
          .attr('x', d => x(d.tramo) + x1(d.hotel))
          .attr('width', x1.bandwidth())
          .attr('y', ih).attr('height', 0)
          .attr('fill', d => colorHotel(d.hotel))
          .call(r => r.transition().duration(t)
            .attr('y', d => y(d.tasa_cancelacion))
            .attr('height', d => ih - y(d.tasa_cancelacion))),
        ac => ac.call(r => r.transition().duration(t)
          .attr('x', d => x(d.tramo) + x1(d.hotel))
          .attr('width', x1.bandwidth())
          .attr('y', d => y(d.tasa_cancelacion))
          .attr('height', d => ih - y(d.tasa_cancelacion))
          .attr('fill', d => colorHotel(d.hotel)))
      );
    gHotel.selectAll('text')
      .data(paso >= 3 ? datos.tramos_hotel : [], d => d.hotel + '|' + d.tramo)
      .join('text')
      .attr('class', 'data-label')
      .attr('font-size', '10.5px')
      .attr('x', d => x(d.tramo) + x1(d.hotel) + x1.bandwidth() / 2)
      .attr('text-anchor', 'middle')
      .attr('fill', '#26221C')
      .transition().duration(t)
      .attr('y', d => y(d.tasa_cancelacion) - 6)
      .text(d => CAZA.fmt.pct(d.tasa_cancelacion));

    // Leyenda directa (pasos 3-4)
    const leg = svg.selectAll('g.legenda').data(paso >= 3 ? [null] : [])
      .join('g').attr('class', 'legenda')
      .attr('transform', `translate(${M.left + iw - 220},${M.top - 40})`);
    leg.selectAll('g').data(HOTELES).join('g')
      .attr('transform', (d, i) => `translate(${i * 118},0)`)
      .each(function (d) {
        const s = d3.select(this);
        s.selectAll('rect').data([null]).join('rect')
          .attr('width', 11).attr('height', 11).attr('y', -9)
          .attr('fill', colorHotel(d));
        s.selectAll('text').data([null]).join('text')
          .attr('x', 16).attr('y', 0).attr('font-size', '11.5px')
          .attr('fill', '#5C554A').text(d);
      });

    // ---- Anotaciones ----
    const anota = svg.selectAll('g.anota').data(
      paso === 2 || paso === 4 ? [paso] : [], d => d
    ).join(
      en => {
        const a = en.append('g').attr('class', 'anota annotation')
          .attr('opacity', 0);
        a.append('rect').attr('rx', 8).attr('width', 260).attr('height', 52);
        a.append('text').attr('x', 12).attr('y', 21);
        a.append('text').attr('x', 12).attr('y', 39).attr('fill', '#5C554A');
        return a.transition().duration(t).attr('opacity', 1).selection();
      },
      ac => ac
    );
    anota.attr('transform', paso === 2
        ? `translate(${M.left + iw - 272},${M.top + 8})`
        : `translate(${M.left + 8},${M.top + 8})`)
      .each(function (d) {
        const s = d3.select(this);
        const l1 = d === 2
          ? 'A más antelación, más cancelación'
          : 'Las canceladas se reservaron antes';
        const l2 = d === 2
          ? 'de 18,9 % a 59,4 % entre los extremos'
          : 'mediana: 113 días frente a 47';
        s.select('text:nth-of-type(1)').text(l1);
        s.select('text:nth-of-type(2)').text(l2);
      });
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
