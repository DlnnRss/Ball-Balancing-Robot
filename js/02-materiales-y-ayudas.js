/* 02 · MATERIALES Y AYUDAS. Colores neutros y funciones para crear cajas, cilindros y esferas.
   Cambia aquí los colores. Solo las piezas a imprimir usan el verde (COL.print). */
(function () {
  APP.COL = { base: 0xe4e4e4, post: 0xd0d0d0, dark: 0x242424, mid: 0x8c8c8c, light: 0xf2f2f2,
              metal: 0xb4b4b4, black: 0x111111, print: 0x4f9a5b };

  var edge = new THREE.LineBasicMaterial({ color: 0x444444, transparent: true, opacity: 0.45 });

  APP.mat = function (c, o) {
    return new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.65, metalness: 0.1 }, o || {}));
  };
  APP.mesh = function (geo, c, pos, parent, noEdge) {
    var m = new THREE.Mesh(geo, APP.mat(c));
    m.position.set(pos[0], pos[1], pos[2]);
    parent.add(m);
    if (!noEdge) m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), edge));
    return m;
  };
  APP.box = function (w, h, d, c, p, par) { return APP.mesh(new THREE.BoxGeometry(w, h, d), c, p, par); };
  APP.cyl = function (r, h, c, p, par, s) { return APP.mesh(new THREE.CylinderGeometry(r, r, h, s || 32), c, p, par); };
  APP.sph = function (r, c, p, par) { return APP.mesh(new THREE.SphereGeometry(r, 18, 14), c, p, par, true); };

  /* Registra un componente en la lista: id, nombre, tipo ('m' mecánico, 'e' electrónico), si se imprime,
     y el grupo 3D donde se dibuja. 'ref' y 'off' fijan dónde apunta la línea de su etiqueta. */
  APP.add = function (id, name, tipo, print, parent) {
    var g = new THREE.Group();
    (parent || APP.root).add(g);
    var c = { id: id, name: name, tipo: tipo, print: !!print, g: g, ref: g, off: new THREE.Vector3() };
    APP.comp.push(c);
    return c;
  };
  /* Grupo girado alrededor del eje vertical, para repetir una pata del servo a 0° y a -90°. */
  APP.legGroup = function (parent, a) {
    var g = new THREE.Group();
    g.rotation.y = a * APP.M.rad;
    parent.add(g);
    return g;
  };
})();
