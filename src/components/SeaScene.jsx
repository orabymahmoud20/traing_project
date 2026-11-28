import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, useAnimations, useGLTF } from "@react-three/drei";
import { Box3, Vector3 } from "three";
import { input, startInputTracking } from "../lib/motion-input";

const WHALE = "/media/models/whale.glb";
const ORCA = "/media/models/orca.glb";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* قياس الموديل من الجيومتري نفسه — أدق من bounding box بتاع الـ skin */
function measure(scene) {
  scene.updateWorldMatrix(true, true);
  const box = new Box3();
  const tmp = new Box3();
  scene.traverse((o) => {
    if (!o.isMesh || !o.geometry) return;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    tmp.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
    box.union(tmp);
  });
  const dims = box.getSize(new Vector3());
  const center = box.getCenter(new Vector3());
  return { longest: Math.max(dims.x, dims.y, dims.z) || 1, center };
}

function useFit(scene, size) {
  return useMemo(() => {
    const { longest, center } = measure(scene);
    return { scale: size / longest, center };
  }, [scene, size]);
}

/* الحوت الكبير: بيلف حوالين الصفحة كلها مع السكرول وبيتبع الماوس */
function Whale({ size = 3}) {
  const group = useRef(null);
  const { scene, animations } = useGLTF(WHALE);
  const { actions, names, mixer } = useAnimations(animations, group);
  const fit = useFit(scene, size);
  const viewport = useThree((s) => s.viewport);
  const factor = clamp(viewport.aspect / 1.6, 0.5, 1);
  const halfW = viewport.width / 2;
  const st = useRef({ x: 0, y: 0, yaw: 0, pitch: 0, roll: 0, lastX: 0, scale: 1 });

  useEffect(() => {
    if (!names.length) return;
    const action = actions[names[0]];
    action?.reset().fadeIn(1).play();
    return () => action?.fadeOut(0.3);
  }, [actions, names]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const s = st.current;
    const t = state.clock.elapsedTime;
    const d = Math.min(delta, 0.05);
    const follow = Math.min(1, d * 2.6);
    const p = input.progress;

    // مسار عبر الصفحة: يمين وشمال مع النزول
    const pathX = (-0.62 + Math.sin(p * Math.PI * 2.3) * 0.2) * halfW;
    const pathY = Math.sin(p * Math.PI * 2.6 + 0.4) * 1.15 + Math.sin(t * 0.5) * 0.07;

    const targetX = pathX + input.x * 0.55 * factor;
    const targetY = pathY - input.y * 0.38;
    if (!s.ready) { s.x = targetX; s.y = targetY; }
    s.x += (targetX - s.x) * follow;
    s.y += (targetY - s.y) * follow;
    g.position.set(s.x, s.y, 0);

    if (!s.ready) { s.yaw = input.x * 0.42; s.pitch = -input.y * 0.3; }
    const vx = (s.x - s.lastX) / Math.max(d, 0.001);
    s.lastX = s.x;
    s.roll += (-vx * 0.5 - input.x * 0.12 - s.roll) * Math.min(1, d * 3.2);

    const yawTarget = input.x * 0.42 + Math.sin(p * Math.PI * 3.1) * 0.2;
    s.yaw += (yawTarget - s.yaw) * Math.min(1, d * 2.6);
    const pitchTarget = -input.y * 0.3 + Math.cos(p * Math.PI * 2.6) * 0.08;
    s.pitch += (pitchTarget - s.pitch) * Math.min(1, d * 2.6);
    g.rotation.set(s.pitch, s.yaw, s.roll);

    const targetScale = fit.scale * factor * (1 - 0.12 * Math.sin(p * Math.PI));
    if (!s.ready) { s.scale = targetScale; s.ready = true; }
    s.scale += (targetScale - s.scale) * Math.min(1, d * 2);
    g.scale.setScalar(s.scale);
    if (mixer) mixer.timeScale = 0.85 + input.speed * 1.6;
  });

  return (
    <group ref={group} scale={fit.scale * factor}>
      <group rotation={[0, -0.3, 0]}>
        <primitive object={scene} position={[-fit.center.x, -fit.center.y, -fit.center.z]} />
      </group>
    </group>
  );
}

/* الأوركا الصغيرة: بتيجي من الناحية التانية وبتحب تلحق الماوس */
function Orca({ size = 0.8 }) {
  const group = useRef(null);
  const { scene, animations } = useGLTF(ORCA);
  const { actions, names, mixer } = useAnimations(animations, group);
  const fit = useFit(scene, size);
  const viewport = useThree((s) => s.viewport);
  const factor = clamp(viewport.aspect / 1.6, 0.5, 1);
  const halfW = viewport.width / 2;
  const st = useRef({ x: 0, y: 0, z: 0, px: 0, py: 0, yaw: 0, pitch: 0, roll: 0, scale: 1 });

  useEffect(() => {
    if (!names.length) return;
    const action = actions[names[0]];
    action?.reset().fadeIn(1).play();
    return () => action?.fadeOut(0.3);
  }, [actions, names]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const s = st.current;
    const t = state.clock.elapsedTime;
    const d = Math.min(delta, 0.05);
    const follow = Math.min(1, d * 2.2);
    const p = input.progress;

    const pathX = (-0.5 + Math.sin(p * Math.PI * 2.3 + 1.2) * 0.25) * halfW;
    const pathY = -0.95 + 1.1 * Math.sin(p * Math.PI * 2.9) + Math.sin(t * 0.7) * 0.05;

    const targetX = pathX + input.x * 0.7 * factor;
    const targetY = pathY - input.y * 0.42;
    const targetZ = 0.9 + Math.sin(t * 0.5) * 0.2;
    if (!s.ready) { s.x = targetX; s.y = targetY; s.z = targetZ; }
    s.x += (targetX - s.x) * follow;
    s.y += (targetY - s.y) * follow;
    s.z += (targetZ - s.z) * follow;
    g.position.set(s.x, s.y, s.z);

    const vx = (s.x - s.px) / Math.max(d, 0.001);
    const vy = (s.y - s.py) / Math.max(d, 0.001);
    s.px = s.x;
    s.py = s.y;

    if (Math.abs(vx) > 0.06) {
      const yawTarget = vx > 0 ? 0 : Math.PI;
      let diff = yawTarget - s.yaw;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      s.yaw += diff * Math.min(1, d * 2.6);
    }
    const pitchTarget = clamp(vy * 0.45, -0.5, 0.5);
    s.pitch += (pitchTarget - s.pitch) * Math.min(1, d * 3.5);
    s.roll += (-vx * 0.1 - s.roll) * Math.min(1, d * 3);

    g.rotation.set(s.roll, s.yaw, s.pitch);

    const targetScale = fit.scale * factor;
    if (!s.ready) { s.scale = targetScale; s.ready = true; }
    s.scale += (targetScale - s.scale) * Math.min(1, d * 2);
    g.scale.setScalar(s.scale);
    if (mixer) mixer.timeScale = 0.9 + input.speed * 1.3;
  });

  return (
    <group ref={group} scale={fit.scale * factor}>
      <primitive object={scene} position={[-fit.center.x, -fit.center.y, -fit.center.z]} />
    </group>
  );
}

function Lights() {
  return (
    <>
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3.4} color="#CBE2FE" position={[3, 3, -4]} scale={[7, 7, 1]} />
        <Lightformer form="rect" intensity={2.8} color="#1CAAFF" position={[-5, -1, 3]} scale={[6, 6, 1]} />
        <Lightformer form="circle" intensity={2.2} color="#ffffff" position={[0, 5, 2]} scale={4} />
        <Lightformer form="rect" intensity={1.8} color="#2E7BFF" position={[0, -3, -5]} scale={[8, 4, 1]} />
      </Environment>
      <ambientLight intensity={0.6} />
      <hemisphereLight args={["#CBE2FE", "#06122E", 0.65]} />
      <directionalLight position={[3, 4, 5]} intensity={2.6} color="#EAF6FF" />
      <directionalLight position={[-4, 2, -5]} intensity={1.5} color="#9FD3FF" />
      <pointLight position={[-4, -2, 2]} intensity={2.6} color="#1CAAFF" />
      <pointLight position={[2, 3, -3]} intensity={1.8} color="#7FC8FF" />
    </>
  );
}

/* على الموبايل: مفيش ماوس، فالحركة بتيجي من السكرول، والرسم بيقف لما مفيش حركة */
function ScrollLoop({ light }) {
  const invalidate = useThree((s) => s.invalidate);
  const until = useRef(0);

  useEffect(() => {
    if (!light) return;
    const bump = () => {
      until.current = performance.now() + 600;
      invalidate();
    };
    window.addEventListener("scroll", bump, { passive: true });
    window.addEventListener("touchmove", bump, { passive: true });
    bump();
    return () => {
      window.removeEventListener("scroll", bump);
      window.removeEventListener("touchmove", bump);
    };
  }, [light, invalidate]);

  useFrame(() => {
    if (light && performance.now() < until.current) invalidate();
  });

  return null;
}

export default function SeaScene({ light = false, active = true }) {
  useEffect(() => {
    startInputTracking();
  }, []);

  return (
    <Canvas
      dpr={light ? [1, 1.25] : [1, 1.75]}
      frameloop={active ? (light ? "demand" : "always") : "never"}
      camera={{ position: [0, 0, 6], fov: 40 }}
      gl={{ antialias: !light, alpha: true, powerPreference: "high-performance" }}
    >
      <Lights />
      <Suspense fallback={null}>
        <Whale size={light ? 4: 3} />
      </Suspense>
      {!light && (
        <Suspense fallback={null}>
          <Orca />
        </Suspense>
      )}
      <ScrollLoop light={light} />
    </Canvas>
  );
}

useGLTF.preload(WHALE);
useGLTF.preload(ORCA);
