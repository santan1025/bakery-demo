/* 3D cake for the designer. Needs three.min.js (global THREE).
   Use: v = new KesarCake3D(box, {reducedMotion}); v.update(design, animate); v.dispose(); */
(function () {
  var CREAM = { white: '#FFFAF2', rose: '#F4B6C2', saffron: '#F7CC66', pistachio: '#CDE2B0', chocolate: '#6B3E2E', sky: '#B7DCF2' };
  var SPONGE = { chocolate_truffle: '#4A281B', pineapple: '#F7E08A', butterscotch: '#D99B4E', red_velvet: '#9C1C26', black_forest: '#40221A', mango: '#F7B733', kesar_pista: '#F2CA6B', vanilla: '#F5E8C8' };
  var RADIUS = { '0.5': 0.82, '1': 1, '1.5': 1.14, '2': 1.27, '3': 1.3 };
  var BEVEL = 0.07;

  function mat(hex, rough) {
    var c = new THREE.Color(hex).convertSRGBToLinear();
    return new THREE.MeshStandardMaterial({ color: c, roughness: rough === undefined ? 0.62 : rough });
  }

  // Outline of the cake seen from above
  function outline(kind, r) {
    var s = new THREE.Shape(), i, t;
    if (kind === 'square') {
      var a = r * 0.9, q = 0.14;
      s.moveTo(-a + q, -a); s.lineTo(a - q, -a); s.quadraticCurveTo(a, -a, a, -a + q);
      s.lineTo(a, a - q); s.quadraticCurveTo(a, a, a - q, a);
      s.lineTo(-a + q, a); s.quadraticCurveTo(-a, a, -a, a - q);
      s.lineTo(-a, -a + q); s.quadraticCurveTo(-a, -a, -a + q, -a);
    } else if (kind === 'heart') {
      for (i = 0; i <= 90; i++) {
        t = -Math.PI + i / 90 * Math.PI * 2;
        var x = 16 * Math.pow(Math.sin(t), 3);
        var y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        x *= r / 15; y = (y + 2.5) * r / 15;
        if (i) s.lineTo(x, y); else s.moveTo(x, y);
      }
    } else {
      s.absarc(0, 0, r, 0, Math.PI * 2, false);
    }
    return s;
  }

  // Solid block standing on y = 0
  function block(kind, r, h, material, bevel) {
    var b = bevel === undefined ? BEVEL : bevel;
    var g = new THREE.ExtrudeGeometry(outline(kind, r - b), { depth: h - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 5, curveSegments: 72 });
    g.rotateX(-Math.PI / 2);
    g.translate(0, b, 0);
    var m = new THREE.Mesh(g, material);
    m.castShadow = m.receiveShadow = true;
    return m;
  }

  // Evenly spaced points along the edge, x/z on the cake top
  function edge(kind, r, n) {
    return outline(kind, r).getSpacedPoints(n).slice(0, n).map(function (p) { return { x: p.x, z: -p.y }; });
  }

  function add(group, geo, material, x, y, z) {
    var m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    m.castShadow = true;
    group.add(m);
    return m;
  }

  function KesarCake3D(box, opts) {
    this.box = box;
    this.still = !!(opts && opts.reducedMotion);
    var r = this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    r.outputEncoding = THREE.sRGBEncoding;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40);
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0xf3d9cf, 0.62));
    var sun = new THREE.DirectionalLight(0xfff4e4, 0.72);
    sun.position.set(-3, 6, 4);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = sun.shadow.camera.bottom = -3;
    sun.shadow.camera.right = sun.shadow.camera.top = 3;
    sun.shadow.radius = 5;
    sun.shadow.bias = -0.0015;
    sun.shadow.normalBias = 0.02;
    this.scene.add(sun);
    this.cake = new THREE.Group();
    this.scene.add(this.cake);
    this.angle = this.target = -0.35;
    this.grow = 1;
    this.visible = true;

    var el = r.domElement;
    el.style.cssText = 'width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab';
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', '3D picture of your cake. Drag sideways to turn it.');
    box.innerHTML = '';
    box.appendChild(el);

    var self = this, startX = null;
    this.onDown = function (e) { startX = e.clientX; self.touched = true; el.style.cursor = 'grabbing'; };
    this.onMove = function (e) {
      if (startX === null) return;
      self.target += (e.clientX - startX) * 0.011;
      startX = e.clientX;
      self.wake();
    };
    this.onUp = function () { startX = null; el.style.cursor = 'grab'; };
    this.onSize = function () { self.size(); };
    el.addEventListener('pointerdown', this.onDown);
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);
    window.addEventListener('pointercancel', this.onUp);
    window.addEventListener('resize', this.onSize);
    if ('IntersectionObserver' in window) {
      this.seen = new IntersectionObserver(function (en) { self.visible = en[0].isIntersecting; self.wake(); });
      this.seen.observe(box);
    }
    this.size();
  }

  KesarCake3D.prototype.size = function () {
    var w = this.box.clientWidth, h = this.box.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.wake();
  };

  KesarCake3D.prototype.clear = function () {
    this.cake.traverse(function (o) {
      if (o.geometry) o.geometry.dispose();
      [].concat(o.material || []).forEach(function (m) { if (m.map) m.map.dispose(); m.dispose(); });
    });
    this.cake.clear();
  };

  KesarCake3D.prototype.update = function (d, animate) {
    this.clear();
    var g = this.cake, two = d.size === '3', r = RADIUS[d.size] || 1;
    var cream = mat(CREAM[d.cream] || CREAM.white), choc = mat('#3B1F1A', 0.28);
    var h = two ? 0.72 : 0.86, plate = mat('#E3D5CB', 0.45);
    var wide = d.shape === 'square' ? r * 1.32 : r * 1.22;

    // Cake stand
    add(g, new THREE.CylinderGeometry(wide + 0.06, wide, 0.07, 80), plate, 0, -0.035, 0).receiveShadow = true;
    add(g, new THREE.CylinderGeometry(0.16, 0.34, 0.36, 40), plate, 0, -0.25, 0);
    add(g, new THREE.CylinderGeometry(0.55, 0.6, 0.06, 60), plate, 0, -0.45, 0);

    var base = block(d.shape, r, h, cream);
    g.add(base);
    var topR = r, topY = h;
    if (two) {
      topR = r * 0.62;
      var up = block(d.shape, topR, 0.66, cream);
      up.position.y = h;
      g.add(up);
      topY = h + 0.66;
    }

    // Finish
    var i, pts;
    if (d.finish === 'drip') {
      var cap = block(d.shape, topR + 0.018, 0.1, choc, 0.045);
      cap.position.y = topY - 0.06;
      g.add(cap);
      pts = edge(d.shape, topR + 0.004, Math.round(topR * 26));
      pts.forEach(function (p, k) {
        var len = 0.12 + 0.2 * Math.abs(Math.sin(k * 2.4) * Math.cos(k * 1.1 + 0.6));
        add(g, new THREE.CapsuleGeometry(0.05, len, 6, 14), choc, p.x, topY - len / 2 - 0.02, p.z);
      });
    } else if (d.finish === 'rosettes') {
      var tiers = two ? [[topR, topY], [r, h]] : [[topR, topY]];
      tiers.forEach(function (tr) {
        edge(d.shape, tr[0] - 0.13, Math.round(tr[0] * 20)).forEach(function (p) {
          [[0.095, 0.045, 0.02], [0.062, 0.04, 0.075], [0.03, 0.033, 0.12]].forEach(function (c) {
            var ring = add(g, new THREE.TorusGeometry(c[0], c[1], 10, 20), cream, p.x, tr[1] + c[2], p.z);
            ring.rotation.x = Math.PI / 2 + 0.12;
          });
          add(g, new THREE.ConeGeometry(0.03, 0.07, 12), cream, p.x, tr[1] + 0.175, p.z);
        });
      });
    }

    // Topping
    var y = topY + (d.finish === 'drip' ? 0.04 : 0), k = topR * 0.8;
    if (d.top === 'fruit') {
      var red = mat('#CF2436', 0.32), leaf = mat('#4F8A3A'), blue = mat('#36406F', 0.5), gold = mat('#F5A300', 0.4);
      [[0, 0], [0.34, 0.1], [-0.32, 0.14], [0.06, -0.34], [0.05, 0.36]].forEach(function (p, n) {
        var f = new THREE.SphereGeometry(0.15, 24, 18), a = f.attributes.position;
        for (var j = 0; j < a.count; j++) { var yy = a.getY(j), s = yy < 0 ? 1 : 1 - yy * 2.6; a.setX(j, a.getX(j) * s); a.setZ(j, a.getZ(j) * s); if (yy > 0) a.setY(j, yy * 1.35); }
        f.computeVertexNormals();
        var m = add(g, f, red, p[0] * k, y + 0.12, p[1] * k);
        m.rotation.set(0.25 * (n % 2 ? 1 : -1), n, 0.2);
      });
      [[0.2, -0.16], [-0.2, -0.14], [0.24, 0.32], [-0.13, 0.3], [-0.36, -0.12], [0.42, -0.14]].forEach(function (p) {
        add(g, new THREE.SphereGeometry(0.07, 18, 14), blue, p[0] * k, y + 0.06, p[1] * k);
      });
      [[-0.17, -0.38], [0.32, -0.36], [-0.44, 0.32]].forEach(function (p) {
        add(g, new THREE.SphereGeometry(0.095, 20, 16), gold, p[0] * k, y + 0.08, p[1] * k);
      });
      [[0.14, 0.18, 0.5], [-0.16, 0.05, 2.4], [0.2, -0.3, 4]].forEach(function (p) {
        var m = add(g, new THREE.SphereGeometry(0.1, 14, 10), leaf, p[0] * k, y + 0.16, p[1] * k);
        m.scale.set(1, 0.14, 0.5); m.rotation.set(0.3, p[2], 0.4);
      });
    } else if (d.top === 'shards') {
      for (i = 0; i < 11; i++) {
        var an = i * 2.4, rad = Math.sqrt(i / 11) * 0.55 * k, sh = 0.34 + 0.2 * Math.abs(Math.sin(i * 1.7));
        var tri = new THREE.Shape();
        tri.moveTo(-0.12, 0); tri.lineTo(0.13, 0); tri.lineTo(0.05, sh); tri.lineTo(-0.05, sh * 0.8);
        var m2 = add(g, new THREE.ExtrudeGeometry(tri, { depth: 0.025, bevelEnabled: false }), choc, Math.cos(an) * rad, y - 0.03, Math.sin(an) * rad);
        m2.rotation.set(0.16 * Math.sin(an), an, 0.18 * Math.cos(i));
      }
    } else if (d.top === 'candles') {
      var cc = ['#F5A300', '#F4B6C2', '#8FBF6A', '#7FBCE0', '#F5A300'];
      var flame = new THREE.MeshBasicMaterial({ color: '#FFB92E' });
      for (i = 0; i < 5; i++) {
        var cx = (i - 2) * 0.24 * k, cz = (i % 2 ? 0.12 : -0.06) * k;
        add(g, new THREE.CylinderGeometry(0.028, 0.028, 0.42, 16), mat(cc[i], 0.5), cx, y + 0.21, cz);
        var fl = add(g, new THREE.SphereGeometry(0.038, 14, 12), flame, cx, y + 0.5, cz);
        fl.scale.y = 1.8; fl.castShadow = false;
      }
    }

    // Name plaque standing in front of the cake
    var msg = (d.message || '').trim();
    if (msg) {
      var c = document.createElement('canvas'); c.width = 1024; c.height = 224;
      var x = c.getContext('2d'), px = 120;
      x.fillStyle = '#FFFDF8'; x.fillRect(0, 0, 1024, 224);
      x.strokeStyle = '#F5A300'; x.lineWidth = 10; x.strokeRect(16, 16, 992, 192);
      do { x.font = '700 ' + px + 'px "Baloo 2", Hind, sans-serif'; px -= 4; } while (x.measureText(msg).width > 930 && px > 28);
      x.fillStyle = '#3B1F1A'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(msg, 512, 120);
      var tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding; tex.anisotropy = 8;
      var front = d.shape === 'square' ? r * 0.9 : d.shape === 'heart' ? r * 0.98 : r;
      var side = mat('#FFFDF8', 0.5);
      var face = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 });
      var pl = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.317, 0.035), [side, side, side, side, face, side]);
      pl.position.set(0, 0.17, front + 0.09); pl.rotation.x = -0.16; pl.castShadow = true;
      g.add(pl);
    }

    // Cut slice beside the cake shows the sponge colour
    if (d.showSlice) {
      var sl = new THREE.Group(), sponge = mat(SPONGE[d.flavour] || '#4A281B', 0.95), fill = mat(d.cream === 'chocolate' ? '#FFFAF2' : (CREAM[d.cream] || '#FFFAF2'));
      var layer = function (from, th, material, grow) {
        var w = new THREE.Shape(); w.moveTo(0, 0); w.absarc(0, 0, 0.78 + grow, -0.3, 0.3, false); w.lineTo(0, 0);
        var lg = new THREE.ExtrudeGeometry(w, { depth: th, bevelEnabled: false, curveSegments: 24 });
        lg.rotateX(-Math.PI / 2); lg.translate(0, from, 0);
        var lm = new THREE.Mesh(lg, material); lm.castShadow = lm.receiveShadow = true; sl.add(lm);
      };
      layer(0, 0.17, sponge, 0); layer(0.17, 0.05, fill, 0); layer(0.22, 0.17, sponge, 0);
      layer(0.39, 0.05, fill, 0); layer(0.44, 0.17, sponge, 0); layer(0.61, 0.06, fill, 0.02);
      add(sl, new THREE.CylinderGeometry(0.62, 0.55, 0.05, 48), plate, 0.42, -0.028, 0).receiveShadow = true;
      sl.position.set(wide + 0.02, -0.42, 0.75); sl.rotation.y = 0.55; sl.scale.setScalar(0.95);
      g.add(sl);
    }

    // Fit the camera to this cake
    var tall = topY + (d.top === 'plain' ? 0 : 0.4), mid = (tall - 0.48) / 2;
    var need = Math.max((tall + 1.15) / 2, (d.showSlice ? wide + 0.95 : wide + 0.1) / Math.max(this.camera.aspect, 0.6));
    var dist = need / Math.tan(15 * Math.PI / 180) * 1.12;
    this.camera.position.set(0, mid + dist * 0.38, dist * 0.92);
    this.camera.lookAt(0, mid, 0);
    this.grow = animate && !this.still ? 0.94 : 1;
    this.wake();
  };

  KesarCake3D.prototype.wake = function () {
    if (this.raf || this.dead || !this.visible) return;
    var self = this;
    this.raf = requestAnimationFrame(function tick() {
      self.raf = 0;
      if (self.dead || !self.visible) return;
      var busy = false;
      if (!self.still && !self.touched) { self.t = (self.t || 0) + 0.012; self.target = -0.35 + Math.sin(self.t) * 0.3; busy = true; }
      if (Math.abs(self.target - self.angle) > 0.001) { self.angle += (self.target - self.angle) * 0.16; busy = true; }
      if (self.grow < 0.999) { self.grow += (1 - self.grow) * 0.18; busy = true; } else self.grow = 1;
      self.cake.rotation.y = self.angle;
      self.cake.scale.setScalar(self.grow);
      self.renderer.render(self.scene, self.camera);
      if (busy) self.raf = requestAnimationFrame(tick);
    });
  };

  KesarCake3D.prototype.dispose = function () {
    this.dead = true;
    cancelAnimationFrame(this.raf);
    if (this.seen) this.seen.disconnect();
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerup', this.onUp);
    window.removeEventListener('pointercancel', this.onUp);
    window.removeEventListener('resize', this.onSize);
    this.clear();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  };

  window.KesarCake3D = KesarCake3D;
})();
