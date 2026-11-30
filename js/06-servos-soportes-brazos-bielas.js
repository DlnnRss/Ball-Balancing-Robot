/* 06 · SERVOS, SOPORTES, BRAZOS Y BIELAS. Dos patas: una a 0° (mueve la punta +X de la cruz)
   y otra a -90° (mueve la punta +Z). Cada servo inclina la plataforma en un solo eje. */
(function () {
  var M = APP.M, C = APP.COL, S = M.sv;
  var cSop = APP.add('soportes', 'Soportes de servo (×2)', 'm', true);
  var cSrv = APP.add('servos', 'Servomotores MG995 (×2)', 'e', false);
  var cBra = APP.add('brazos', 'Brazos del servo (×2)', 'm', true);
  var cBie = APP.add('bielas', 'Bielas impresas y rótulas (×2)', 'm', true);
  var hP = M.yArm - S.h / 2;                                   // altura del soporte bajo el servo

  [0, -90].forEach(function (a) {
    var gs = APP.legGroup(cSop.g, a), gv = APP.legGroup(cSrv.g, a);
    var gb = APP.legGroup(cBra.g, a), gl = APP.legGroup(cBie.g, a);

    APP.box(S.l + 4, hP, S.t * 0.7, C.print, [M.sx - S.shaft, hP / 2, S.off], gs);          // soporte
    APP.box(S.l, S.h, S.t, C.dark, [M.sx - S.shaft, M.yArm, S.off], gv);                     // cuerpo del servo
    var sh = APP.cyl(3, S.off - S.t / 2, C.metal, [M.sx, M.yArm, (S.off - S.t / 2) / 2], gv, 16);
    sh.rotation.x = Math.PI / 2;                                                              // eje
    var hn = APP.cyl(7, 2.5, C.metal, [M.sx, M.yArm, 0], gv, 24);
    hn.rotation.x = Math.PI / 2;                                                              // cuerno

    var arm = new THREE.Group();                                                              // brazo (gira en el eje)
    arm.position.set(M.sx, M.yArm, 0); gb.add(arm);
    APP.box(M.La, 7, 2.5, C.print, [-M.La / 2, 0, 0], arm);

    var link = APP.cyl(2.5, M.Ll, C.print, [M.ac, (M.yArm + M.Hc) / 2, 0], gl, 16);           // biela
    var ts = APP.sph(3.5, C.dark, [M.ac, M.yArm, 0], gl);                                     // rótula en el brazo
    var jt = APP.sph(3.5, C.dark, [M.ac, M.Hc, 0], gl);                                       // rótula en la cruz
    APP.legs.push({ a: a, arm: arm, link: link, ts: ts, jt: jt });
  });

  cSop.off.set(M.sx - S.shaft, hP / 2, S.off);
  cSrv.off.set(M.sx - S.shaft, M.yArm + S.h / 2, S.off);
  cBra.ref = APP.legs[0].arm; cBra.off.set(-M.La / 2, 0, 0);
  cBie.ref = APP.legs[0].link;
})();
