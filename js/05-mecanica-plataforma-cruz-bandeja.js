/* 05 · MECÁNICA: plataforma impresa (cruz + bandeja donde descansa el panel táctil).
   A diferencia del modelo del video, que usa una lámina de acrílico, aquí la bandeja sostiene el panel. */
(function () {
  var M = APP.M, C = APP.COL;
  var c = APP.add('plataforma', 'Plataforma impresa: cruz y bandeja del panel', 'm', true, APP.tilt);
  var y0 = M.crossY0;
  APP.box(2 * M.ac + M.crossW, M.crossT, M.crossW, C.print, [0, y0 + M.crossT / 2, 0], c.g);          // brazo X de la cruz
  APP.box(M.crossW, M.crossT - 0.05, 2 * M.ac + M.crossW, C.print, [0, y0 + M.crossT / 2, 0], c.g);   // brazo Z de la cruz
  APP.box(M.trayW, M.trayT, M.trayD, C.print, [0, y0 + M.crossT + M.trayT / 2 + 0.02, 0], c.g);       // bandeja
  c.off.set(M.trayW / 2, y0 + M.crossT + 2, 15);
})();
