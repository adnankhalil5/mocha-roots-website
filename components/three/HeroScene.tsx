"use client";

import { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Environment,
  Float,
  PerspectiveCamera,
  Preload,
} from "@react-three/drei";
import { BeanGroup } from "./CoffeeBean";
import { ParticleField, DustParticles } from "./ParticleField";

function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={50} />

      <ambientLight intensity={0.6} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1.2}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-5, 5, -5]} intensity={0.4} color="#C69C6D" />
      <pointLight position={[0, -5, 0]} intensity={0.4} color="#8B4513" />

      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <BeanGroup count={15} spread={12} />
      </Float>

      <ParticleField count={300} spread={18} color="#8B4513" opacity={0.3} />
      <DustParticles count={100} spread={12} />

      <Environment preset="studio" />
    </>
  );
}

interface HeroSceneProps {
  className?: string;
}

export default function HeroScene({ className = "" }: HeroSceneProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!mounted) return null;

  return (
    <div className={`absolute inset-0 z-0 ${className}`}>
      <Canvas
        shadows
        dpr={isMobile ? 1 : 1.5}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <Scene />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
