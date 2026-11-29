/* 07 · ELECTRÓNICA: panel táctil, ESP32-S3, regleta, entrada DC, condensador, cinta del panel y fuente externa.
   Todo lo que va dentro de la base se acomoda en la zona de electrónica (esquina trasera izquierda). */
(function () {
  var M = APP.M, C = APP.COL, c;
  var ex = -64, ez = -100;                                   // centro del ESP32-S3 dentro de la zona

  // Panel táctil resistivo (parte inclinable)
  c = APP.add('panel', 'Panel táctil resistivo 8.4 pulgadas', 'e', false, APP.tilt);
  var y0 = M.crossY0 + M.crossT + M.trayT;
  APP.box(M.W, M.panelT, M.D, C.black, [0, y0 + M.panelT / 2, 0], c.g);
  APP.box(M.AW, 0.4, M.AD, 0x4a4a4a, [0, y0 + M.panelT + 0.2, 0], c.g);                      // área activa
  c.off.set(60, M.panelTop + 1, 45);

  // ESP32-S3 con cuatro separadores
  c = APP.add('esp', 'ESP32-S3 (placa de desarrollo)', 'e', false);
  APP.box(69, 1.6, 25.4, C.dark, [ex, 4.8, ez], c.g);
  APP.box(26, 3, 18, C.mid, [ex + 17, 7.1, ez], c.g);                                         // módulo con antena
  APP.box(58, 8.5, 2.5, C.black, [ex, 9.5, ez - 11], c.g);                                    // pines laterales
  APP.box(58, 8.5, 2.5, C.black, [ex, 9.5, ez + 11], c.g);
  APP.box(7.5, 3.2, 9, C.metal, [ex - 31.5, 6.5, ez], c.g);                                   // USB-C
  [[-30, -10], [30, -10], [-30, 10], [30, 10]].forEach(function (p) {
    APP.cyl(2.5, 4, C.mid, [ex + p[0], 2, ez + p[1]], c.g, 12);
  });
  c.off.set(ex, 12, ez);

  // Regleta de borneras (distribuye 5 a 6 V y GND a los servos)
  c = APP.add('regleta', 'Regleta de borneras', 'e', false);
  APP.box(45, 15, 17, 0x2f2f2f, [ex, 7.5, -68], c.g);
  [-14, 0, 14].forEach(function (x) { APP.cyl(3.5, 1.2, C.metal, [ex + x, 15.6, -68], c.g, 16); });
  c.off.set(ex, 16, -68);

  // Condensador de 1000 µF
  c = APP.add('cap', 'Condensador 1000 µF', 'e', false);
  APP.cyl(6.5, 20, 0x1f1f1f, [-100, 10, -40], c.g, 24);
  APP.cyl(6.6, 3, C.metal, [-100, 18, -40], c.g, 24);
  c.off.set(-100, 21, -40);

  // Entrada DC, interruptor y fusible (junto al borde trasero)
  c = APP.add('dc', 'Entrada DC, interruptor y fusible', 'e', false);
  APP.box(36, 14, 22, 0x2a2a2a, [-40, 7, -128], c.g);
  var jack = APP.cyl(5.5, 30, C.mid, [-40, 9, -140], c.g, 20); jack.rotation.x = Math.PI / 2;
  APP.box(10, 6, 8, C.metal, [-25, 17, -128], c.g);
  var fz = APP.cyl(3, 14, C.mid, [-52, 17, -128], c.g, 12); fz.rotation.z = Math.PI / 2;
  c.off.set(-40, 18, -128);

  // Cinta del panel: baja junto al pivote y llega al ESP32-S3
  c = APP.add('cinta', 'Cinta del panel (4 hilos)', 'e', false);
  APP.box(8, M.Hc - 6, 0.5, 0x909090, [-12, (M.Hc + 6) / 2, 0], c.g);
  APP.box(8, 0.5, 90, 0x909090, [-12, 5.2, -45], c.g);
  APP.box(28, 0.5, 8, 0x909090, [-26, 5.2, -90], c.g);
  c.off.set(-12, 50, 0);

  // Fuente de 5 a 6 V (externa) con su cable hacia la entrada DC
  c = APP.add('fuente', 'Fuente 5 a 6 V (externa)', 'e', false);
  APP.box(60, 30, 36, C.dark, [-40, 15, -200], c.g);
  var cab = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-40, 9, -155), new THREE.Vector3(-40, 6, -182)]),
    new THREE.LineBasicMaterial({ color: 0x333333 }));
  c.g.add(cab);
  c.off.set(-40, 31, -200);
})();
