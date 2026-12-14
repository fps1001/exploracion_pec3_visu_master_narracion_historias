/* =====================================================================
   main.js — cableado del reportaje
   Scroll nativo + Scrollama para los pasos; position:sticky para el
   gráfico fijo. Sin scrolljack: solo lectura y transiciones.
   ===================================================================== */
(function () {
  const data = window.CAZA_DATOS;

  // Fotografías editoriales (generadas con IA, en web/assets/). Si falta un
  // archivo, la imagen se retira sola y manda el fondo degradado.
  const FOTOS = {
    activas: true,
    portada: 'assets/portada.jpg',
    mito1: 'assets/mito1.jpg',
    mito2: 'assets/mito2.jpg',
    mito3: 'assets/mito3.jpg',
    recepcion: 'assets/hotel-recepcion.jpg',
    cierre: 'assets/cierre.jpg'
  };
  if (FOTOS.activas) {
    document.querySelectorAll('[data-foto]').forEach(img => {
      img.onerror = () => img.remove();
      img.src = FOTOS[img.dataset.foto];
    });
  } else {
    document.querySelectorAll('[data-foto]').forEach(img => img.remove());
  }

  if (!data) {
    console.error('No se encontraron datos (data/datos.js).');
    return;
  }

  // ---- 1. Inicializar escenas ----
  const escenas = [];
  document.querySelectorAll('[data-scene]').forEach(section => {
    const scene = CAZA.scenes[section.dataset.scene];
    if (!scene) return;
    const graphic = section.querySelector('.graphic');
    if (graphic) scene.init(graphic, data);
    escenas.push(scene);
  });

  // ---- 2. Scrollama: pasos de cada escena scrollytelling ----
  if (window.scrollama) {
    document.querySelectorAll('.scrolly').forEach(section => {
      const scene = CAZA.scenes[section.dataset.scene];
      const steps = section.querySelectorAll('.step');
      if (!scene || !steps.length) return;
      scrollama()
        .setup({ step: steps, offset: 0.55, progress: false, debug: false })
        .onStepEnter(({ index }) => scene.update(index));
    });
  } else {
    console.warn('Scrollama no disponible: los gráficos quedan en su estado inicial.');
  }

  // ---- 3. Barra de progreso ----
  const bar = document.getElementById('progressBar');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (bar) bar.style.width = pct + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- 4. Navegación de puntos (sección activa) ----
  const dots = document.querySelectorAll('.dots__item');
  const obs = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (e.isIntersecting) {
        dots.forEach(d =>
          d.classList.toggle('is-active', d.dataset.dot === e.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  ['portada', 'mito1', 'mito2', 'mito3', 'cierre'].forEach(id => {
    const el = document.getElementById(id);
    if (el) obs.observe(el);
  });

  // ---- 5. Redibujado al cambiar el tamaño ----
  let temp;
  window.addEventListener('resize', () => {
    clearTimeout(temp);
    temp = setTimeout(() => escenas.forEach(s => s.resize()), 180);
  });
})();
