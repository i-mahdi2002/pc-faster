import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Img } from "@/components/ui/primitives";

/**
 * Procedural 3D hardware scenes (no external model files → tiny, robust):
 *  - "pc"  : glass-panel gaming tower with AIO radiator, GPU, RAM, spinning ARGB fans (homepage hero)
 *  - "gpu" : large interactive graphics card (drag to rotate) for the showcase section
 * Performance: DPR capped, renders only while visible, pauses on hidden tab, respects reduced-motion.
 */
export type SceneVariant = "pc" | "gpu";

const PURPLE = 0x783bff, MAGENTA = 0xc04dff, HIGHLIGHT = 0xe0b3ff;
const metal = (c: number, r = 0.35, m = 0.85) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
const glow = (c: number, i = 2.2) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: 0.4 });

function buildFan(d: number, color: number, spinners: THREE.Object3D[]) {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new RoundedBoxGeometry(d * 1.04, d * 1.04, 0.07, 2, 0.04), metal(0x120c22, 0.5, 0.6));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(d * 0.47, d * 0.028, 10, 56), glow(color, 2.6));
  ring.position.z = 0.04;
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(d * 0.15, d * 0.15, 0.09, 28), metal(0x07050f, 0.3, 0.9));
  hub.rotation.x = Math.PI / 2; hub.position.z = 0.04;
  const rotor = new THREE.Group(); rotor.position.z = 0.03;
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0x2a1b48, roughness: 0.3, metalness: 0.3, emissive: color, emissiveIntensity: 0.18, transparent: true, opacity: 0.92 });
  const bladeGeo = new THREE.BoxGeometry(d * 0.3, d * 0.13, 0.012);
  for (let i = 0; i < 9; i++) {
    const pivot = new THREE.Group(); pivot.rotation.z = (i / 9) * Math.PI * 2;
    const b = new THREE.Mesh(bladeGeo, bladeMat); b.position.x = d * 0.28; b.rotation.x = 0.55; pivot.add(b); rotor.add(pivot);
  }
  g.add(frame, ring, hub, rotor); spinners.push(rotor);
  return g;
}

function buildGPU(L: number, H: number, T: number, spinners: THREE.Object3D[]) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new RoundedBoxGeometry(L, H, T, 3, 0.06), metal(0x17102b, 0.4, 0.8)));
  const back = new THREE.Mesh(new RoundedBoxGeometry(L * 0.98, H * 0.96, 0.03, 2, 0.02), metal(0x2d2150, 0.28, 0.95));
  back.position.z = -T / 2 - 0.005; g.add(back);
  for (let i = -1; i <= 1; i++) {
    const f = buildFan(H * 0.84, i === 0 ? MAGENTA : PURPLE, spinners);
    f.position.set((i * L) / 3.1, 0, T / 2 + 0.01); g.add(f);
  }
  const strip = new THREE.Mesh(new THREE.BoxGeometry(L * 0.92, 0.03, 0.02), glow(HIGHLIGHT, 2));
  strip.position.set(0, H / 2 - 0.02, T / 2 + 0.03); g.add(strip);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(0.03, H * 0.7, T * 1.02), glow(PURPLE, 1.6));
  edge.position.x = L / 2; g.add(edge);
  const pcie = new THREE.Mesh(new THREE.BoxGeometry(L * 0.5, 0.08, T * 0.45), metal(0xc9a24a, 0.3, 1));
  pcie.position.set(-L * 0.12, -H / 2 - 0.04, -T * 0.1); g.add(pcie);
  const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.04, H * 1.12, T * 1.9), metal(0xb9b2c9, 0.3, 0.9));
  bracket.position.x = -L / 2 - 0.03; g.add(bracket);
  return g;
}

function buildPC(spinners: THREE.Object3D[]) {
  const g = new THREE.Group();
  const W = 3.8, H = 4.2, D = 1.8;
  const dark = metal(0x0d0919, 0.55, 0.7);
  const add = (geo: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
  add(new THREE.BoxGeometry(W, H, 0.06), dark, 0, 0, -D / 2);
  add(new THREE.BoxGeometry(W, 0.07, D), dark, 0, -H / 2, 0);
  add(new THREE.BoxGeometry(W, 0.07, D), dark, 0, H / 2, 0);
  add(new THREE.BoxGeometry(0.07, H, D), dark, -W / 2, 0, 0);
  add(new THREE.BoxGeometry(0.07, H, D), dark, W / 2, 0, 0);
  // motherboard + VRM
  add(new THREE.BoxGeometry(2.5, 3.4, 0.04), metal(0x161030, 0.6, 0.4), 0.45, 0.1, -0.8);
  add(new RoundedBoxGeometry(1.1, 0.4, 0.16, 2, 0.04), metal(0x2d2150, 0.3, 0.9), 0.2, 1.62, -0.7);
  add(new RoundedBoxGeometry(0.35, 1.5, 0.12, 2, 0.04), metal(0x2d2150, 0.3, 0.9), -0.62, 0.9, -0.72);
  // AIO radiator + fans
  add(new THREE.BoxGeometry(1.25, 3.7, 0.16), metal(0x0a0714, 0.6, 0.8), -1.4, 0, -0.62);
  [-1.25, 0, 1.25].forEach((y, i) => { const f = buildFan(1.12, i === 1 ? MAGENTA : PURPLE, spinners); f.position.set(-1.4, y, -0.45); g.add(f); });
  // CPU block + tubes
  const block = add(new THREE.CylinderGeometry(0.38, 0.38, 0.22, 40), metal(0x0b0817, 0.25, 0.9), 0.45, 0.65, -0.62); block.rotation.x = Math.PI / 2;
  const cap = add(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 40), glow(MAGENTA, 1.8), 0.45, 0.65, -0.49); cap.rotation.x = Math.PI / 2;
  [0.12, -0.12].forEach((o) => {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0.1, 0.8 + o, -0.55), new THREE.Vector3(-0.3, 1.1 + o, -0.45), new THREE.Vector3(-0.8, 1.55 + o * 0.4, -0.5)]);
    add(new THREE.TubeGeometry(c, 24, 0.055, 10), metal(0x050309, 0.5, 0.2), 0, 0, 0);
  });
  // RAM
  for (let i = 0; i < 4; i++) {
    add(new THREE.BoxGeometry(0.07, 1.0, 0.16), metal(0x24193e, 0.35, 0.8), 1.15 + i * 0.12, 0.75, -0.7);
    add(new THREE.BoxGeometry(0.072, 0.1, 0.165), glow(i % 2 ? PURPLE : MAGENTA, 2.4), 1.15 + i * 0.12, 1.28, -0.7);
  }
  // GPU (vertical-mount look) + PSU shroud
  const gpu = buildGPU(2.45, 0.82, 0.34, spinners); gpu.position.set(0.5, -0.85, -0.3); g.add(gpu);
  add(new RoundedBoxGeometry(3.0, 0.62, 1.4, 2, 0.05), metal(0x0b0817, 0.5, 0.7), 0.35, -1.75, -0.1);
  add(new THREE.BoxGeometry(2.9, 0.025, 0.02), glow(PURPLE, 2.2), 0.35, -1.43, 0.62);
  // glass + outline
  const glass = add(new THREE.BoxGeometry(W - 0.1, H - 0.1, 0.03), new THREE.MeshPhysicalMaterial({ color: 0xb9a0ff, transparent: true, opacity: 0.07, roughness: 0.02, metalness: 0, clearcoat: 1, depthWrite: false }), 0, 0, D / 2);
  glass.renderOrder = 2;
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(W + 0.02, H + 0.02, D + 0.02)), new THREE.LineBasicMaterial({ color: MAGENTA, transparent: true, opacity: 0.55 }));
  g.add(edges);
  const inner = new THREE.PointLight(PURPLE, 14, 6, 2); inner.position.set(0, 0, 0.2); g.add(inner);
  return g;
}

export function HardwareScene({ variant, fallbackImage, className, interactive = false }: { variant: SceneVariant; fallbackImage?: string; className?: string; interactive?: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = host.current; if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" }); }
    catch { setFailed(true); return; }
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex; scene.environmentIntensity = 0.35;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100); camera.position.set(0, 0.4, 14); camera.lookAt(0, 0, 0);
    const l1 = new THREE.PointLight(PURPLE, 260, 30, 2); l1.position.set(-6, 3, 6);
    const l2 = new THREE.PointLight(MAGENTA, 200, 30, 2); l2.position.set(6, -1, 5);
    const l3 = new THREE.DirectionalLight(0xffffff, 0.7); l3.position.set(2, 6, 6);
    scene.add(l1, l2, l3, new THREE.AmbientLight(0x2a1a55, 0.7));

    const spinners: THREE.Object3D[] = [];
    const model = new THREE.Group(); scene.add(model);
    const obj = variant === "pc" ? buildPC(spinners) : buildGPU(5, 1.7, 0.72, spinners);
    model.add(obj);

    // floor glow ring
    const floorY = variant === "pc" ? -2.35 : -1.7;
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.4, 2.55, 80), new THREE.MeshBasicMaterial({ color: MAGENTA, transparent: true, opacity: 0.55, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = floorY;
    const disc = new THREE.Mesh(new THREE.CircleGeometry(2.55, 80), new THREE.MeshBasicMaterial({ color: PURPLE, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending }));
    disc.rotation.x = -Math.PI / 2; disc.position.y = floorY;
    scene.add(ring, disc);

    const layout = () => {
      const w = el.clientWidth || 1, h = el.clientHeight || 1, a = w / h;
      renderer.setSize(w, h, false); camera.aspect = a; camera.updateProjectionMatrix();
      const visH = 2 * 14 * Math.tan((32 * Math.PI) / 360), visW = visH * a;
      if (variant === "pc") {
        const wide = a > 1.3;
        const s = wide ? Math.min(1.35, (visH * 0.8) / 4.2) : Math.min(1.3, (visW * 0.78) / 3.8);
        model.scale.setScalar(s); model.position.set(wide ? -visW * 0.24 : 0, wide ? 0 : -0.1, 0);
        ring.scale.setScalar(s * 1.05); disc.scale.setScalar(s * 1.05); ring.position.set(model.position.x, floorY * s, 0); disc.position.copy(ring.position);
      } else {
        const s = Math.min(1.5, (visW * 0.74) / 5, (visH * 0.7) / 1.7);
        model.scale.setScalar(s); model.position.set(0, 0.1, 0);
        ring.scale.setScalar(s * 1.45); disc.scale.setScalar(s * 1.45); ring.position.set(0, floorY * s, 0); disc.position.copy(ring.position);
      }
    };
    layout();
    const ro = new ResizeObserver(layout); ro.observe(el);

    const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
    const drag = { on: false, x: 0, off: 0, vel: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ptr.tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ptr.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (drag.on) { const dx = e.clientX - drag.x; drag.x = e.clientX; drag.off += dx * 0.012; drag.vel = dx * 0.012; }
    };
    const onDown = (e: PointerEvent) => { if (interactive) { drag.on = true; drag.x = e.clientX; } };
    const onUp = () => { drag.on = false; };
    el.addEventListener("pointermove", onMove); el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.01 }); io.observe(el);

    let last = performance.now();
    let t = 0;
    renderer.setAnimationLoop(() => {
      if (!visible || document.hidden) return;
      const now = performance.now(); const dt = Math.min((now - last) / 1000, 0.05); last = now; t += dt;
      ptr.x += (ptr.tx - ptr.x) * 0.05; ptr.y += (ptr.ty - ptr.y) * 0.05;
      const speed = reduce ? 0.3 : 3.2;
      spinners.forEach((s, i) => { s.rotation.z -= dt * speed * (i % 2 ? 1.1 : 1); });
      if (!drag.on) { drag.off += drag.vel; drag.vel *= 0.94; }
      if (variant === "pc") {
        obj.rotation.y = -0.42 + Math.sin(t * 0.35) * 0.18 * (reduce ? 0 : 1) + ptr.x * 0.3 + drag.off;
        obj.rotation.x = ptr.y * 0.07; obj.position.y = Math.sin(t * 0.9) * 0.06 * (reduce ? 0 : 1);
      } else {
        obj.rotation.y = -0.55 + Math.sin(t * 0.4) * 0.12 + ptr.x * 0.25 + drag.off;
        obj.rotation.x = 0.28 + ptr.y * 0.1; obj.position.y = Math.sin(t * 0.9) * 0.05;
      }
      ring.material.opacity = 0.45 + Math.sin(t * 1.6) * 0.12;
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null); ro.disconnect(); io.disconnect();
      el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerdown", onDown); window.removeEventListener("pointerup", onUp);
      scene.traverse((o: any) => { o.geometry?.dispose?.(); const m = o.material; if (m) (Array.isArray(m) ? m : [m]).forEach((x: any) => x.dispose()); });
      envTex.dispose(); pmrem.dispose(); renderer.dispose(); renderer.domElement.remove();
    };
  }, [variant, interactive]);

  if (failed) return <div className={className}>{fallbackImage && <Img src={fallbackImage} className="opacity-60" />}</div>;
  return <div ref={host} className={className} style={{ touchAction: interactive ? "pan-y" : "auto" }} role="img" aria-label="نمایش سه‌بعدی سخت‌افزار" />;
}
