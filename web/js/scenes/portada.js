/* =====================================================================
   portada.js — constelación de reservas: cada punto es una reserva
   (antelación frente a tarifa), animada al cargar la página.
   ===================================================================== */
window.CAZA = window.CAZA || {};
CAZA.scenes = CAZA.scenes || {};

CAZA.scenes.portada = (function () {
  let container, puntos, primerDibujo = true;

  function draw(animar) {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    const svg = d3.select(container).selectAll('svg').data([null])
      .join('svg').attr('viewBox', `0 0 ${w} ${h}`);

    const x = d3.scaleLinear().domain([0, 737]).range([w * 0.06, w * 0.97]);
    const y = d3.scaleLinear().domain([0, 430]).range([h * 0.88, h * 0.12]);
    const color = d3.scaleOrdinal()
      .domain(['City Hotel', 'Resort Hotel'])
      .range(['#7FB2D4', '#E06D53']);

    const data = puntos.slice(0, 900);

    const sel = svg.selectAll('circle').data(data, (d, i) => i);
    sel.join(
      enter => {
        const c = enter.append('circle')
          .attr('cx', () => Math.random() * w)
          .attr('cy', () => Math.random() * h)
          .attr('r', 0)
          .attr('fill', d => color(d.hotel))
          .attr('fill-opacity', 0.38);
        return animar
          ? c.transition().duration(CAZA.dur(1400))
              .delay((d, i) => (i % 60) * 12)
              .attr('cx', d => x(d.lead_time))
              .attr('cy', d => y(Math.min(d.adr, 430)))
              .attr('r', 3.2)
          : c.attr('cx', d => x(d.lead_time))
             .attr('cy', d => y(Math.min(d.adr, 430)))
             .attr('r', 3.2);
      },
      update => animar ? update : update
        .attr('cx', d => x(d.lead_time))
        .attr('cy', d => y(Math.min(d.adr, 430)))
    );
  }

  return {
    init(cont, data) {
      container = cont;
      puntos = data.mito2.scatter;
      draw(primerDibujo && !CAZA.rm);
      primerDibujo = false;
    },
    update() { /* la portada no tiene pasos */ },
    resize() { draw(false); }
  };
})();
