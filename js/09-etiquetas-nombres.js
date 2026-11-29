/* 09 · ETIQUETAS. Botón "Nombres de componentes": muestra el nombre de cada componente visible.
   Mecánicos a la izquierda (recuadro claro, línea continua), electrónicos a la derecha (recuadro oscuro, línea punteada).
   Las piezas a imprimir llevan una franja verde. */
(function () {
  var lay = document.getElementById('etq'), ov = document.getElementById('ov'), NS = 'http://www.w3.org/2000/svg';
  var items = null, on = false, v = new THREE.Vector3();

  function build() {
    items = APP.comp.map(function (c) {
      var el = document.createElement('div');
      el.className = 'lb ' + c.tipo + (c.print ? ' p' : '');
      el.textContent = c.name; lay.appendChild(el);
      var ln = document.createElementNS(NS, 'line'); ln.setAttribute('class', 'ln ' + c.tipo); ov.appendChild(ln);
      var dt = document.createElementNS(NS, 'circle'); dt.setAttribute('r', 3); dt.setAttribute('class', 'dot'); ov.appendChild(dt);
      return { c: c, el: el, ln: ln, dt: dt };
    });
  }
  function hide(o) { o.el.style.display = o.ln.style.display = o.dt.style.display = 'none'; }
  function show(o) { o.el.style.display = o.ln.style.display = o.dt.style.display = ''; }

  APP.toggleLabels = function () {
    on = !on;
    if (on && !items) build();
    if (!on && items) items.forEach(hide);
    return on;
  };

  APP.updateLabels = function () {
    if (!on) return;
    var w = APP.stage.clientWidth, h = APP.stage.clientHeight, cm = 0, ce = 0;
    ov.setAttribute('width', w); ov.setAttribute('height', h);
    items.forEach(function (o) {
      if (!o.c.g.visible) { hide(o); return; }
      show(o);
      o.c.ref.localToWorld(v.copy(o.c.off)); v.project(APP.camera);
      var x = (v.x + 1) / 2 * w, y = (1 - v.y) / 2 * h;
      var m = o.c.tipo === 'm';
      var ly = 10 + (m ? cm++ : ce++) * 26, bw = o.el.offsetWidth;
      var ex = m ? 8 + bw : w - 8 - bw;
      o.el.style.left = (m ? 8 : ex) + 'px'; o.el.style.top = ly + 'px';
      o.ln.setAttribute('x1', ex); o.ln.setAttribute('y1', ly + o.el.offsetHeight / 2);
      o.ln.setAttribute('x2', x); o.ln.setAttribute('y2', y);
      o.dt.setAttribute('cx', x); o.dt.setAttribute('cy', y);
    });
  };
})();
