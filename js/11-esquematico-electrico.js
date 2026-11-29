/* 11 · ESQUEMÁTICO ELÉCTRICO Y ELECTRÓNICO (dibujo 2D en SVG).
   Muestra el ESP32-S3-DevKitC con sus pines (los usados van rellenos), el panel, los servos, la fuente,
   el fusible, el interruptor, el condensador y las resistencias. Para cambiar un pin, edita USED y las rutas. */
(function () {
  var host = document.getElementById('esquema'), built = false;
  var L = ['3V3', '3V3', 'RST', '4', '5', '6', '7', '15', '16', '17', '18', '8', '3', '46', '9', '10', '11', '12', '13', '14', '5V', 'G'];
  var R = ['G', 'TX', 'RX', '1', '2', '42', '41', '40', '39', '38', '37', '36', '35', '0', '45', '48', '47', '21', '20', '19', 'G', 'G'];
  var USED = { '4': 1, '5': 1, '6': 1, '7': 1, '15': 1, '16': 1 };

  function T(x, y, s, a, z, b) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" font-size="' + (z || 11) + '"' + (b ? ' font-weight="700"' : '') + '>' + s + '</text>'; }
  function Ln(a, b, c, d, w) { return '<line x1="' + a + '" y1="' + b + '" x2="' + c + '" y2="' + d + '" stroke="#111" stroke-width="' + (w || 1.4) + '"/>'; }
  function Pl(p) { return '<polyline points="' + p + '" fill="none" stroke="#111" stroke-width="1.4"/>'; }
  function Rc(x, y, w, h, f, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (f || '#fff') + '" stroke="#111" stroke-width="' + (sw || 1.4) + '"/>'; }
  function Dot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="3.2" fill="#111"/>'; }
  function Gnd(x, y) { return Ln(x, y, x, y + 8) + Ln(x - 9, y + 8, x + 9, y + 8) + Ln(x - 6, y + 12, x + 6, y + 12) + Ln(x - 3, y + 16, x + 3, y + 16); }
  function pinName(p) { return /^\d+$/.test(p) ? 'GPIO' + p : p; }

  function build() {
    var s = '<svg viewBox="0 0 1000 640" width="100%" font-family="Arial,sans-serif" fill="#111">';
    s += T(500, 26, 'Esquemático eléctrico y electrónico', 'middle', 16, 1);

    // ESP32-S3 y sus pines
    s += Rc(420, 60, 160, 470, '#f2f2f2', 2) + T(500, 52, 'ESP32-S3-DevKitC (USB-C)', 'middle', 12, 1);
    L.forEach(function (p, i) {
      var y = 85 + 20 * i, u = USED[p];
      s += '<circle cx="420" cy="' + y + '" r="3.6" fill="' + (u ? '#111' : '#fff') + '" stroke="#555"/>' + T(428, y + 4, pinName(p), 'start', 10, u);
    });
    R.forEach(function (p, i) {
      var y = 85 + 20 * i;
      s += '<circle cx="580" cy="' + y + '" r="3.6" fill="#fff" stroke="#555"/>' + T(572, y + 4, pinName(p), 'end', 10);
    });
    s += T(500, 548, 'Alimentación del ESP32-S3: USB-C (5 V)', 'middle', 10);

    // Panel táctil: 4 hilos a pines ADC1
    s += Rc(40, 110, 160, 120) + T(120, 128, 'Panel táctil resistivo', 'middle', 12, 1) + T(120, 224, '(4 hilos, sin controlador USB)', 'middle', 10);
    ['X+', 'X−', 'Y+', 'Y−'].forEach(function (n, i) {
      var y = 145 + 20 * i;
      s += Ln(200, y, 420, y) + Dot(200, y) + T(192, y + 4, n, 'end', 11) + T(412, y - 4, n + ' · GPIO' + (4 + i), 'end', 10);
    });

    // Servos: señal PWM con resistencia en serie (opcional), V+ y GND por la regleta
    [['Servo X (MG995)', 290, 225, 300, 'GPIO15', 'R1', 214], ['Servo Z (MG995)', 380, 245, 330, 'GPIO16', 'R2', 262]].forEach(function (v, k) {
      var by = v[1], sy = by + 32;
      s += Rc(40, by, 160, 70) + T(120, by + 17, v[0], 'middle', 12, 1);
      s += T(192, sy + 4, 'Señal', 'end', 11) + T(192, sy + 20, 'V+', 'end', 11) + T(192, sy + 34, 'GND', 'end', 11);
      s += Pl('420,' + v[2] + ' ' + v[3] + ',' + v[2] + ' ' + v[3] + ',' + sy + ' 200,' + sy) + Dot(200, sy);
      s += Rc(345, v[2] - 6, 32, 12) + T(361, v[6], v[5] + ' 220 Ω (opc.)', 'middle', 10) + T(414, v[2] - 4, v[4], 'end', 10);
      s += Ln(200, sy + 16, 228, sy + 16) + Dot(200, sy + 16) + T(232, sy + 20, 'V+ 5–6 V', 'start', 10);
      s += Ln(200, sy + 30, 228, sy + 30) + Dot(200, sy + 30) + Gnd(228, sy + 30).replace(/y1="(\d+)"/, 'y1="$1"') + T(246, sy + 38, 'GND', 'start', 10);
    });

    // GND común del ESP32-S3
    s += Ln(420, 505, 380, 505) + Gnd(380, 505) + T(372, 500, 'GND común', 'end', 10);

    // Fuente externa -> fusible -> interruptor -> V+ con condensador
    s += Rc(740, 100, 140, 80) + T(810, 120, 'Fuente externa', 'middle', 12, 1) + T(810, 138, '5 a 6 V, ≥ 5 A', 'middle', 11);
    s += T(872, 129, '+', 'end', 13, 1) + T(810, 172, '−', 'middle', 13, 1);
    s += Pl('880,125 920,125 920,215') + Rc(910, 215, 20, 30) + T(904, 234, 'F1 fusible', 'end', 11);
    s += Ln(920, 245, 920, 275) + Rc(910, 275, 20, 30) + T(904, 294, 'SW1 interruptor', 'end', 11);
    s += Ln(920, 305, 920, 335) + Dot(920, 335) + Ln(920, 335, 800, 335) + T(795, 339, 'V+ 5–6 V hacia los servos (cable rojo)', 'end', 11);
    s += Dot(860, 335) + Ln(860, 335, 860, 365) + Ln(848, 365, 872, 365, 2.4) + Ln(848, 373, 872, 373, 2.4) + Ln(860, 373, 860, 400) + Gnd(860, 400) + T(880, 372, 'C1 1000 µF', 'start', 11);
    s += Ln(810, 180, 810, 210) + Gnd(810, 210) + T(824, 216, 'GND', 'start', 11);
    s += T(500, 600, 'Todas las tierras (GND) se unen en un solo punto: fuente, servos y ESP32-S3.', 'middle', 11);
    return s + '</svg>';
  }

  var notes = '<ul>' +
    '<li>Panel (ADC1): GPIO4 = X+, GPIO5 = X−, GPIO6 = Y+, GPIO7 = Y−. Para leer X: GPIO4 en alto, GPIO5 en bajo y se mide GPIO6 (GPIO7 como entrada flotante). Para leer Y: GPIO6 en alto, GPIO7 en bajo y se mide GPIO4 (GPIO5 flotante).</li>' +
    '<li>Servos: GPIO15 (eje X) y GPIO16 (eje Z), PWM de 50 Hz con el periférico LEDC. Opcional: resistencias R1 y R2 de 220 Ω en serie con la señal.</li>' +
    '<li>Opcional: C2 y C3 de 100 nF de GPIO4 y GPIO6 a GND para filtrar el ruido del panel. Si un servo no responde a 3.3 V, usar un conversor de nivel lógico.</li>' +
    '<li>Los nombres de los pines siguen la serigrafía de la ESP32-S3-DevKitC-1. Confírmalos con tu placa antes de soldar.</li></ul>';

  APP.toggleSchematic = function () {
    if (!built) { host.innerHTML = build() + notes; built = true; }
    return !host.classList.toggle('oculto');
  };
})();
