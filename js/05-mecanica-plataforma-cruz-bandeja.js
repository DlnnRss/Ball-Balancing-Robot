/* 05 · MECÁNICA: plataforma impresa (cruz + bandeja del panel + muescas circulares con agujero)
   y brazo_2 superior (pasadores que entran en esas muescas).
   A diferencia del modelo del video, que usa una lámina de acrílico, aquí la bandeja sostiene el panel. */
(function () {
  var M = APP.M, C = APP.COL;
  var c = APP.add('plataforma', 'Plataforma impresa: cruz, bandeja y muescas', 'm', true, APP.tilt);
  var y0 = M.crossY0;
  APP.box(2 * M.ac + M.crossW, M.crossT, M.crossW, C.print, [0, y0 + M.crossT / 2, 0], c.g);          // brazo X de la cruz
  APP.box(M.crossW, M.crossT - 0.05, 2 * M.ac + M.crossW, C.print, [0, y0 + M.crossT / 2, 0], c.g);   // brazo Z de la cruz
  APP.box(M.trayW, M.trayT, M.trayD, C.print, [0, y0 + M.crossT + M.trayT / 2 + 0.02, 0], c.g);       // bandeja
  c.off.set(M.trayW / 2, y0 + M.crossT + 2, 15);

  // Muesca circular con agujero al centro, bajo la punta de cada brazo de la cruz (una por servo)
  [0, -90].forEach(function (a) {
    var g = APP.legGroup(c.g, a);
    var lug = APP.cyl(M.lug.r, M.lug.t, C.print, [M.ac, 0, 0], g, 32); lug.rotation.x = Math.PI / 2;
    var hole = APP.cyl(M.pegU.hole / 2, M.lug.t + 0.1, C.black, [M.ac, 0, 0], g, 20); hole.rotation.x = Math.PI / 2;
  });

  // brazo_2 superior: pasador que une el brazo_1 con la muesca de la plataforma
  var c2 = APP.add('brazo2s', 'Brazo_2 superior: pasador a la plataforma (×2)', 'm', true, APP.tilt);
  [0, -90].forEach(function (a) {
    var g = APP.legGroup(c2.g, a);
    var p = APP.cyl(M.pegU.d / 2, M.pegU.len, C.print, [M.ac, 0, M.pegU.z], g, 16); p.rotation.x = Math.PI / 2;
  });
  c2.off.set(M.ac, 0, M.pegU.z);
})();
