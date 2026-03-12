"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CoffeeBeanProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  speed?: number;
  color?: string;
}

export function CoffeeBean({
  position,
  rotation = [0, 0, 0],
  scale = 1,
  speed = 1,
  color = "#4A3728",
}: CoffeeBeanProps) {
  const groupRef = useRef<THREE.Group>(null);
  const initialY = position[1];
  const initialX = position[0];
  const floatOffset = useMemo(() => Math.random() * Math.PI * 2, []);
  const rotationSpeed = useMemo(
    () => ({
      x: (Math.random() - 0.5) * 0.2,
      y: (Math.random() - 0.5) * 0.4,
      z: (Math.random() - 0.5) * 0.15,
    }),
    []
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime * speed;

    groupRef.current.position.y = initialY + Math.sin(t + floatOffset) * 0.25;
    groupRef.current.position.x = initialX + Math.sin(t * 0.3 + floatOffset) * 0.1;

    groupRef.current.rotation.x += rotationSpeed.x * 0.008;
    groupRef.current.rotation.y += rotationSpeed.y * 0.008;
    groupRef.current.rotation.z += rotationSpeed.z * 0.008;
  });

  const sphereGeom = useMemo(() => new THREE.SphereGeometry(1, 32, 32), []);

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      <mesh castShadow receiveShadow position={[-0.04, 0, 0]} rotation={[0, 0, 0.02]} scale={[0.32, 0.9, 0.45]}>
        <primitive object={sphereGeom} attach="geometry" />
        <meshStandardMaterial
          color={color}
          roughness={0.9}
          metalness={0.02}
        />
      </mesh>
      
      <mesh castShadow receiveShadow position={[0.04, 0, 0]} rotation={[0, 0, -0.02]} scale={[0.32, 0.9, 0.45]}>
        <primitive object={sphereGeom} attach="geometry" />
        <meshStandardMaterial
          color={color}
          roughness={0.9}
          metalness={0.02}
        />
      </mesh>
    </group>
  );
}

interface BeanGroupProps {
  count?: number;
  spread?: number;
}

export function BeanGroup({ count = 12, spread = 10 }: BeanGroupProps) {
  const beans = useMemo(() => {
    const seed = 42;
    const random = (i: number) => {
      const x = Math.sin(seed + i * 9999) * 10000;
      return x - Math.floor(x);
    };
    
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      position: [
        (random(i * 3) - 0.5) * spread,
        (random(i * 3 + 1) - 0.5) * spread * 0.5,
        (random(i * 3 + 2) - 0.5) * spread * 0.4 - 2,
      ] as [number, number, number],
      rotation: [
        random(i * 7) * Math.PI,
        random(i * 7 + 1) * Math.PI,
        random(i * 7 + 2) * Math.PI * 0.5,
      ] as [number, number, number],
      scale: 0.4 + random(i * 11) * 0.3,
      speed: 0.2 + random(i * 13) * 0.4,
      color: `hsl(${20 + random(i * 17) * 10}, ${40 + random(i * 19) * 20}%, ${12 + random(i * 23) * 12}%)`,
    }));
  }, [count, spread]);

  return (
    <group>
      {beans.map((bean) => (
        <CoffeeBean key={bean.id} {...bean} />
      ))}
    </group>
  );
}
