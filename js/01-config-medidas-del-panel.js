/* 01 · MEDIDAS. Todas las dimensiones del modelo (en mm) salen de las del panel táctil resistivo.
   Si cambias el panel, cambia solo W y D y el modelo completo se reescala. */
window.APP = { comp: [], legs: [] };   // APP es el espacio común donde cada archivo deja sus piezas

(function () {
  var IN = 25.4;
  var W = 7.362 * IN;      // ancho del panel: 187.0 mm
  var D = 5.551 * IN;      // alto del panel: 141.0 mm
  APP.M = {
    IN: IN, rad: Math.PI / 180,
    W: W, D: D, AW: 6.772 * IN, AD: 5.1 * IN,          // panel y su área activa
    trayW: W + 6, trayD: D + 6, trayT: 4,               // bandeja impresa que sostiene el panel
    panelT: 3.5,                                        // grosor del panel
    crossW: 0.075 * W, crossT: 6, crossY0: 4,           // brazos de la cruz impresa
    ac: 0.46 * W,                                       // del pivote a la punta de la cruz
    B: 1.5 * W, baseT: 12,                              // tablero base (cuadrado)
    postS: 15, postH: 0.95 * W,                         // (sin uso: se quitaron las columnas)
    Hc: 0.55 * W,                                       // altura del pivote sobre el tablero
    La: 0.16 * W, yArm: 0.25 * W,                       // largo del brazo del servo y altura de su eje
    ball: 0.064 * W,                                    // radio de la bola
    zone: 0.6 * W,                                      // zona reservada a la electrónica (cuadrada)
    sv: { l: 40.7, h: 19.7, t: 42.9, off: 25.45, shaft: 10.5 }   // servo MG995 (medidas reales)
  };
  var M = APP.M;
  M.sx = M.ac + M.La;                                   // posición del eje del servo
  M.Ll = M.Hc - M.yArm;                                 // largo de la biela
  M.panelTop = M.crossY0 + M.crossT + M.trayT + M.panelT; // altura de la cara del panel sobre el pivote
  M.bxMax = W / 2 - M.ball;                             // límite de la bola en X sobre el panel
  M.bzMax = D / 2 - M.ball;                             // límite de la bola en Z sobre el panel
  // Brazos con pasadores: brazo_0 = cuerno del servo (de fábrica), brazo_1 = barra impresa, brazo_2 = pasadores impresos
  M.horn = { holeD: 2.0, t: 2.5, w: 7 };                  // cuerno de fábrica. MIDE con calibrador el agujero del extremo y corrige holeD
  M.bar = { w: 7, t: 4, z: -4.3 };                        // brazo_1: ancho, grosor y posición lateral (junto al cuerno)
  M.pegL = { d: M.horn.holeD - 0.2, len: 8.2, z: -2.2 };  // brazo_2 inferior: pasa por la barra y por el agujero del cuerno
  M.pegU = { d: 3.0, hole: 3.4, len: 8.3, z: -2.15 };     // brazo_2 superior: entra en la muesca de la plataforma
  M.lug = { r: 7, t: 4 };                                 // muesca circular de la plataforma (agujero al centro)
})();
