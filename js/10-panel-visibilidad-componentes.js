/* 10 · PANEL DE VISIBILIDAD. Lista de todos los componentes con casilla para mostrarlos u ocultarlos,
   y botones para ver solo mecánicos, solo electrónicos, solo piezas a imprimir, todos o ninguno. */
(function () {
  var box = document.getElementById('lista'), cbs = {};

  function row(c) {
    var l = document.createElement('label'), i = document.createElement('input');
    i.type = 'checkbox'; i.checked = true;
    i.onchange = function () { c.g.visible = i.checked; };
    cbs[c.id] = i; l.appendChild(i);
    l.appendChild(document.createTextNode(' ' + c.name));
    if (c.print) { var s = document.createElement('span'); s.className = 'chip verde'; s.title = 'Pieza para imprimir en 3D'; l.appendChild(s); }
    return l;
  }
  [['m', 'Mecánicos'], ['e', 'Electrónicos']].forEach(function (g) {
    var h = document.createElement('h3'); h.textContent = g[1]; box.appendChild(h);
    APP.comp.filter(function (c) { return c.tipo === g[0]; }).forEach(function (c) { box.appendChild(row(c)); });
  });

  APP.setVis = function (pred) {
    APP.comp.forEach(function (c) { var on = !!pred(c); c.g.visible = on; cbs[c.id].checked = on; });
  };
  document.getElementById('bTodos').onclick = function () { APP.setVis(function () { return true; }); };
  document.getElementById('bNinguno').onclick = function () { APP.setVis(function () { return false; }); };
  document.getElementById('bMec').onclick = function () { APP.setVis(function (c) { return c.tipo === 'm'; }); };
  document.getElementById('bEle').onclick = function () { APP.setVis(function (c) { return c.tipo === 'e'; }); };
  document.getElementById('bImp').onclick = function () { APP.setVis(function (c) { return c.print; }); };
})();
