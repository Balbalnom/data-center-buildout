// Section 1: 3D map of US data center markets (towers) and campuses (markers).
// Plain JS on purpose: a direct port of the original three.js scene. It is loaded
// only in the browser, via dynamic import from components/viz/map3d.tsx.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import * as d3 from 'd3';
import { HUBS, EVENTS, CO } from '@/lib/data';
import { states } from './states';

/**
 * @param {HTMLElement} box   sized container (the ResizeObserver watches it)
 * @param {HTMLElement} host  element the canvases are added to
 * @param {(pick: any) => void} onPick  receives {ev} for a campus or {hub} for a market
 * @returns {{ok: true, setYear: (y: number) => void, dispose: () => void} | {ok: false}}
 */
export function createMap3D(box, host, onPick) {
  const proj = d3.geoAlbersUsa().scale(1000).translate([0, 0]);
  const S = 10; // projection px per world unit
  const toXZ = (lon, lat) => { const p = proj([lon, lat]); return p ? { x: p[0] / S, z: p[1] / S } : null; };

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return { ok: false };
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  host.appendChild(renderer.domElement);

  const labelRenderer = new CSS2DRenderer();
  Object.assign(labelRenderer.domElement.style, { position: 'absolute', inset: '0', pointerEvents: 'none' });
  host.appendChild(labelRenderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 1000);
  camera.position.set(0, 62, 58);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 0, 2); controls.enableDamping = true; controls.maxPolarAngle = Math.PI * 0.46;
  controls.minDistance = 25; controls.maxDistance = 140;
  scene.add(new THREE.AmbientLight(0xbfd3ff, 0.55));
  const dl = new THREE.DirectionalLight(0xffffff, 1.1); dl.position.set(-30, 60, 40); scene.add(dl);

  // base plate
  const plate = new THREE.Mesh(new THREE.CircleGeometry(80, 64), new THREE.MeshBasicMaterial({ color: 0x0f141a }));
  plate.rotation.x = -Math.PI / 2; plate.position.y = -0.05; scene.add(plate);
  const grid = new THREE.GridHelper(160, 64, 0x1a222c, 0x161d26); grid.position.y = -0.04; scene.add(grid);

  // states, extruded
  const stateMat = new THREE.MeshStandardMaterial({ color: 0x1d2632, roughness: 0.9, metalness: 0.05 });
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x3b4b5e });
  states().features.forEach((f) => {
    const g = f.geometry;
    const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
    polys.forEach((rings) => {
      const pr = rings.map((r) => r.map(([lo, la]) => toXZ(lo, la)).filter(Boolean)).filter((r) => r.length > 2);
      if (!pr.length) return;
      const shape = new THREE.Shape(pr[0].map((p) => new THREE.Vector2(p.x, -p.z)));
      pr.slice(1).forEach((h) => shape.holes.push(new THREE.Path(h.map((p) => new THREE.Vector2(p.x, -p.z)))));
      const mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.5, bevelEnabled: false }), stateMat);
      mesh.rotation.x = -Math.PI / 2; scene.add(mesh);
      pr.forEach((r) => {
        const pts = r.map((p) => new THREE.Vector3(p.x, 0.52, p.z)); pts.push(pts[0].clone());
        scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), edgeMat));
      });
    });
  });

  // market towers (CBRE end-2025 inventory) with wireframe for under construction
  const hubObjs = [];
  const maxMW = Math.max(...HUBS.map((h) => h.mw)), maxH = 16;
  HUBS.forEach((h) => {
    const p = toXZ(h.lon, h.lat); if (!p) return;
    const ht = (h.mw / maxMW) * maxH;
    const grp = new THREE.Group(); grp.position.set(p.x, 0.5, p.z);
    const col = new THREE.Color('#3987e5');
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, ht, 28),
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35, roughness: 0.4 }));
    tower.position.y = ht / 2; grp.add(tower);
    let ghost = null;
    if (h.uc) {
      const gh = (h.uc / maxMW) * maxH;
      ghost = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, gh, 28, 1, true),
        new THREE.MeshBasicMaterial({ color: 0x9ec5f4, wireframe: true, transparent: true, opacity: 0.35 }));
      ghost.position.y = ht + gh / 2; grp.add(ghost);
    }
    const div = document.createElement('div'); div.className = 'maplabel';
    const mw = document.createElement('b'); mw.textContent = `${d3.format(',.0f')(h.mw)} MW`;
    div.append(`${h.name} `, mw); // text nodes only, never parsed as HTML
    const lab = new CSS2DObject(div); lab.position.set(0, ht + (h.uc ? (h.uc / maxMW) * maxH : 0) + 1.2, 0); grp.add(lab);
    tower.userData = { hub: h }; scene.add(grp);
    hubObjs.push({ h, grp, tower, ghost, lab });
  });

  // campus markers: pin = online, ring = approved/under construction, ✕ = stopped
  const markerObjs = [];
  EVENTS.forEach((e) => {
    const p = toXZ(e.lon, e.lat); if (!p) return;
    const grp = new THREE.Group(); grp.position.set(p.x, 0.5, p.z);
    const col = new THREE.Color(CO[e.co] || CO.Other);
    let hit;
    if (e.kind === 'blocked') {
      const m = new THREE.MeshBasicMaterial({ color: 0xe9ecef });
      const a = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.25, 0.3), m); a.rotation.y = Math.PI / 4; a.position.y = 0.3;
      const b = a.clone(); b.rotation.y = -Math.PI / 4; grp.add(a, b);
      hit = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 1, 12), new THREE.MeshBasicMaterial({ visible: false })); grp.add(hit);
    } else if (e.kind === 'planned' || e.kind === 'approved') {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.14, 10, 36), new THREE.MeshBasicMaterial({ color: e.kind === 'approved' ? 0xb4bcc6 : col }));
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.25; grp.add(ring);
      hit = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 1, 12), new THREE.MeshBasicMaterial({ visible: false })); grp.add(hit);
    } else {
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 2.2, 20), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.6 }));
      pin.position.y = 1.1; grp.add(pin); hit = pin;
    }
    const pr = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.1, 40),
      new THREE.MeshBasicMaterial({ color: e.kind === 'blocked' ? 0xe9ecef : col, transparent: true, opacity: 0, side: THREE.DoubleSide }));
    pr.rotation.x = -Math.PI / 2; pr.position.y = 0.05; grp.add(pr);
    const div = document.createElement('div'); div.className = 'maplabel ev' + (e.kind === 'blocked' ? ' blk' : ''); div.textContent = e.name;
    const lab = new CSS2DObject(div); lab.position.set(0, e.kind === 'built' ? 3 : 1.6, 0); grp.add(lab);
    hit.userData = { ev: e };
    scene.add(grp);
    markerObjs.push({ e, grp, hit, pr, lab });
  });

  // picking: click (not drag) opens details; hover shows a marker's name
  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
  const pick = (ev) => {
    const r = renderer.domElement.getBoundingClientRect();
    mouse.x = ((ev.clientX - r.left) / r.width) * 2 - 1; mouse.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(mouse, camera);
    const objs = markerObjs.filter((m) => m.grp.visible).map((m) => m.hit).concat(hubObjs.filter((h) => h.grp.visible).map((h) => h.tower));
    const hits = ray.intersectObjects(objs, false);
    return hits.length ? hits[0].object.userData : null;
  };
  let downAt = null;
  const onDown = (e) => { downAt = [e.clientX, e.clientY]; };
  const onUp = (e) => {
    if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 5) return;
    const u = pick(e); if (u) onPick(u);
  };
  const onMove = (e) => {
    const u = pick(e);
    renderer.domElement.style.cursor = u ? 'pointer' : 'grab';
    markerObjs.forEach((m) => { m.lab.visible = !!(u && u.ev === m.e); });
  };
  renderer.domElement.addEventListener('pointerdown', onDown);
  renderer.domElement.addEventListener('pointerup', onUp);
  renderer.domElement.addEventListener('pointermove', onMove);

  const resize = () => {
    const w = box.clientWidth, h = box.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h); labelRenderer.setSize(w, h); camera.aspect = w / h;
    // fit ~104 world units (map width incl. AK/HI) horizontally
    const vfov = THREE.MathUtils.degToRad(camera.fov), hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    const dist = Math.max(44 / Math.tan(hfov / 2), 27 / Math.tan(vfov / 2));
    const dir = new THREE.Vector3(0, 0.84, 0.54).normalize();
    camera.position.copy(dir.multiplyScalar(dist)).add(new THREE.Vector3(0, 0, 7));
    controls.target.set(0, 0, 7); controls.maxDistance = dist * 1.8;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize); ro.observe(box); resize();

  const pulses = [];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = new THREE.Clock();
  let raf = 0;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    const t = clock.getElapsedTime();
    pulses.forEach((pr) => { const k = reduce ? 0.5 : (t * 0.8) % 1; pr.scale.setScalar(1 + k * 2.2); pr.material.opacity = 0.7 * (1 - k); });
    controls.update(); renderer.render(scene, camera); labelRenderer.render(scene, camera);
  };
  loop();

  function setYear(y) {
    pulses.length = 0;
    markerObjs.forEach((m) => {
      m.grp.visible = y >= m.e.year; m.lab.visible = false; m.pr.material.opacity = 0;
      if (m.e.year === y) pulses.push(m.pr); else m.pr.scale.setScalar(1);
    });
    hubObjs.forEach((h) => { h.grp.visible = y >= 2025; h.lab.visible = y >= 2025; if (h.ghost) h.ghost.visible = y >= 2026; });
  }

  function dispose() {
    cancelAnimationFrame(raf);
    ro.disconnect();
    renderer.domElement.removeEventListener('pointerdown', onDown);
    renderer.domElement.removeEventListener('pointerup', onUp);
    renderer.domElement.removeEventListener('pointermove', onMove);
    controls.dispose();
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
    });
    renderer.dispose();
    host.replaceChildren();
  }

  return { ok: true, setYear, dispose };
}
