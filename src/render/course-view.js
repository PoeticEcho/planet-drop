// Turns a course description (solids) into Three.js meshes and keeps kinematic parts in sync.
import * as THREE from 'three';
import * as T from './textures.js';

const V3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);
const Q4 = (q) => new THREE.Quaternion(q[0], q[1], q[2], q[3]);

export function buildCourseView(scene, course, world) {
  const root = new THREE.Group();
  scene.add(root);
  const kin = [];      // kinematic holders driven by physics bodies
  const anim = [];     // animated textures
  const glowMats = {};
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

  for (const s of course.solids) {
    const st = s.style || {};
    const k = st.kind || 'panel';
    if (k === 'hidden') continue;
    const holder = new THREE.Group();
    const sp = s.pos || [0, 0, 0];
    holder.position.set(sp[0], sp[1], sp[2]);
    if (s.quat) holder.quaternion.copy(Q4(s.quat));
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
        const geo = new THREE.CylinderGeometry(s.half ? 0.1 : (st.r || 0.3) * 0.8, st.r || 0.3, st.h || 1, 18);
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
        child.add(glowSprite(col, (st.r || 0.4) * 4.6, 0.6));
        anim.push({ pulse: true, sprite: child.children[child.children.length - 1], base: (st.r || 0.4) * 4.6, phase: ((sp[0] || 0) + (sp[2] || 0)) });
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

  return {
    root,
    update(dt, t) {
      for (const k of kin) {
        k.holder.position.set(k.body.position.x, k.body.position.y, k.body.position.z);
        k.holder.quaternion.set(k.body.quaternion.x, k.body.quaternion.y, k.body.quaternion.z, k.body.quaternion.w);
      }
      for (const a of anim) {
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
    },
    dispose() {
      scene.remove(root);
      root.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
      });
    },
  };
}
