/* 08 · SIMULACIÓN: bola, controlador PID y cinemática de los dos servos. Dura 15 s.
   Se ajusta aquí lo "rápido" que se ve: GE (gravedad aparente), KP/KD/KI (PID) y TAU (retardo del servo). */
(function () {
  var M = APP.M, rad = M.rad;
  var GE = 700;                     // gravedad aparente en mm/s² (menor = bola más lenta)
  var LIM = 0.17;                   // inclinación máxima de la plataforma (rad, unos 10°)
  var KP = 0.00116, KD = 0.0022, KI = 0.00002;   // ganancias del PID (rad por mm, por mm/s, por mm·s)
  var TAU = 0.3;                    // retardo del servo (s): más grande = respuesta más lenta
  var DUR = 15;                     // duración de la simulación (s)

  var c = APP.add('bola', 'Bola de acero', 'm', false, APP.tilt);
  var ball = APP.sph(M.ball, 0x7a7a7a, [0, M.panelTop + M.ball, 0], c.g);
  ball.material.metalness = 0.7; ball.material.roughness = 0.3;
  c.ref = ball;

  var S = APP.sim = { on: false, t: 0, bx: 0, bz: 0, vx: 0, vz: 0, tx: 0, tz: 0, ix: 0, iz: 0,
                      pushed: false, sv: [0, 0], onChange: null };
  var eu = new THREE.Euler(), rl = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), dv = new THREE.Vector3();
  function cl(x, m) { return Math.max(-m, Math.min(m, x)); }

  S.reset = function () { S.bx = 0.27 * M.W; S.bz = -0.25 * M.D; S.vx = S.vz = S.ix = S.iz = 0; S.t = 0; S.pushed = false; };
  S.reset();
  S.start = function () { S.reset(); S.on = true; if (S.onChange) S.onChange(true); };
  S.stop = function () { S.on = false; if (S.onChange) S.onChange(false); };
  S.toggle = function () { if (S.on) S.stop(); else S.start(); };

  S.update = function (dt) {
    var cz = 0, cx = 0;
    if (S.on) {
      S.t += dt;
      if (S.t >= DUR) S.stop();
      else if (!S.pushed && S.t > 7) { S.vx += 50; S.vz -= 35; S.pushed = true; }   // empujón a los 7 s
    }
    if (S.on) {                                              // PID: posición, velocidad e integral de la bola
      S.ix = cl(S.ix + S.bx * dt, 200); S.iz = cl(S.iz + S.bz * dt, 200);
      cz = cl(KP * S.bx + KD * S.vx + KI * S.ix, LIM);       // inclinación alrededor de Z (corrige X)
      cx = cl(-(KP * S.bz + KD * S.vz + KI * S.iz), LIM);    // inclinación alrededor de X (corrige Z)
    }
    var k = 1 - Math.exp(-dt / TAU);                         // el servo sigue la orden con retardo
    S.tz += (cz - S.tz) * k; S.tx += (cx - S.tx) * k;
    if (S.on) {                                              // física: la bola rueda hacia el lado más bajo
      S.vx += -GE * Math.sin(S.tz) * dt; S.vz += GE * Math.sin(S.tx) * dt;
      var f = Math.exp(-0.5 * dt); S.vx *= f; S.vz *= f;
      S.bx += S.vx * dt; S.bz += S.vz * dt;
      if (Math.abs(S.bx) > M.bxMax) { S.bx = Math.sign(S.bx) * M.bxMax; S.vx *= -0.35; }
      if (Math.abs(S.bz) > M.bzMax) { S.bz = Math.sign(S.bz) * M.bzMax; S.vz *= -0.35; }
    }
    ball.position.x = S.bx; ball.position.z = S.bz;
    APP.tilt.rotation.set(S.tx, 0, S.tz);
    eu.set(S.tx, 0, S.tz, 'XYZ');

    // Cinemática de cada servo: se halla el ángulo del brazo para que la biela alcance la punta de la cruz
    APP.legs.forEach(function (L, i) {
      var a = L.a * rad, LA = M.La, LR = M.Ll;
      rl.set(M.ac * Math.cos(a) + M.bar.z * Math.sin(a), 0, -M.ac * Math.sin(a) + M.bar.z * Math.cos(a)).applyEuler(eu);
      var lx = rl.x * Math.cos(a) - rl.z * Math.sin(a);
      var lz = rl.x * Math.sin(a) + rl.z * Math.cos(a);
      var jy = M.Hc + rl.y;
      var ex = M.sx - lx, ey = M.yArm - jy, r = Math.hypot(ex, ey);
      var al = Math.atan2(ey, -ex);
      var ac = Math.acos(cl((LR * LR - LA * LA - r * r) / (2 * LA) / r, 1));
      var p1 = al + ac, p2 = al - ac, ph = Math.abs(p1) < Math.abs(p2) ? p1 : p2;   // ángulo del brazo
      L.arm.rotation.z = -ph;
      var tx = M.sx - LA * Math.cos(ph), ty = M.yArm + LA * Math.sin(ph);
      dv.set(lx - tx, jy - ty, lz - M.bar.z);
      var len = dv.length();
      L.link.position.set((tx + lx) / 2, (ty + jy) / 2, (M.bar.z + lz) / 2);
      L.link.scale.y = len / LR;
      L.link.quaternion.setFromUnitVectors(up, dv.normalize());
      L.pegL.position.set(tx, ty, M.pegL.z);
      S.sv[i] = ph / rad;
    });
  };

  function f(n) { return (n < 0 ? '−' : '+') + Math.abs(n).toFixed(1); }
  S.text = function () {
    return (S.on ? 'Simulando: ' + S.t.toFixed(1) + ' / ' + DUR + ' s' : 'Simulación detenida') +
      ' · Bola X ' + f(S.bx) + ' mm, Y ' + f(S.bz) + ' mm · Servo X ' + f(S.sv[0]) + '°, Servo Y ' + f(S.sv[1]) +
      '° (+ = el brazo sube) · Lado +X del panel ' + f(S.tz / rad) + '°, lado +Y ' + f(-S.tx / rad) + '°';
  };
})();
