"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { Suspense } from "react";
import * as THREE from "three";

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "radial-gradient(circle at left, rgba(255, 255, 255, 0.3), black 70%)",
      }}
    >
      <Suspense fallback={null}>
        {/* Space Background */}
        <Stars radius={100} depth={50} count={5000} factor={4} fade />

        {/* Strong Sunlight from the Left */}
        <directionalLight
          position={[-5, 2, 2]} // Sunlight coming from the left
          intensity={5} // Strong light
          color={"#ffcc66"} // Warm sunlight color
        />

        {/* Soft Ambient Glow for Depth */}
        <ambientLight intensity={0.2} color={"#444"} />

        {/* Light Atmospheric Depth Effect */}
        <fog attach="fog" args={["#000", 5, 15]} />

        {/* Camera Controls */}
        <OrbitControls />
      </Suspense>
    </Canvas>
  );
}
