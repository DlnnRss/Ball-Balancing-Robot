/* 06 · SERVOS, SOPORTES Y BRAZOS. Dos patas: una a 0° (mueve la punta +X de la cruz) y otra a -90° (punta +Z).
   brazo_0 = cuerno de fábrica del servo (no se imprime) · brazo_1 = barra principal impresa
   brazo_2 = pasadores impresos (el inferior va aquí; el superior está en el archivo 05). */
(function () {
  var M = APP.M, C = APP.COL, S = M.sv;
  var cSop = APP.add('soportes', 'Soportes de servo (×2)', 'm', true);
  var cSrv = APP.add('servos', 'Servomotores MG995 (×2)', 'e', false);
  var cB0 = APP.add('brazo0', 'Brazo_0: cuerno del servo, de fábrica (×2)', 'm', false);
  var cB1 = APP.add('brazo1', 'Brazo_1: barra principal impresa (×2)', 'm', true);
  var cB2 = APP.add('brazo2i', 'Brazo_2 inferior: pasador al cuerno (×2)', 'm', true);
  var hP = M.yArm - S.h / 2;                                   // altura del soporte bajo el servo

  [0, -90].forEach(function (a) {
    var gs = APP.legGroup(cSop.g, a), gv = APP.legGroup(cSrv.g, a);
    var g0 = APP.legGroup(cB0.g, a), g1 = APP.legGroup(cB1.g, a), g2 = APP.legGroup(cB2.g, a);

    APP.box(S.l + 4, hP, S.t * 0.7, C.print, [M.sx - S.shaft, hP / 2, S.off], gs);          // soporte
    APP.box(S.l, S.h, S.t, C.dark, [M.sx - S.shaft, M.yArm, S.off], gv);                     // cuerpo del servo
    var sh = APP.cyl(3, S.off - S.t / 2, C.metal, [M.sx, M.yArm, (S.off - S.t / 2) / 2], gv, 16);
    sh.rotation.x = Math.PI / 2;                                                              // eje del servo

    var arm = new THREE.Group();                                                              // brazo_0: gira en el eje
    arm.position.set(M.sx, M.yArm, 0); g0.add(arm);
    APP.box(2 * M.La, M.horn.w, M.horn.t, 0x3c3c3c, [0, 0, 0], arm);                          // cuerno doble de fábrica
    var hub = APP.cyl(7, M.horn.t, 0x3c3c3c, [0, 0, 0], arm, 24); hub.rotation.x = Math.PI / 2;
    var hh = APP.cyl(M.horn.holeD / 2, M.horn.t + 0.1, C.black, [-M.La, 0, 0], arm, 12);      // agujero de fábrica del extremo
    hh.rotation.x = Math.PI / 2;

    var link = APP.box(M.bar.w, M.Ll, M.bar.t, C.print, [M.ac, (M.yArm + M.Hc) / 2, M.bar.z], g1);   // brazo_1
    var pegL = APP.cyl(M.pegL.d / 2, M.pegL.len, C.print, [M.ac, M.yArm, M.pegL.z], g2, 12);        // brazo_2 inferior
    pegL.rotation.x = Math.PI / 2;
    APP.legs.push({ a: a, arm: arm, link: link, pegL: pegL });
  });

  cSop.off.set(M.sx - S.shaft, hP / 2, S.off);
  cSrv.off.set(M.sx - S.shaft, M.yArm + S.h / 2, S.off);
  cB0.ref = APP.legs[0].arm; cB0.off.set(-M.La / 2, 0, 0);
  cB1.ref = APP.legs[0].link;
  cB2.ref = APP.legs[0].pegL;
})();
