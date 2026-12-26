// Turns a course description (solids) into Three.js meshes and keeps kinematic parts in sync.
// v2: renders gravity fields (pulsing concentric rings), wormhole portals (3D swirling rings),
// tri/quad-blade windmills, oscillating sweeper blocks, glowing bumper discs with hit flashes,
// and wormhole warp ring bursts. Rebuilt cleanly per match (dispose frees geometries/materials/textures).
import * as THREE from 'three';
import * as T from './textures.js';

const V3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);
const Q4 = (q) => new THREE.Quaternion(q[0], q[1], q[2], q[3]);

export function buildCourseView(scene, course, world) {
  const root = new THREE.Group();
  scene.add(root);
  const kin = [];      // kinematic holders driven by physics bodies
  const anim = [];     // animated textures / pulses
  const glowMats = {};
  const flashMap = new Map();
  const warpBursts = [];
  const glowBase = T.makeGlowTexture('rgba(255,255,255,0.95)', 'rgba(255,255,255,0.4)');

  const glowSprite = (color, scale, opacity = 0.55) => {
    const key = color + opacity;
    if (!glowMats[key]) glowMats[key] = new THREE.SpriteMaterial({ map: glowBase, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
    const sp = new THREE.Sprite(glowMats[key]);
    sp.scale.setScalar(scale);
    return sp;
  };

  const edgeMat = (color, opacity = 0.75) => new THREE.LineBasicMaterial({ color, transparent: true, opacity, toneMapped: false });
  const panelMat = (color, opacity = 0.7, emissive = 0.25) => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#060d24').lerp(new THREE.Color(color), 0.1),
    emissive: new THREE.Color(color), emissiveIntensity: emissive,
    roughness: 0.42, metalness: 0.35, transparent: opacity < 1, opacity,
  });

  const bodyOf = (s) => {
    if (!world) return null;
    return world.bodies.find((b) => b.userData && b.userData.solid === s) || null;
  };

  const addEdges = (holder, geo, color, opacity) => {
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat(color, opacity));
    holder.add(e);
  };

  const fix = { rimWalls: null };
  const funnelTex = T.makeFunnelTexture();
  const boardTex = T.makeBoardTexture();
  const throatTex = T.makeThroatGlowTexture();
  const chevTexCache = {};
  const portalTexCache = {};
  const rockTexCache = {};
  const fieldTexCache = {};
  const labelTextures = [];
  const padPulses = [];

  // v4 procedural stage-name sprite (text drawn on a canvas — no external assets)
  const makeLabelTexture = (text, sub, color) => {
    const cv = document.createElement('canvas');
    cv.width = 512; cv.height = 176;
    const g = cv.getContext('2d');
    const rr = (x, y, w, h, r) => {
      g.beginPath();
      g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
      g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r);
      g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath();
    };
    g.clearRect(0, 0, 512, 176);
    rr(6, 8, 500, 160, 26);
    g.fillStyle = 'rgba(5,11,32,0.62)'; g.fill();
    g.lineWidth = 5; g.strokeStyle = color; g.shadowColor = color; g.shadowBlur = 16; g.stroke();
    g.shadowBlur = 0;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#ffffff';
    g.font = '800 62px "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", system-ui, sans-serif';
    g.fillText(text, 256, sub ? 68 : 88);
    if (sub) {
      g.fillStyle = color;
      g.font = '700 25px system-ui, "Segoe UI", sans-serif';
      g.fillText(sub, 256, 128);
    }
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    labelTextures.push(tex);
    return tex;
  };

  for (const s of course.solids) {
    const st = s.style || {};
    const k = st.kind || 'panel';
    if (k === 'hidden') continue;
    const holder = new THREE.Group();
    const sp = s.pos || [0, 0, 0];
    holder.position.set(sp[0], sp[1], sp[2]);
    if (s.quat) holder.quaternion.copy(Q4(s.quat));
    holder.userData.gimmick = k;
    root.add(holder);

    const inner = (st.kind === 'spinner' || st.kind === 'bumper' || st.kind === 'peg') ? holder : holder;
    // kinematic shapes with offsets: children sit in shape-local space
    let child = inner;
    if (s.shapePos || s.shapeQuat) {
      child = new THREE.Group();
      if (s.shapePos) child.position.set(s.shapePos[0], s.shapePos[1], s.shapePos[2]);
      if (s.shapeQuat) child.quaternion.copy(Q4(s.shapeQuat));
      holder.add(child);
    }
    const motionBody = s.motion ? bodyOf(s) : null;
    if (s.motion && motionBody) kin.push({ holder, body: motionBody });

    switch (k) {
      case 'funnelShell': {
        const pts = [];
        const SEG = 44;
        for (let i = 0; i <= SEG; i++) {
          const u = i / SEG;
          const r = st.throatR + (st.rimR - st.throatR) * u;
          const y = st.throatY + (st.rimY - st.throatY) * Math.pow(u, st.exp);
          pts.push(new THREE.Vector2(r, y));
        }
        const geo = new THREE.LatheGeometry(pts, 96);
        const mat = new THREE.MeshStandardMaterial({
          map: funnelTex, emissiveMap: funnelTex, emissive: 0xffffff, emissiveIntensity: 0.6,
          roughness: 0.5, metalness: 0.25, side: THREE.DoubleSide,
        });
        const mesh = new THREE.Mesh(geo, mat);
        child.add(mesh);
        // inner glowing rings on the well wall
        for (const u of [0.34, 0.58, 0.82]) {
          const r = st.throatR + (st.rimR - st.throatR) * u;
          const y = st.throatY + (st.rimY - st.throatY) * Math.pow(u, st.exp) + 0.05;
          const tg = new THREE.TorusGeometry(r, 0.035, 8, 96);
          const tm = new THREE.Mesh(tg, new THREE.MeshBasicMaterial({ color: u > 0.7 ? '#5ee7ff' : '#ff7ad9', transparent: true, opacity: 0.55, toneMapped: false }));
          tm.rotation.x = Math.PI / 2; tm.position.y = y;
          child.add(tm);
        }
        anim.push({ tex: funnelTex, ax: 0.03, ay: 0 });
        break;
      }
      case 'rimWall': {
        const wcx = st.cx ?? 0, wcz = st.cz ?? 0;
        const key = `${wcx},${wcz}`;
        if (!fix.rimWalls) fix.rimWalls = {};
        if (!fix.rimWalls[key]) {
          // one clean glass cylinder per well instead of 28 overlapping facets
          const r = st.radius ?? (Math.hypot(s.pos[0], s.pos[2]) + s.half[2]);
          const geo = new THREE.CylinderGeometry(r, r, s.half[1] * 2, 72, 1, true);
          const mat = new THREE.MeshStandardMaterial({ color: '#3fc9ff', emissive: '#1a7fa8', emissiveIntensity: 0.55, transparent: true, opacity: 0.075, roughness: 0.15, metalness: 0.1, side: THREE.DoubleSide, depthWrite: false });
          const mesh = new THREE.Mesh(geo, mat);
          mesh.position.set(wcx, s.pos[1], wcz);
          root.add(mesh);
          fix.rimWalls[key] = mesh;
        }
        break;
      }
      case 'rimRing':
      case 'throatRing': {
        const geo = new THREE.TorusGeometry(st.radius, st.tube, 10, 120);
        const mat = new THREE.MeshBasicMaterial({ color: st.color, toneMapped: false });
        const mesh = new THREE.Mesh(geo, mat); mesh.rotation.x = Math.PI / 2;
        child.add(mesh);
        const gl = glowSprite(st.color, st.radius * 2.6, 0.18);
        child.add(gl);
        break;
      }
      case 'throatGlow':
      case 'disc': {
        const geo = new THREE.CircleGeometry(st.radius || 1, 48);
        const mat = new THREE.MeshBasicMaterial({ map: throatTex, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
        const mesh = new THREE.Mesh(geo, mat); mesh.rotation.x = -Math.PI / 2;
        child.add(mesh);
        anim.push({ tex: throatTex, rotate: 0.8, mesh });
        break;
      }
      case 'portal': {
        const R = st.radius || 0.8;
        const col = st.color || '#5ee7ff';
        const ring = new THREE.Mesh(new THREE.TorusGeometry(R, R * 0.12, 12, 64), new THREE.MeshBasicMaterial({ color: col, toneMapped: false }));
        child.add(ring);
        if (!s.quat) { holder.rotation.x = -Math.PI / 2; }
        if (!portalTexCache[col]) portalTexCache[col] = T.makePortalTexture(col);
        const swirl = new THREE.Mesh(new THREE.PlaneGeometry(R * 2.7, R * 2.7), new THREE.MeshBasicMaterial({ map: portalTexCache[col], transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
        swirl.position.z -= 0.02;
        child.add(swirl);
        anim.push({ rotate: 1.6, mesh: swirl });
        const gl = glowSprite(col, R * 7, 0.5);
        gl.position.z += 0.1;
        child.add(gl);
        // light pillar sprite
        const beam = glowSprite(col, R * 9, 0.22);
        beam.scale.set(R * 3.2, R * 12, 1);
        beam.position.z += 0.05;
        child.add(beam);
        break;
      }
      case 'gravityField': {
        // pulsing concentric rings + glowing translucent disc in the local XY plane (normal = local +Z)
        const R = st.radius || 1.6;
        const col = st.color || (st.polarity === 'attract' ? '#a78bfa' : '#4dffd2');
        if (!fieldTexCache[col]) fieldTexCache[col] = T.makeFieldTexture(col);
        const discMat = new THREE.MeshBasicMaterial({ map: fieldTexCache[col], transparent: true, opacity: 0.62, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
        const disc = new THREE.Mesh(new THREE.CircleGeometry(R, 48), discMat);
        child.add(disc);
        // faint sphere-ish halo so the field reads in 3D from oblique angles
        const haloMat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
        const halo = new THREE.Mesh(new THREE.SphereGeometry(R * 0.9, 20, 14), haloMat);
        halo.scale.set(1, 1, 0.45);
        child.add(halo);
        const rings = [];
        for (let i = 0; i < 3; i++) {
          const rm = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
          const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.022, 8, 64), rm);
          child.add(ring);
          rings.push(ring);
        }
        const gl = glowSprite(col, R * 2.2, 0.32);
        gl.position.z += 0.05;
        child.add(gl);
        anim.push({ kind: 'field', rings, disc, halo, sprite: gl, R, polarity: st.polarity, phase: st.phase || 0 });
        break;
      }
      case 'wormhole': {
        // 3D swirling wormhole portal ring (entry / exit), paired by colour
        const R = st.radius || 0.5;
        const col = st.color || '#ff5fd2';
        const ringMat = new THREE.MeshBasicMaterial({ color: col, toneMapped: false });
        const ring = new THREE.Mesh(new THREE.TorusGeometry(R, R * 0.17, 12, 48), ringMat);
        child.add(ring);
        const ring2Mat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
        const ring2 = new THREE.Mesh(new THREE.TorusGeometry(R * 0.62, R * 0.06, 8, 40), ring2Mat);
        ring2.position.z += 0.02;
        child.add(ring2);
        if (!portalTexCache[col]) portalTexCache[col] = T.makePortalTexture(col);
        const swirlMat = new THREE.MeshBasicMaterial({ map: portalTexCache[col], transparent: true, opacity: 0.98, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
        const swirl = new THREE.Mesh(new THREE.PlaneGeometry(R * 3.0, R * 3.0), swirlMat);
        swirl.position.z -= 0.02;
        child.add(swirl);
        anim.push({ rotate: st.role === 'entry' ? 2.4 : -2.4, mesh: swirl });
        anim.push({ kind: 'wormPulse', ring, ring2, phase: st.phase || 0, R });
        const gl = glowSprite(col, R * 7.5, 0.5);
        gl.position.z += 0.06;
        child.add(gl);
        const beam = glowSprite(col, R * 9, 0.2);
        beam.scale.set(R * 3.4, R * 11, 1);
        beam.position.z += 0.04;
        child.add(beam);
        break;
      }
      case 'bladeSpinner': {
        // windmill: one box per arm from s.shapes (local XY plane, spin about local +Z)
        const col = st.color || '#ffd166';
        const mat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.1, roughness: 0.3, metalness: 0.25, toneMapped: false });
        for (const sh of (s.shapes || [])) {
          const arm = new THREE.Group();
          if (sh.shapePos) arm.position.set(sh.shapePos[0], sh.shapePos[1], sh.shapePos[2]);
          if (sh.shapeQuat) arm.quaternion.copy(Q4(sh.shapeQuat));
          const geo = new THREE.BoxGeometry(sh.half[0] * 2, sh.half[1] * 2, sh.half[2] * 2);
          arm.add(new THREE.Mesh(geo, mat));
          addEdges(arm, geo, '#ffffff', 0.8);
          child.add(arm);
        }
        // hub
        const hub = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: col, emissiveIntensity: 1.2, toneMapped: false }));
        child.add(hub);
        const gl = glowSprite(col, Math.max(0.9, (st.half || 0.7) * 3.2), 0.34);
        child.add(gl);
        break;
      }
      case 'sweeper': {
        const col = st.color || '#ff9de2';
        const geo = new THREE.BoxGeometry(s.half[0] * 2, s.half[1] * 2, s.half[2] * 2);
        const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#0a1230').lerp(new THREE.Color(col), 0.4), emissive: new THREE.Color(col), emissiveIntensity: 0.7, roughness: 0.35, metalness: 0.4 });
        child.add(new THREE.Mesh(geo, mat));
        addEdges(child, geo, col, 0.95);
        const gl = glowSprite(col, Math.max(s.half[0], s.half[2]) * 3.4, 0.36);
        child.add(gl);
        break;
      }
      case 'bumperDisc': {
        const col = st.color || '#ffd166';
        const r = st.r || 0.4, h = st.h || 0.44;
        const geo = new THREE.CylinderGeometry(r * 0.9, r, h, 24);
        const mat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.85, roughness: 0.28, metalness: 0.25, toneMapped: false });
        const mesh = new THREE.Mesh(geo, mat);
        child.add(mesh);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 0.94, 0.055, 8, 40), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.85, toneMapped: false }));
        ring.rotation.x = Math.PI / 2; ring.position.y = h / 2 - 0.02;
        child.add(ring);
        const gl = glowSprite(col, r * 4.8, 0.55);
        child.add(gl);
        anim.push({ pulse: true, sprite: gl, base: r * 4.8, phase: sp[0] + sp[2] });
        const bd = bodyOf(s);
        if (bd) flashMap.set(bd.id, { sprite: gl, base: r * 4.8, t: 0 });
        break;
      }
      // ------------------------------------------------------------ v4 stage kinds
      case 'seesaw': {
        const col = st.color || '#ffd166';
        const geo = new THREE.BoxGeometry(st.len ?? 5, st.thick ?? 0.12, st.wid ?? 1.4);
        const mat = new THREE.MeshStandardMaterial({
          color: new THREE.Color('#2a1c05').lerp(new THREE.Color(col), 0.5),
          emissive: new THREE.Color(col), emissiveIntensity: 0.55, roughness: 0.32, metalness: 0.45,
        });
        child.add(new THREE.Mesh(geo, mat));
        addEdges(child, geo, col, 0.95);
        // glowing end caps + centre stripe
        const capMat = new THREE.MeshBasicMaterial({ color: col, toneMapped: false });
        for (const e of [-1, 1]) {
          const cap = new THREE.Mesh(new THREE.BoxGeometry(0.1, (st.thick ?? 0.12) * 1.6, (st.wid ?? 1.4) * 0.98), capMat);
          cap.position.x = e * ((st.len ?? 5) / 2 - 0.06);
          child.add(cap);
        }
        const gl = glowSprite(col, (st.len ?? 5) * 0.6, 0.22);
        child.add(gl);
        anim.push({ kind: 'seesaw', solid: s, sprite: gl, base: (st.len ?? 5) * 0.6, mat });
        break;
      }
      case 'seesawFulcrum': {
        const w = st.wid ?? 1.4;
        const h = 0.58;
        const geo = new THREE.ConeGeometry(w * 0.34, h, 4, 1);
        const mat = new THREE.MeshStandardMaterial({ color: '#2a1c05', emissive: new THREE.Color(st.color || '#ffb347'), emissiveIntensity: 0.75, roughness: 0.4, metalness: 0.5 });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.rotation.y = Math.PI / 4;
        mesh.position.y = -h / 2 - 0.05;
        child.add(mesh);
        const gl = glowSprite(st.color || '#ffb347', w * 1.5, 0.3);
        child.add(gl);
        break;
      }
      case 'shutterGate': {
        const col = st.color || '#ff5a3d';
        const geo = new THREE.BoxGeometry(s.half[0] * 2, s.half[1] * 2, s.half[2] * 2);
        const mat = new THREE.MeshStandardMaterial({
          color: new THREE.Color('#3b0d06'), emissive: new THREE.Color(col), emissiveIntensity: 0.85,
          roughness: 0.3, metalness: 0.5, transparent: true, opacity: 0.94,
        });
        child.add(new THREE.Mesh(geo, mat));
        addEdges(child, geo, '#ffe9d6', 0.95);
        // hazard bars across the door face
        const barMat = new THREE.MeshBasicMaterial({ color: '#ffd166', toneMapped: false });
        for (const zz of [-0.55, 0, 0.55]) {
          const bar = new THREE.Mesh(new THREE.BoxGeometry(s.half[0] * 2 + 0.06, 0.07, 0.05), barMat);
          bar.position.set(0, s.half[1] * 2 * zz, s.half[2] + 0.03);
          bar.visible = zz === 0;
          child.add(bar);
          const bar2 = bar.clone();
          bar2.position.z = -s.half[2] - 0.03;
          child.add(bar2);
        }
        const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowBase, color: col, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false }));
        gl.scale.setScalar(Math.max(s.half[0], s.half[1]) * 4.2);
        child.add(gl);
        anim.push({ kind: 'gate', solid: s, mat, sprite: gl, base: Math.max(s.half[0], s.half[1]) * 4.2, openNow: null });
        break;
      }
      case 'shutterPost': {
        const col = st.color || '#ffd166';
        const hf = s.half || st.half || [0.1, 0.1, 0.1];
        const geo = new THREE.BoxGeometry(hf[0] * 2, hf[1] * 2, hf[2] * 2);
        child.add(new THREE.Mesh(geo, panelMat(col, 0.8, 0.35)));
        addEdges(child, geo, col, 0.8);
        if (st.lamp) {
          const lampMat = new THREE.SpriteMaterial({ map: glowBase, color: '#ff5a3d', transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false });
          const lamp = new THREE.Sprite(lampMat);
          lamp.scale.setScalar(2.6);
          child.add(lamp);
          anim.push({ kind: 'gateLamp', solid: st.gate, sprite: lamp, openNow: null });
        }
        break;
      }
      case 'wheelWall': {
        const col = st.color || '#8affc1';
        const geo = new THREE.BoxGeometry(s.half[0] * 2, s.half[1] * 2, s.half[2] * 2);
        child.add(new THREE.Mesh(geo, panelMat(col, 0.85, 0.32)));
        addEdges(child, geo, col, 0.6);
        break;
      }
      case 'wheelRing': {
        const geo = new THREE.TorusGeometry(st.radius, st.tube ?? 0.06, 10, 96);
        const op = st.opacity ?? 1;
        const mat = new THREE.MeshBasicMaterial({ color: st.color || '#3ee6a8', transparent: op < 1, opacity: op, toneMapped: false });
        child.add(new THREE.Mesh(geo, mat));
        if (op >= 1) child.add(glowSprite(st.color || '#3ee6a8', st.radius * 2.3, 0.2));
        break;
      }
      case 'paddleWheel': {
        const col = st.color || '#8affc1';
        const mat = new THREE.MeshStandardMaterial({
          color: new THREE.Color('#052218').lerp(new THREE.Color(col), 0.42), emissive: new THREE.Color(col),
          emissiveIntensity: 0.8, roughness: 0.3, metalness: 0.4,
        });
        for (const sh of (s.shapes || [])) {
          const arm = new THREE.Group();
          if (sh.shapePos) arm.position.set(sh.shapePos[0], sh.shapePos[1], sh.shapePos[2]);
          if (sh.shapeQuat) arm.quaternion.copy(Q4(sh.shapeQuat));
          let geo = null;
          if (sh.t === 'box') geo = new THREE.BoxGeometry(sh.half[0] * 2, sh.half[1] * 2, sh.half[2] * 2);
          else if (sh.t === 'cyl') geo = new THREE.CylinderGeometry(sh.r, sh.r, sh.h, 28);
          if (!geo) continue;
          arm.add(new THREE.Mesh(geo, mat));
          addEdges(arm, geo, '#ffffff', 0.5);
          child.add(arm);
        }
        const gl = glowSprite(col, (st.tipR || 1.4) * 2.1, 0.24);
        child.add(gl);
        break;
      }
      case 'jumpPad': {
        const col = st.color || '#b388ff';
        const R = st.radius || 0.7;
        const pad = new THREE.Group();
        const disc = new THREE.Mesh(new THREE.CircleGeometry(R * 0.86, 36), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
        disc.position.z = 0.02;
        pad.add(disc);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(R, R * 0.085, 8, 44), new THREE.MeshBasicMaterial({ color: st.glow || '#ffffff', toneMapped: false, transparent: true, opacity: 0.9 }));
        ring.position.z = 0.03;
        pad.add(ring);
        const inner = new THREE.Mesh(new THREE.TorusGeometry(R * 0.5, R * 0.05, 8, 32), new THREE.MeshBasicMaterial({ color: col, toneMapped: false }));
        inner.position.z = 0.03;
        pad.add(inner);
        child.add(pad);
        const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowBase, color: col, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false }));
        gl.scale.setScalar(R * 3.4);
        child.add(gl);
        const rec = { kind: 'pad', disc, ring, inner, sprite: gl, base: R * 3.4, R, phase: st.phase || 0, hit: 0 };
        anim.push(rec);
        padPulses[st.idx ?? padPulses.length] = rec;
        break;
      }
      case 'ringBumper': {
        const col = st.color || '#ffd166';
        const geo = new THREE.TorusGeometry(st.radius || 0.8, st.tube ?? 0.18, 10, 48);
        child.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col, toneMapped: false, transparent: true, opacity: 0.9 })));
        child.add(glowSprite(col, (st.radius || 0.8) * 2.8, 0.3));
        break;
      }
      case 'stageLabel': {
        const tex = makeLabelTexture(st.text || '', st.sub || '', st.color || '#ffd166');
        const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, fog: false });
        const spr = new THREE.Sprite(mat);
        const sc = st.scale ?? 1;
        spr.scale.set(3.9 * sc, 1.34 * sc, 1);
        child.add(spr);
        break;
      }
      case 'board': {
        const geo = new THREE.BoxGeometry(s.half[0] * 2, s.half[1] * 2, s.half[2] * 2);
        const mat = new THREE.MeshStandardMaterial({ map: boardTex, emissiveMap: boardTex, emissive: 0xffffff, emissiveIntensity: 0.35, roughness: 0.55, metalness: 0.3, color: 0x9fb4e6 });
        child.add(new THREE.Mesh(geo, mat));
        addEdges(child, geo, '#5ee7ff', 0.6);
        break;
      }
      case 'rail':
      case 'funnelWall': {
        const geo = new THREE.BoxGeometry(s.half[0] * 2, s.half[1] * 2, s.half[2] * 2);
        const col = st.color || '#5ee7ff';
        child.add(new THREE.Mesh(geo, panelMat(col, 0.2, 0.3)));
        addEdges(child, geo, col, 0.62);
        break;
      }
      case 'ramp': {
        const geo = new THREE.BoxGeometry(s.half[0] * 2, s.half[1] * 2, s.half[2] * 2);
        const col = st.color || '#5ee7ff';
        child.add(new THREE.Mesh(geo, panelMat(col, 0.9, 0.16)));
        addEdges(child, geo, col, 0.95);
        break;
      }
      case 'glassWall': {
        const geo = new THREE.BoxGeometry(s.half[0] * 2, s.half[1] * 2, s.half[2] * 2);
        const mat = new THREE.MeshStandardMaterial({ color: '#3fc9ff', emissive: '#175e86', emissiveIntensity: 0.5, transparent: true, opacity: 0.055, roughness: 0.1, metalness: 0.0, side: THREE.DoubleSide, depthWrite: false });
        child.add(new THREE.Mesh(geo, mat));
        break;
      }
      case 'island': {
        const geo = new THREE.BoxGeometry(s.half[0] * 2, s.half[1] * 2, s.half[2] * 2);
        const col = st.color || '#a78bfa';
        child.add(new THREE.Mesh(geo, panelMat(col, 0.85, 0.4)));
        addEdges(child, geo, col, 0.95);
        break;
      }
      case 'peg': {
        const geo = new THREE.CylinderGeometry(st.half ? 0.1 : (st.r || 0.3) * 0.8, st.r || 0.3, st.h || 1, 18);
        const col = st.color || '#5ee7ff';
        const mat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.0, roughness: 0.3, metalness: 0.2, toneMapped: false });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.rotation.z = 0; // cylinder axis Y in local frame (already aligned with shapeQuat of the solid)
        child.add(mesh);
        const gl = glowSprite(col, (st.r || 0.3) * 5.0, 0.3);
        gl.position.y = 0.2;
        child.add(gl);
        break;
      }
      case 'bumper': {
        const geo = new THREE.SphereGeometry(st.r || 0.4, 22, 16);
        const col = st.color || '#ff5fd2';
        const mat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.72, roughness: 0.3, metalness: 0.2 });
        child.add(new THREE.Mesh(geo, mat));
        const gl = glowSprite(col, (st.r || 0.4) * 4.6, 0.6);
        child.add(gl);
        anim.push({ pulse: true, sprite: gl, base: (st.r || 0.4) * 4.6, phase: ((sp[0] || 0) + (sp[2] || 0)) });
        const bd = bodyOf(s);
        if (bd) flashMap.set(bd.id, { sprite: gl, base: (st.r || 0.4) * 4.6, t: 0 });
        break;
      }
      case 'asteroid': {
        const col = st.seed || 1;
        if (!rockTexCache[col]) rockTexCache[col] = T.makeRockTexture(col);
        const geo = new THREE.SphereGeometry(st.r || 0.7, 26, 18);
        const mat = new THREE.MeshStandardMaterial({ map: rockTexCache[col], roughness: 0.85, metalness: 0.1, emissive: 0x332244, emissiveIntensity: 0.35 });
        child.add(new THREE.Mesh(geo, mat));
        const gl = glowSprite('#a78bfa', (st.r || 0.7) * 3.0, 0.22);
        child.add(gl);
        const bd = bodyOf(s);
        if (bd) flashMap.set(bd.id, { sprite: gl, base: (st.r || 0.7) * 3.0, t: 0 });
        break;
      }
      case 'spinner': {
        const geo = new THREE.BoxGeometry(s.half[0] * 2, s.half[1] * 2, s.half[2] * 2);
        const col = st.color || '#ffd166';
        const mat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.15, roughness: 0.3, metalness: 0.25, toneMapped: false });
        child.add(new THREE.Mesh(geo, mat));
        addEdges(child, geo, '#ffffff', 0.85);
        const gl = glowSprite(col, Math.max(0.9, (st.length || 1.6) * 0.9), 0.32);
        child.add(gl);
        break;
      }
      case 'boostPad':
      case 'boostStrip': {
        const col = st.color || '#5ee7ff';
        if (!chevTexCache[col]) chevTexCache[col] = T.makeChevronTexture(col);
        const tex = chevTexCache[col].clone();
        tex.needsUpdate = true;
        tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(Math.max(1, Math.round((st.w || 2) / 0.9)), Math.max(1, Math.round((st.len || 1) / 0.9)));
        const geo = new THREE.PlaneGeometry(st.w || 1, st.len || 1);
        const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
        const mesh = new THREE.Mesh(geo, mat);
        child.add(mesh);
        anim.push({ tex, ay: -1.6 });
        // soft base glow
        const base = new THREE.Mesh(new THREE.PlaneGeometry((st.w || 1) * 1.05, (st.len || 1) * 1.05), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
        base.position.z -= 0.012;
        child.add(base);
        break;
      }
      case 'railEdge': {
        const geo = new THREE.BoxGeometry(s.half[0] * 2, s.half[1] * 2, s.half[2] * 2);
        const mat = new THREE.MeshBasicMaterial({ color: st.color || '#5ee7ff', toneMapped: false, transparent: true, opacity: 0.95 });
        child.add(new THREE.Mesh(geo, mat));
        break;
      }
      default: {
        if (s.half) {
          const geo = new THREE.BoxGeometry(s.half[0] * 2, s.half[1] * 2, s.half[2] * 2);
          child.add(new THREE.Mesh(geo, panelMat('#5ee7ff', 0.6, 0.3)));
          addEdges(child, geo, '#5ee7ff', 0.6);
        }
      }
    }
  }

  // ------------------------------------------------------------ v5 ribbon track (course.track)
  // One continuous ribbon mesh + two neon guardrail walls built from the sampled centreline — no
  // visible box seams (physics uses stepped boxes, visuals are a smooth strip).
  if (course.track && course.track.ribbons) {
    const RAIL_VIS = 1.46, CURB_W = 0.22;
    for (const rib of course.track.ribbons) {
      const nd = rib.nodes, n = nd.length;
      if (n < 2) continue;
      const mkStrip = (l0, l1, colorFn) => {
        const pos = new Float32Array(n * 2 * 3), col = new Float32Array(n * 2 * 3);
        const idx = [];
        const c = new THREE.Color();
        for (let i = 0; i < n; i++) {
          const p = nd[i];
          const w = p.w;
          const offA = p.L, offN = p.N;
          const a0 = p.w ? 0 : 0;
          const la = l0(w), lb = l1(w);
          const va = [p.x + offA[0] * la, p.y + offA[1] * la, p.z + offA[2] * la];
          const vb = [p.x + offA[0] * lb, p.y + offA[1] * lb, p.z + offA[2] * lb];
          pos.set(va, i * 6); pos.set(vb, i * 6 + 3);
          colorFn(c, i, va, vb);
          col.set([c.r, c.g, c.b, c.r, c.g, c.b], i * 6);
          if (i < n - 1) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        g.setAttribute('color', new THREE.BufferAttribute(col, 3));
        g.setIndex(idx);
        g.computeVertexNormals();
        return g;
      };
      const deckCol = new THREE.Color(rib.deckColor || '#5ee7ff');
      const curbCol = new THREE.Color(rib.curb || '#ffd166');
      const white = new THREE.Color('#ffffff');
      // deck (slightly emissive standard material so it reads in the dark space lighting)
      const deckGeo = mkStrip((w) => -(w - CURB_W), (w) => w - CURB_W, (c, i) => {
        const k = 0.2 + 0.14 * Math.sin(i * 0.35);
        c.copy(deckCol).lerp(new THREE.Color('#0a1636'), 0.36 - 0.55 * k);
      });
      const deckMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.52, metalness: 0.3, emissive: deckCol, emissiveIntensity: 0.32, side: THREE.DoubleSide });
      root.add(new THREE.Mesh(deckGeo, deckMat));
      // curb strips (alternating racing stripes on both edges)
      for (const sd of [1, -1]) {
        const cg = mkStrip((w) => sd * (w - CURB_W), (w) => sd * w, (c, i) => {
          if (Math.floor(i / 2) % 2 === 0) c.copy(white); else c.copy(curbCol);
        });
        root.add(new THREE.Mesh(cg, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, toneMapped: false })));
      }
      // guardrails: translucent walls + bright neon top band — vertical catch-fence walls anchored on
      // the deck edges (matches the physics walls; on banked turns a bank-perpendicular wall would
      // lean away from the track)
      for (const sd of [1, -1]) {
        const wallPos = new Float32Array(n * 2 * 3), widx = [];
        for (let i = 0; i < n; i++) {
          const p = nd[i], w = p.w;
          const bx = p.x + p.L[0] * sd * w, by = p.y + p.L[1] * sd * w, bz = p.z + p.L[2] * sd * w;
          wallPos.set([bx, by, bz, bx, by + RAIL_VIS, bz], i * 6);
          if (i < n - 1) { const a = i * 2; widx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
        }
        const wg = new THREE.BufferGeometry();
        wg.setAttribute('position', new THREE.BufferAttribute(wallPos, 3)); wg.setIndex(widx); wg.computeVertexNormals();
        const rc = new THREE.Color(rib.railColor || '#5ee7ff');
        const wall = new THREE.Mesh(wg, new THREE.MeshBasicMaterial({ color: rc, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
        root.add(wall);
        const bandPos = new Float32Array(n * 2 * 3), bidx = [];
        for (let i = 0; i < n; i++) {
          const p = nd[i], w = p.w;
          const bx = p.x + p.L[0] * sd * w, by = p.y + p.L[1] * sd * w, bz = p.z + p.L[2] * sd * w;
          const h0 = RAIL_VIS - 0.16;
          bandPos.set([bx, by + h0, bz, bx, by + RAIL_VIS, bz], i * 6);
          if (i < n - 1) { const a = i * 2; bidx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
        }
        const bg = new THREE.BufferGeometry();
        bg.setAttribute('position', new THREE.BufferAttribute(bandPos, 3)); bg.setIndex(bidx); bg.computeVertexNormals();
        root.add(new THREE.Mesh(bg, new THREE.MeshBasicMaterial({ color: rc, side: THREE.DoubleSide, toneMapped: false })));
      }
      // v5.1 scrolling speed chevrons on the deck (layer-coloured, additive) — the moving arrows make
      // the downhill speed readable at a glance in every camera
      if (rib.chevron) {
        const SP = 3.4, CW = 0.055;
        const cpos = new Float32Array(n * 2 * 3), uv = new Float32Array(n * 2 * 2), cidx = [];
        for (let i = 0; i < n; i++) {
          const p = nd[i], w = Math.max(0.2, p.w - CURB_W - 0.1);
          const a = [p.x - p.L[0] * w + p.N[0] * CW, p.y - p.L[1] * w + p.N[1] * CW, p.z - p.L[2] * w + p.N[2] * CW];
          const b = [p.x + p.L[0] * w + p.N[0] * CW, p.y + p.L[1] * w + p.N[1] * CW, p.z + p.L[2] * w + p.N[2] * CW];
          cpos.set(a, i * 6); cpos.set(b, i * 6 + 3);
          uv.set([0, p.s / SP, 1, p.s / SP], i * 4);
          if (i < n - 1) { const k = i * 2; cidx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
        }
        const cg = new THREE.BufferGeometry();
        cg.setAttribute('position', new THREE.BufferAttribute(cpos, 3)); cg.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
        cg.setIndex(cidx); cg.computeVertexNormals();
        if (!chevTexCache[rib.chevron]) chevTexCache[rib.chevron] = T.makeChevronTexture(rib.chevron);
        const ctex = chevTexCache[rib.chevron].clone();
        ctex.needsUpdate = true; ctex.wrapS = THREE.RepeatWrapping; ctex.wrapT = THREE.RepeatWrapping; ctex.flipY = false;
        const cmat = new THREE.MeshBasicMaterial({ map: ctex, transparent: true, opacity: 0.30, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
        root.add(new THREE.Mesh(cg, cmat));
        anim.push({ tex: ctex, ay: -1.25 });
      }
      // dashed centre line
      const dashPos = [], dashIdx = [];
      let vi = 0;
      for (let i = 0; i < n - 1; i += 2) {
        const a = nd[i], b = nd[i + 1];
        const hw = 0.055;
        for (const p of [a, b]) {
          dashPos.push(p.x + p.L[0] * hw + p.N[0] * 0.02, p.y + p.L[1] * hw + p.N[1] * 0.02, p.z + p.L[2] * hw + p.N[2] * 0.02);
          dashPos.push(p.x - p.L[0] * hw + p.N[0] * 0.02, p.y - p.L[1] * hw + p.N[1] * 0.02, p.z - p.L[2] * hw + p.N[2] * 0.02);
        }
        dashIdx.push(vi, vi + 1, vi + 2, vi + 1, vi + 3, vi + 2); vi += 4;
      }
      if (dashIdx.length) {
        const dg = new THREE.BufferGeometry();
        dg.setAttribute('position', new THREE.Float32BufferAttribute(dashPos, 3)); dg.setIndex(dashIdx);
        root.add(new THREE.Mesh(dg, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.55, side: THREE.DoubleSide, toneMapped: false, depthWrite: false })));
      }
    }
  }

  const _zeroQ = new THREE.Quaternion();
  return {
    root,
    update(dt, t) {
      for (const k of kin) {
        k.holder.position.set(k.body.position.x, k.body.position.y, k.body.position.z);
        k.holder.quaternion.set(k.body.quaternion.x, k.body.quaternion.y, k.body.quaternion.z, k.body.quaternion.w);
      }
      for (const a of anim) {
        if (a.kind === 'gate') {
          const open = (a.solid && a.solid._open01 || 0) > 0.45;
          if (open !== a.openNow) {
            a.openNow = open;
            a.mat.emissive.set(open ? '#3ee6a8' : '#ff5a3d');
            a.mat.color.set(open ? '#0b3a28' : '#3b0d06');
            a.sprite.material.color.set(open ? '#3ee6a8' : '#ff5a3d');
          }
          a.mat.emissiveIntensity = 0.75 + 0.3 * Math.sin(t * (open ? 3 : 8));
          a.sprite.scale.setScalar(a.base * (1 + 0.08 * Math.sin(t * (open ? 3 : 8))));
          continue;
        }
        if (a.kind === 'gateLamp') {
          const open = (a.solid && a.solid._open01 || 0) > 0.45;
          if (open !== a.openNow) {
            a.openNow = open;
            a.sprite.material.color.set(open ? '#3ee6a8' : '#ff5a3d');
          }
          a.sprite.material.opacity = 0.55 + 0.3 * Math.sin(t * (open ? 4 : 9));
          continue;
        }
        if (a.kind === 'seesaw') {
          const tilt = a.solid ? (a.solid._tilt || 0) : 0;
          a.sprite.position.y = tilt * 0.5;
          a.mat.emissiveIntensity = 0.5 + 0.35 * Math.abs(tilt) + 0.08 * Math.sin(t * 4);
          continue;
        }
        if (a.kind === 'pad') {
          if (a.hit > 0) a.hit = Math.max(0, a.hit - dt * 2.6);
          const p = (t * 0.55 + a.phase) % 1;
          a.ring.scale.setScalar(0.82 + 0.18 * p);
          a.inner.scale.setScalar(0.55 + 0.45 * (1 - p));
          a.ring.material.opacity = 0.55 + 0.45 * (1 - p);
          a.sprite.scale.setScalar(a.base * (1 + 0.1 * Math.sin(t * 3.4 + a.phase) + 0.8 * a.hit));
          a.sprite.material.opacity = 0.36 + 0.5 * a.hit;
          a.disc.material.opacity = 0.26 + 0.12 * Math.sin(t * 3.4 + a.phase) + 0.4 * a.hit;
          continue;
        }
        if (a.kind === 'field') {
          // pulsing concentric rings: attract rings converge inward, repel rings expand outward
          for (let i = 0; i < a.rings.length; i++) {
            const p = ((t * 0.42 + i / a.rings.length + a.phase * 0.11) % 1 + 1) % 1;
            const u = a.polarity === 'attract' ? 1.05 - p * 0.85 : 0.2 + p * 0.85;
            a.rings[i].scale.setScalar(Math.max(0.05, a.R * u));
            a.rings[i].material.opacity = 0.85 * Math.sin(p * Math.PI);
          }
          a.disc.material.opacity = 0.52 + 0.14 * Math.sin(t * 2.4 + a.phase);
          a.disc.rotation.z += dt * (a.polarity === 'attract' ? 0.55 : -0.55);
          a.halo.material.opacity = 0.05 + 0.04 * Math.sin(t * 2.0 + a.phase);
          const sc = a.R * 2.2 * (1 + 0.14 * Math.sin(t * 3.1 + a.phase));
          a.sprite.scale.setScalar(sc);
          continue;
        }
        if (a.kind === 'wormPulse') {
          const s = 1 + 0.1 * Math.sin(t * 4.2 + a.phase);
          a.ring.scale.setScalar(s);
          a.ring2.scale.setScalar(2 - s);
          continue;
        }
        if (a.tex) {
          if (a.ax) a.tex.offset.x = (a.tex.offset.x + a.ax * dt) % 1;
          if (a.ay) a.tex.offset.y = (a.tex.offset.y + a.ay * dt) % 1;
        }
        if (a.rotate && a.mesh) a.mesh.rotation.z -= a.rotate * dt;
        if (a.pulse && a.sprite) {
          const s = a.base * (1 + 0.16 * Math.sin(t * 4.2 + a.phase));
          a.sprite.scale.setScalar(s);
        }
      }
      // hit flashes on bumpers / asteroids / bumper discs
      for (const f of flashMap.values()) {
        if (f.t > 0) {
          f.t = Math.max(0, f.t - dt * 3.6);
          f.sprite.scale.setScalar(f.base * (1 + 0.9 * f.t));
        }
      }
      // wormhole warp ring bursts (expand + fade)
      for (let i = warpBursts.length - 1; i >= 0; i--) {
        const b = warpBursts[i];
        b.life -= dt;
        if (b.life <= 0) {
          root.remove(b.mesh);
          b.mesh.geometry.dispose(); b.mat.dispose();
          warpBursts.splice(i, 1);
          continue;
        }
        const u = 1 - b.life / b.maxLife;
        b.mesh.scale.setScalar(b.from + (b.to - b.from) * u);
        b.mat.opacity = 0.95 * (1 - u) * (1 - u);
      }
    },
    // brief flash/pulse on a physics body hit (bumper disc / bumper / asteroid)
    flash(bodyId) {
      const f = flashMap.get(bodyId);
      if (f) f.t = 1;
    },
    // v4: a jump pad kicked a marble — flare the pad + ring burst
    padPulse(pad) {
      if (!pad) return;
      const rec = padPulses[pad.idx];
      if (rec) rec.hit = 1;
      const mat = new THREE.MeshBasicMaterial({ color: pad.color || '#b388ff', transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(new THREE.TorusGeometry(pad.radius || 0.7, 0.055, 8, 36), mat);
      const n = pad.normal || [0, 1, 0];
      mesh.position.set(pad.pos[0] + n[0] * 0.06, pad.pos[1] + n[1] * 0.06, pad.pos[2] + n[2] * 0.06);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), V3(n).normalize());
      mesh.scale.setScalar(0.6);
      root.add(mesh);
      warpBursts.push({ mesh, mat, life: 0.45, maxLife: 0.45, from: 0.6, to: 1.9 });
    },
    // ring burst at both ends of a wormhole when a marble warps through
    warpPulse(w) {
      const ends = [
        [w.entry, w.entryQuat, w.entryColor],
        [w.exit, w.exitQuat, w.exitColor],
      ];
      for (const [pos, quat, color] of ends) {
        const mat = new THREE.MeshBasicMaterial({ color: color || '#5ee7ff', transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
        const mesh = new THREE.Mesh(new THREE.TorusGeometry(1, 0.075, 8, 44), mat);
        mesh.position.set(pos[0], pos[1], pos[2]);
        if (quat) mesh.quaternion.copy(Q4(quat)); else mesh.quaternion.copy(_zeroQ);
        mesh.scale.setScalar(0.4);
        root.add(mesh);
        warpBursts.push({ mesh, mat, life: 0.55, maxLife: 0.55, from: 0.4, to: 2.3 });
      }
    },
    dispose() {
      scene.remove(root);
      root.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          for (const m of mats) {
            if (m.map) m.map.dispose();
            if (m.emissiveMap && m.emissiveMap !== m.map) m.emissiveMap.dispose();
            m.dispose();
          }
        }
      });
      for (const b of warpBursts) { root.remove(b.mesh); b.mesh.geometry.dispose(); b.mat.dispose(); }
      warpBursts.length = 0;
      glowBase.dispose(); funnelTex.dispose(); boardTex.dispose(); throatTex.dispose();
      for (const t of labelTextures) t.dispose();
      for (const t of Object.values(chevTexCache)) t.dispose();
      for (const t of Object.values(portalTexCache)) t.dispose();
      for (const t of Object.values(rockTexCache)) t.dispose();
      for (const t of Object.values(fieldTexCache)) t.dispose();
    },
  };
}
