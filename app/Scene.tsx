"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

import { coords, scenes, vertexShader, fragmentShader } from "./field";
function Field({ degrade }: { degrade: () => void }) {
  const cloud =
    useRef<THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>>(null);
  const sample = useRef({ seconds: 0, frames: 0, slow: 0, level: 0 });
  const [initialUniforms] = useState(() => ({
    time: { value: 0 },
    mode: { value: 0 },
    tint: { value: new THREE.Color() },
  }));
  useFrame(({ viewport }, delta) => {
    const obj = cloud.current;
    if (!obj) return;
    const s = sample.current,
      root = document.documentElement;
    const [mode, color] = scenes[root.dataset.scene || "home"] || scenes.home;
    const { uniforms } = obj.material;
    uniforms.time.value += Math.min(delta, 0.1);
    uniforms.mode.value = mode;
    uniforms.tint.value.set(color);
    obj.position.x = viewport.width * 0.245;
    obj.scale.setScalar(Math.min(viewport.width * 0.2, viewport.height * 0.35));
    obj.geometry.setDrawRange(0, s.level >= 2 ? 1800 : 6000);
    if (delta > 0.5) return;
    s.frames++;
    s.seconds += delta;
    if (s.seconds >= 2) {
      s.slow = s.frames / s.seconds < 36 ? s.slow + 1 : 0;
      if (s.slow >= 2 && s.level < 3) {
        s.level++;
        s.slow = 0;
        if (s.level === 1) degrade();
      }
      root.dataset.quality = "WebGL " + (3 - s.level);
      root.classList.toggle("low", s.level === 3);
      s.frames = s.seconds = 0;
    }
  });
  return (
    <points ref={cloud} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[coords, 3]} />
      </bufferGeometry>
      <shaderMaterial
        transparent
        depthWrite={false}
        uniforms={initialUniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </points>
  );
}
export default function Scene() {
  const [dpr, setDpr] = useState(Math.min(1.5, window.devicePixelRatio));
  const [paused, pause] = useState(false);
  const [lost, lose] = useState(false);
  useEffect(() => {
    const visibility = () => pause(document.hidden);
    document.addEventListener("visibilitychange", visibility);
    return () => document.removeEventListener("visibilitychange", visibility);
  }, []);
  if (lost) return null;
  return (
    <Canvas
      style={{ pointerEvents: "none" }}
      dpr={dpr}
      frameloop={paused ? "never" : "always"}
      gl={{ antialias: false, alpha: true }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", () => lose(true), {
          once: true,
        });
      }}
    >
      <Float speed={1.3} rotationIntensity={0.35}>
        <Field degrade={() => setDpr(0.8)} />
      </Float>
    </Canvas>
  );
}
