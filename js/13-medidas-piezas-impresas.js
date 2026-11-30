/* 13 · MEDIDAS DE LAS PIEZAS A IMPRIMIR (referencia para Fusion).
   Todo se calcula desde APP.M, es decir, desde el panel táctil: si cambias el panel en el archivo 01, esta tabla se actualiza sola. */
(function () {
  var host = document.getElementById('medidas'), built = false;
  function n(x) { return x.toFixed(1); }

  function table(head, rows, cls) {
    var h = '<table><tr>' + head.map(function (t) { return '<th>' + t + '</th>'; }).join('') + '</tr>';
    rows.forEach(function (r) {
      h += '<tr>' + r.map(function (t, i) { return '<td' + (i === cls ? ' class="v"' : '') + '>' + t + '</td>'; }).join('') + '</tr>';
    });
    return h + '</table>';
  }

  function build() {
    var M = APP.M, S = M.sv, hP = M.yArm - S.h / 2;
    var piezas = [
      ['Cruz · brazo del eje X', 'Prisma', n(2 * M.ac + M.crossW) + ' × ' + n(M.crossW) + ' × ' + n(M.crossT), '1', 'Largo × ancho × grosor. Puede imprimirse junto con el otro brazo como una sola cruz.'],
      ['Cruz · brazo del eje Y', 'Prisma', n(M.crossW) + ' × ' + n(2 * M.ac + M.crossW) + ' × ' + n(M.crossT), '1', 'Cruza el otro brazo en el centro, a ' + n(M.crossY0) + ' mm sobre el centro del pivote.'],
      ['Bandeja del panel', 'Placa', n(M.trayW) + ' × ' + n(M.trayD) + ' × ' + n(M.trayT), '1', 'Sobresale 3.0 mm por lado del panel. No cubrir el área activa de ' + n(M.AW) + ' × ' + n(M.AD) + '.'],
      ['Brazo del servo', 'Prisma', n(M.La) + ' × 7.0 × 2.5', '2', 'Largo (del eje a la rótula) × ancho × grosor. En el modelo es muy delgado: conviene engrosarlo y añadir el agujero del cuerno del servo y el de la rótula.'],
      ['Soporte del servo', 'Bloque', n(S.l + 4) + ' × ' + n(S.t * 0.7) + ' × ' + n(hP), '2', 'Largo × ancho × alto. El eje del servo queda a ' + n(M.sx) + ' mm del pivote y a ' + n(M.yArm) + ' mm sobre el tablero.'],
      ['Columna del pivote', 'Cilindro', 'Ø10.0 × ' + n(M.Hc - 8), '1', 'Con base circular de Ø28.0 × 4.0. La rótula del pivote queda a ' + n(M.Hc) + ' mm sobre el tablero.'],
      ['Biela', 'Cilindro', 'Ø5.0 × ' + n(M.Ll), '2', 'Largo entre centros de las rótulas. Una biela impresa de Ø5 es frágil: considera un diámetro mayor o una varilla M3.']
    ];
    var ref = [
      ['Panel táctil', n(M.W) + ' × ' + n(M.D) + ' × ' + n(M.panelT), '7.362 × 5.551 pulgadas, base de todas las medidas'],
      ['Área activa del panel', n(M.AW) + ' × ' + n(M.AD), '6.772 × 5.1 pulgadas'],
      ['Pivote a punta de la cruz', n(M.ac), 'Donde van las rótulas, en los ejes X e Y'],
      ['Altura del pivote sobre el tablero', n(M.Hc), 'Centro de la rótula del pivote'],
      ['Eje del servo', n(M.sx) + ' del pivote, ' + n(M.yArm) + ' de altura', 'Brazo en reposo: horizontal'],
      ['Servo MG995', n(S.l) + ' × ' + n(S.h) + ' × ' + n(S.t), 'Medidas del cuerpo'],
      ['Tablero base (no se imprime)', n(M.B) + ' × ' + n(M.B) + ' × ' + n(M.baseT), 'Madera o MDF'],
      ['Zona de electrónica', n(M.zone) + ' × ' + n(M.zone), 'Esquina trasera izquierda del tablero']
    ];
    return '<h2>Piezas a imprimir en 3D (medidas en mm)</h2>' +
      '<p>Todas las medidas salen del panel táctil resistivo (' + n(M.W) + ' × ' + n(M.D) + ' mm). Son las del modelo 3D, para usarlas como referencia en Fusion; ajusta grosores y agujeros según tu impresora y los tornillos que uses.</p>' +
      table(['Pieza', 'Forma', 'Medidas (mm)', 'Cantidad', 'Notas'], piezas, 2) +
      '<h2>Medidas de referencia del conjunto (mm)</h2>' +
      table(['Elemento', 'Medida', 'Observación'], ref, 1);
  }

  APP.toggleMeasures = function () {
    if (!built) { host.innerHTML = build(); built = true; }
    return !host.classList.toggle('oculto');
  };
})();
