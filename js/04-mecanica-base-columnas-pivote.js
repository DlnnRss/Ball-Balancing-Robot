/* 04 · MECÁNICA: tablero base, columnas de esquina, zona de electrónica y pivote central. */
(function () {
  var M = APP.M, C = APP.COL, c;

  c = APP.add('base', 'Tablero base (madera o MDF)', 'm', false);
  APP.box(M.B, M.baseT, M.B, C.base, [0, -M.baseT / 2, 0], c.g);
  c.off.set(40, -M.baseT / 2, M.B / 2);

  c = APP.add('postes', 'Columnas de esquina (×4)', 'm', false);
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (s) {
    var k = M.B / 2 - M.postS / 2;
    APP.box(M.postS, M.postH, M.postS, C.post, [s[0] * k, M.postH / 2, s[1] * k], c.g);
  });
  c.off.set(M.B / 2 - M.postS / 2, M.postH * 0.6, M.B / 2 - M.postS / 2);

  // Zona de referencia donde se acomoda la electrónica (cuadrada, medida desde el panel)
  var zx = -M.B / 2 + 20 + M.zone / 2;
  c = APP.add('zona', 'Zona de electrónica (≈' + M.zone.toFixed(0) + ' × ' + M.zone.toFixed(0) + ' mm)', 'm', false);
  APP.box(M.zone, 0.6, M.zone, 0xf3f3f3, [zx, 0.3, zx], c.g);
  c.off.set(zx, 0.6, zx + 30);

  c = APP.add('colpivote', 'Columna del pivote', 'm', true);
  APP.cyl(5, M.Hc - 8, APP.COL.print, [0, (M.Hc - 8) / 2, 0], c.g, 24);
  APP.cyl(14, 4, APP.COL.print, [0, 2, 0], c.g, 32);
  c.off.set(0, 40, 0);

  c = APP.add('rotula', 'Rótula del pivote', 'm', false);
  APP.sph(7, C.metal, [0, M.Hc, 0], c.g);
  c.off.set(0, M.Hc, 0);
})();
