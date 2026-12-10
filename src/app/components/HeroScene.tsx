
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  ContactShadows,
} from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function FloatingSculpture() {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!mesh.current) return;

    mesh.current.rotation.y += delta * 0.22;
    mesh.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
  });

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.35}
      floatIntensity={0.6}
    >
      <mesh ref={mesh}>
        <torusKnotGeometry args={[1, 0.3, 180, 24, 2, 3]} />

        <meshPhysicalMaterial
          color="#bca2ff"
          metalness={1}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.05}
          iridescence={1}
          iridescenceIOR={1.8}
          iridescenceThicknessRange={[100, 600]}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.8} />

      <directionalLight
        position={[4, 5, 5]}
        intensity={3}
      />

      <pointLight
        position={[-4, -2, 2]}
        intensity={25}
        color="#9b5cff"
      />

      <pointLight
        position={[3, 2, -3]}
        intensity={20}
        color="#00d9ff"
      />

      <FloatingSculpture />

      <ContactShadows
        position={[0, -2, 0]}
        opacity={0.25}
        scale={5}
        blur={2}
      />

      <Environment preset="studio" />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="three-scene">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "default",
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
