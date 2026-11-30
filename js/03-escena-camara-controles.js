/* 03 · ESCENA, CÁMARA Y CONTROLES. Fondo blanco, luces, rejilla, vistas y giro con el mouse o el dedo. */
(function () {
  var host = document.getElementById('vista3d');
  APP.stage = document.getElementById('stage');

  APP.scene = new THREE.Scene();
  APP.scene.background = new THREE.Color(0xffffff);
  APP.camera = new THREE.PerspectiveCamera(32, 1, 1, 5000);
  APP.renderer = new THREE.WebGLRenderer({ antialias: true });
  APP.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  host.appendChild(APP.renderer.domElement);

  APP.scene.add(new THREE.AmbientLight(0xffffff, 0.8));
  var d1 = new THREE.DirectionalLight(0xffffff, 0.6); d1.position.set(300, 600, 400); APP.scene.add(d1);
  var d2 = new THREE.DirectionalLight(0xffffff, 0.25); d2.position.set(-400, 200, -300); APP.scene.add(d2);
  APP.scene.add(new THREE.GridHelper(900, 30, 0xc8c8c8, 0xe8e8e8));

  // root: origen en la cara superior del tablero. tilt: gira alrededor del pivote (parte inclinable).
  APP.root = new THREE.Group(); APP.root.position.y = APP.M.baseT; APP.scene.add(APP.root);
  APP.tilt = new THREE.Group(); APP.tilt.position.set(0, APP.M.Hc, 0); APP.root.add(APP.tilt);

  APP.controls = new THREE.OrbitControls(APP.camera, APP.renderer.domElement);
  APP.controls.enableDamping = true; APP.controls.dampingFactor = 0.08;
  APP.controls.minDistance = 200; APP.controls.maxDistance = 2500;
  APP.controls.maxPolarAngle = Math.PI;   // permite girar también por debajo de la plataforma

  APP.views = { iso: [560, 460, 640], top: [0, 950, 0.1], front: [0, 160, 950], under: [240, 28, 240] };   // 'under': mira hacia arriba, bajo la plataforma
  APP.setView = function (k) {
    var p = APP.views[k];
    APP.camera.position.set(p[0], p[1], p[2]);
    var t = k === 'under' ? [0, 120, 0] : [0, 95, 0];
    APP.controls.target.set(t[0], t[1], t[2]);
    APP.controls.update();
  };
  APP.resize = function () {
    var w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    APP.renderer.setSize(w, h);
    APP.camera.aspect = w / h;
    APP.camera.zoom = Math.min(1, APP.camera.aspect / 1.2);
    APP.camera.updateProjectionMatrix();
  };
})();
