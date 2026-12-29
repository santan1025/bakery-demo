/* 3D gym floor. Needs three.min.js (global THREE).
   api = initLohaFloor3D({container, zones, onSelectZone}); api.selectZone(id) */
(function () {
  var INK = '#2A3036', YELLOW = '#FFC400', PLATE = ['#C62828', '#1E56B0', '#2E7D32'];
  // Same places as the flat plan: centre x, centre z, width, depth
  var AREA = {
    strength: [-2.12, -1.45, 4, 2.6], cardio: [2.12, -1.45, 4, 2.6],
    freeweights: [-2.42, 1.4, 3.4, 2.6], stretching: [0.7, 1.4, 2.6, 2.6], changing: [3.22, 1.4, 1.8, 2.6]
  };

  function col(hex) { return new THREE.Color(hex).convertSRGBToLinear(); }

  window.initLohaFloor3D = function (opt) {
    var box = opt.container, still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return null; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    var scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(28, 1, 0.1, 80), gym = new THREE.Group();
    scene.add(gym);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd9dcd4, 0.7));
    var sun = new THREE.DirectionalLight(0xfff3df, 0.75);
    sun.position.set(-5, 9, 5); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.02;
    sun.shadow.camera.left = sun.shadow.camera.bottom = -6; sun.shadow.camera.right = sun.shadow.camera.top = 6;
    scene.add(sun);

    var mats = {};
    function mat(hex, metal) {
      var k = hex + (metal || 0);
      return mats[k] || (mats[k] = new THREE.MeshStandardMaterial({ color: col(hex), roughness: metal ? 0.4 : 0.75, metalness: metal || 0 }));
    }
    function put(parent, geo, m, x, y, z) {
      var o = new THREE.Mesh(geo, typeof m === 'string' ? mat(m) : m);
      o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o;
    }
    function cube(p, w, h, d, m, x, y, z) { return put(p, new THREE.BoxGeometry(w, h, d), m, x, y, z); }
    function rod(p, r, len, m, x, y, z, axis) {
      var o = put(p, new THREE.CylinderGeometry(r, r, len, 16), m, x, y, z);
      if (axis === 'x') o.rotation.z = Math.PI / 2;
      if (axis === 'z') o.rotation.x = Math.PI / 2;
      return o;
    }
    function at(x, z, turn) { var g = new THREE.Group(); g.position.set(x, 0.09, z); g.rotation.y = turn || 0; gym.add(g); return g; }
    function barbell(p, y, z) {
      rod(p, 0.016, 1.25, '#8A9299', 0, y, z, 'x');
      [-1, 1].forEach(function (s) { PLATE.forEach(function (c, i) { rod(p, 0.15 - i * 0.025, 0.035, c, s * (0.44 + i * 0.042), y, z, 'x'); }); });
    }

    // Floor and low walls
    cube(gym, 9, 0.1, 6.1, '#D3D6CE', 0, -0.05, 0).castShadow = false;
    cube(gym, 9.1, 0.75, 0.08, '#F7F8F5', 0, 0.37, -3.05);
    cube(gym, 0.08, 0.75, 6.1, '#F7F8F5', -4.5, 0.37, 0);

    // Zone pads and their names
    var pads = {}, padList = [];
    function label(text, w) {
      var c = document.createElement('canvas'); c.width = 512; c.height = 96;
      var x = c.getContext('2d'); x.fillStyle = '#14181C'; x.textBaseline = 'middle';
      var s = 78; do { x.font = '600 ' + s + 'px Teko, Hind, sans-serif'; s -= 4; } while (x.measureText(text).width > 500 && s > 20);
      x.fillText(text, 4, 52);
      var t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8;
      var m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 96 / 512), new THREE.MeshBasicMaterial({ map: t, transparent: true }));
      m.rotation.x = -Math.PI / 2; return m;
    }
    opt.zones.forEach(function (z) {
      var a = AREA[z.id]; if (!a) return;
      var p = put(gym, new THREE.BoxGeometry(a[2], 0.08, a[3]), new THREE.MeshStandardMaterial({ color: col('#FFFFFF'), roughness: 0.9 }), a[0], 0.045, a[1]);
      p.castShadow = false; p.userData.zone = z.id; pads[z.id] = p; padList.push(p);
      var w = Math.min(a[2] - 0.2, 2.1), n = label(z.label.toUpperCase(), w);
      n.position.set(a[0] - a[2] / 2 + w / 2 + 0.1, 0.095, a[1] + a[3] / 2 - 0.22); gym.add(n);
    });

    // Strength: two squat racks, cable tower, leg press
    [-3.4, -1.95].forEach(function (x) {
      var g = at(x, -1.75);
      [[-0.33, -0.3], [0.33, -0.3], [-0.33, 0.3], [0.33, 0.3]].forEach(function (p) { cube(g, 0.06, 1.25, 0.06, INK, p[0], 0.62, p[1]); });
      [-0.3, 0.3].forEach(function (z) { cube(g, 0.72, 0.06, 0.06, INK, 0, 1.24, z); });
      [-0.33, 0.33].forEach(function (s) { cube(g, 0.06, 0.06, 0.6, INK, s, 1.24, 0); cube(g, 0.06, 0.06, 0.6, YELLOW, s, 0.03, 0); });
      barbell(g, 0.82, 0.36);
    });
    var c = at(-0.6, -2.15);
    [-0.4, 0.4].forEach(function (x) { cube(c, 0.16, 1.4, 0.2, INK, x, 0.7, 0); cube(c, 0.1, 0.55, 0.05, '#9AA1A8', x, 0.4, 0.11); rod(c, 0.008, 0.6, '#9AA1A8', x, 1, 0.14); rod(c, 0.02, 0.14, YELLOW, x, 0.68, 0.16, 'x'); });
    cube(c, 0.96, 0.1, 0.12, INK, 0, 1.4, 0);
    var l = at(-0.65, -0.95, 0.15);
    cube(l, 0.4, 0.09, 0.42, INK, 0, 0.24, 0.24); cube(l, 0.4, 0.5, 0.08, INK, 0, 0.42, 0.46).rotation.x = 0.5;
    cube(l, 0.06, 0.06, 1.1, '#9AA1A8', 0, 0.12, 0); cube(l, 0.48, 0.4, 0.05, YELLOW, 0, 0.42, -0.4).rotation.x = 0.35;

    // Cardio: four treadmills, two cycles, one rower
    [0.65, 1.45, 2.25, 3.05].forEach(function (x) {
      var g = at(x, -2);
      cube(g, 0.46, 0.1, 1.05, '#59616A', 0, 0.07, 0); cube(g, 0.34, 0.02, 0.95, '#14181C', 0, 0.13, 0.02);
      [-0.2, 0.2].forEach(function (s) { cube(g, 0.045, 0.75, 0.045, INK, s, 0.48, -0.42); cube(g, 0.04, 0.04, 0.4, INK, s, 0.6, -0.24); });
      cube(g, 0.46, 0.22, 0.06, INK, 0, 0.88, -0.42).rotation.x = -0.35; cube(g, 0.28, 0.12, 0.02, YELLOW, 0, 0.895, -0.375).rotation.x = -0.35;
    });
    [3.72, 3.2].forEach(function (x, i) {
      var g = at(i ? 2.95 : 3.7, i ? -0.85 : -0.85);
      rod(g, 0.17, 0.07, INK, 0, 0.24, -0.2, 'x'); rod(g, 0.06, 0.09, YELLOW, 0, 0.24, -0.2, 'x');
      cube(g, 0.34, 0.04, 0.06, INK, 0, 0.03, -0.32); cube(g, 0.34, 0.04, 0.06, INK, 0, 0.03, 0.32); cube(g, 0.05, 0.05, 0.66, INK, 0, 0.07, 0);
      cube(g, 0.05, 0.5, 0.05, INK, 0, 0.3, 0.18); cube(g, 0.16, 0.06, 0.24, '#14181C', 0, 0.57, 0.18);
      cube(g, 0.05, 0.6, 0.05, INK, 0, 0.42, -0.26); rod(g, 0.018, 0.34, INK, 0, 0.73, -0.24, 'x');
    });
    var r = at(1.35, -0.95, Math.PI / 2);
    cube(r, 0.07, 0.05, 1.25, '#9AA1A8', 0, 0.2, 0.1); rod(r, 0.2, 0.09, INK, 0, 0.27, -0.55, 'x'); cube(r, 0.22, 0.06, 0.2, '#14181C', 0, 0.27, 0.2);
    rod(r, 0.015, 0.36, YELLOW, 0, 0.36, -0.3, 'x'); cube(r, 0.3, 0.18, 0.05, INK, 0, 0.09, 0.68); 

    // Free weights: dumbbell rack, three benches, a loaded bar
    var d = at(-2.45, 0.66);
    [[0.24, 0.1], [0.5, -0.06]].forEach(function (row) {
      cube(d, 2.7, 0.04, 0.24, INK, 0, row[0], row[1]);
      for (var i = 0; i < 9; i++) {
        var s = 0.045 + i * 0.004, x = -1.2 + i * 0.3;
        rod(d, 0.014, 0.18, '#9AA1A8', x, row[0] + 0.07, row[1], 'z');
        [-0.08, 0.08].forEach(function (z) { rod(d, s, 0.06, '#14181C', x, row[0] + 0.07, row[1] + z, 'z'); });
      }
    });
    [-1.38, 1.38].forEach(function (x) { cube(d, 0.05, 0.56, 0.4, INK, x, 0.28, 0); });
    [-3.6, -2.75, -1.9].forEach(function (x, i) {
      var g = at(x, 1.62);
      cube(g, 0.27, 0.08, 0.5, '#14181C', 0, 0.32, 0.18);
      var b = cube(g, 0.27, 0.08, 0.6, '#14181C', 0, 0.32, -0.32); if (i) { b.position.set(0, 0.32 + 0.1 * i, -0.3); b.rotation.x = 0.32 * i; }
      cube(g, 0.06, 0.28, 0.06, YELLOW, 0, 0.14, 0.34); cube(g, 0.06, 0.28, 0.06, YELLOW, 0, 0.14, -0.26); cube(g, 0.34, 0.04, 0.05, INK, 0, 0.02, 0.36); cube(g, 0.34, 0.04, 0.05, INK, 0, 0.02, -0.28);
    });
    var o = at(-1.15, 1.65, Math.PI / 2); barbell(o, 0.15, 0);

    // Stretching: mats, foam rollers, ball
    ['#5E8C6A', '#C9797F', '#4F7CAC', '#5E8C6A', '#C9797F', '#4F7CAC'].forEach(function (m, i) {
      cube(gym, 0.5, 0.025, 0.95, m, 0 + (i % 3) * 0.7, 0.1, 0.72 + Math.floor(i / 3) * 1.08);
    });
    [0, 1].forEach(function (i) { rod(gym, 0.07, 0.42, i ? '#14181C' : YELLOW, 1.72, 0.165, 0.45 + i * 0.2, 'x'); });
    put(gym, new THREE.SphereGeometry(0.21, 28, 20), '#8FB7D9', 1.4, 0.32, 1.98);

    // Changing rooms: two rooms with lockers and a bench each
    cube(gym, 0.05, 0.7, 2.5, '#F7F8F5', 2.36, 0.43, 1.35); cube(gym, 1.7, 0.7, 0.05, '#F7F8F5', 3.24, 0.43, 1.32);
    [0.3, 1.52].forEach(function (z) {
      for (var i = 0; i < 5; i++) { cube(gym, 0.25, 0.75, 0.22, i % 2 ? '#59616A' : '#6E7780', 2.62 + i * 0.265, 0.46, z); cube(gym, 0.02, 0.07, 0.01, YELLOW, 2.7 + i * 0.265, 0.5, z + 0.115); }
      cube(gym, 0.9, 0.05, 0.2, '#B98A5A', 3.15, 0.3, z + 0.52); cube(gym, 0.05, 0.2, 0.16, INK, 2.8, 0.19, z + 0.52); cube(gym, 0.05, 0.2, 0.16, INK, 3.5, 0.19, z + 0.52);
    });

    // View, drag and tap
    var angle = -0.32, target = -0.32, raf = 0, seen = true, startX = null, moved = 0;
    var el = renderer.domElement;
    el.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab';
    box.appendChild(el);
    function draw() {
      raf = 0;
      if (Math.abs(target - angle) > 0.001) { angle += (target - angle) * (still ? 1 : 0.15); wake(); }
      gym.rotation.y = angle;
      renderer.render(scene, camera);
    }
    function wake() { if (!raf && seen) raf = requestAnimationFrame(draw); }
    function size() {
      var w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h;
      var dist = Math.max(13.4, 21.5 / Math.min(camera.aspect, 1.75));
      camera.position.set(0, dist * 0.68, dist * 0.76); camera.lookAt(0, 0, 0.12); camera.updateProjectionMatrix(); wake();
    }
    if ('ResizeObserver' in window) new ResizeObserver(size).observe(box); else { window.addEventListener('resize', size); setTimeout(size, 50); }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; wake(); }).observe(box.parentNode);
    el.addEventListener('pointerdown', function (e) { startX = e.clientX; moved = 0; el.style.cursor = 'grabbing'; });
    window.addEventListener('pointermove', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX; startX = e.clientX; moved += Math.abs(dx); target += dx * 0.008; wake();
    });
    window.addEventListener('pointercancel', function () { startX = null; });
    window.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      startX = null; el.style.cursor = 'grab';
      if (moved > 6) return;
      var b = el.getBoundingClientRect(), ray = new THREE.Raycaster();
      ray.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), camera);
      var hit = ray.intersectObjects(padList)[0];
      if (hit) { select(hit.object.userData.zone); opt.onSelectZone(hit.object.userData.zone); }
    });
    function select(id) {
      Object.keys(pads).forEach(function (k) { pads[k].material.color.copy(col(k === id ? '#FFD24A' : '#FFFFFF')); });
      wake();
    }
    var on = document.querySelector('#zoneButtons [aria-pressed="true"]');
    select(on ? on.getAttribute('data-zone') : opt.zones[0].id);
    return { selectZone: select };
  };
})();
