/* 12 · PRINCIPAL. Conecta los botones y ejecuta el bucle: simulación, cámara, dibujo y etiquetas. Debe cargarse al final. */
(function () {
  function $(id) { return document.getElementById(id); }
  APP.resize(); window.addEventListener('resize', APP.resize);
  APP.setView('iso');                                     // vista inicial isométrica

  Array.prototype.forEach.call(document.querySelectorAll('[data-v]'), function (b) {
    b.onclick = function () { APP.setView(b.getAttribute('data-v')); };
  });
  $('btnEtq').onclick = function () { this.classList.toggle('on', APP.toggleLabels()); };
  function closeMed() { if (!$('medidas').classList.contains('oculto')) { APP.toggleMeasures(); $('btnMed').classList.remove('on'); } }
  function closeEsq() { if (!$('esquema').classList.contains('oculto')) { APP.toggleSchematic(); $('btnEsq').classList.remove('on'); } }
  $('btnEsq').onclick = function () { closeMed(); this.classList.toggle('on', APP.toggleSchematic()); };
  $('btnMed').onclick = function () { closeEsq(); this.classList.toggle('on', APP.toggleMeasures()); };
  $('btnSim').onclick = function () { APP.sim.toggle(); };
  APP.sim.onChange = function (on) {
    $('btnSim').textContent = on ? 'Detener simulación' : 'Iniciar simulación (15 s)';
    $('btnSim').classList.toggle('on', on);
  };

  var tp = performance.now(), rt = 0;
  function loop(t) {
    requestAnimationFrame(loop);
    var dt = Math.min(Math.max((t - tp) / 1000, 0.001), 0.05); tp = t;
    APP.sim.update(dt);
    APP.controls.update();
    APP.renderer.render(APP.scene, APP.camera);
    APP.updateLabels();
    rt -= dt; if (rt <= 0) { rt = 0.1; $('simInfo').textContent = APP.sim.text(); }
  }
  requestAnimationFrame(loop);
})();
