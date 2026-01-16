'use client';

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

function TeethModel({ ...props }) {
  const group = useRef<THREE.Group>(null);
  const { nodes, materials } = useGLTF('/teeth.glb');

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime / 2) * 0.2;
    }
  });

  return (
    <group ref={group} {...props} dispose={null} scale={[0.5, 0.5, 0.5]}>
      <mesh
        castShadow
        receiveShadow
        geometry={(nodes.Teeth as THREE.Mesh).geometry}
        material={materials.TeethMaterial}
        position={[0, 0, 0]}
      />
    </group>
  );
}

function TeethScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      shadows
      className="w-full h-full"
    >
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
      <pointLight position={[-10, -10, -10]} />
      <TeethModel />
      <Environment preset="city" />
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  );
}

export default function Teeth3D() {
  return (
    <div className="w-full h-64 md:h-96 rounded-3xl overflow-hidden shadow-2xl">
      <TeethScene />
    </div>
  );
}