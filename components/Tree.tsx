import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { TreeConfig, MaterialType } from '../types';
import { THEME } from '../constants';

interface TreeProps {
  config: TreeConfig;
  isTreeShape: boolean;
}

// --- Materials (Optimized & Matching Image) ---
const goldMaterial = new THREE.MeshStandardMaterial({
  color: THEME.colors.gold,
  metalness: 0.9,
  roughness: 0.1, // Very shiny
  emissive: THEME.colors.goldDark,
  emissiveIntensity: 0.1,
  envMapIntensity: 2,
});

const emeraldMaterial = new THREE.MeshStandardMaterial({
  color: '#004225', // Deeper British Racing Green
  metalness: 0.5,
  roughness: 0.2, // Slightly glossy plastic/metal look
  emissive: '#001a05',
  emissiveIntensity: 0.1,
  envMapIntensity: 1.5,
});

const silverMaterial = new THREE.MeshStandardMaterial({
  color: '#F5F5F5', // White/Silver
  metalness: 0.9,
  roughness: 0.1,
  emissive: '#FFFFFF',
  emissiveIntensity: 0.3, // Glowing white highlights
  envMapIntensity: 2,
});

const starMaterial = new THREE.MeshStandardMaterial({
  color: '#FFFACD', // LemonChiffon / Light Gold Star
  metalness: 1,
  roughness: 0,
  emissive: '#FFD700',
  emissiveIntensity: 0.8,
});

// --- Geometries ---
const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
const starGeometry = new THREE.OctahedronGeometry(1.5, 0); // Geometric Star

export const ArixTree: React.FC<TreeProps> = ({ config, isTreeShape }) => {
  const groupRef = useRef<THREE.Group>(null);
  const starRef = useRef<THREE.Mesh>(null);
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  // Procedurally generate Dual Positions
  const particles = useMemo(() => {
    const items = [];
    const { height, radius, spiralCount, density } = config;
    
    for (let i = 0; i < density; i++) {
      // 1. Tree Position
      const t = i / density; 
      const angle = t * Math.PI * 2 * spiralCount;
      const currentRadius = radius * (1 - t); // Linear cone for box pile look
      
      // Add noise to radius to make it look like a piled stack
      const radiusNoise = (Math.random() - 0.5) * 0.5;
      const finalRadius = Math.max(0, currentRadius + radiusNoise);

      const tx = Math.cos(angle) * finalRadius;
      const ty = t * height - (height / 2);
      const tz = Math.sin(angle) * finalRadius;
      
      const treePos = new THREE.Vector3(tx, ty, tz);

      // 2. Scatter Position
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const r = 10 + Math.random() * 8; 
      const sx = r * Math.sin(phi) * Math.cos(theta);
      const sy = r * Math.sin(phi) * Math.sin(theta);
      const sz = r * Math.cos(phi);
      const scatterPos = new THREE.Vector3(sx, sy, sz);

      // 3. Attributes
      // Determine material type based on image frequency
      const rand = Math.random();
      let type = MaterialType.GOLD;
      if (rand > 0.55) type = MaterialType.EMERALD; // ~35% Green
      if (rand > 0.9) type = MaterialType.PEARL;   // ~10% Silver/White

      // Random initial rotation for tumbled look
      const initialRotation = new THREE.Euler(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );

      // Random scale for variety
      const scale = 0.5 + Math.random() * 0.4;

      items.push({ 
        treePos, 
        scatterPos, 
        scale, 
        type, 
        initialRotation,
        id: i,
        lerpSpeed: 0.02 + Math.random() * 0.03 
      });
    }
    return items;
  }, [config]);

  // Animation Loop
  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Rotate group
    if (groupRef.current) {
      const rotationSpeed = isTreeShape ? 0.05 : 0.02;
      groupRef.current.rotation.y += rotationSpeed * state.clock.getDelta();
    }

    // Animate Star
    if (starRef.current) {
        starRef.current.rotation.y = time * 0.5;
        starRef.current.rotation.z = Math.sin(time) * 0.2;
        starRef.current.position.y = (config.height / 2 + 1) + Math.sin(time * 2) * 0.1; // Bobbing
    }

    // Update Particles
    particles.forEach((p, i) => {
      const mesh = meshRefs.current[i];
      if (mesh) {
        const target = isTreeShape ? p.treePos : p.scatterPos;
        mesh.position.lerp(target, p.lerpSpeed);
        
        // Add subtle rotation to cubes
        mesh.rotation.x = p.initialRotation.x + time * 0.1;
        mesh.rotation.y = p.initialRotation.y + time * 0.15;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {/* Top Star */}
      <mesh 
        ref={starRef}
        geometry={starGeometry}
        material={starMaterial}
        position={[0, config.height / 2 + 1, 0]}
      />
      <pointLight position={[0, config.height/2, 0]} intensity={2} color="#FFD700" distance={8} />

      {/* Cube Particles */}
      {particles.map((p, i) => (
        <mesh 
          key={p.id}
          ref={(el) => (meshRefs.current[i] = el)}
          scale={[p.scale, p.scale, p.scale]}
          geometry={boxGeometry}
          material={
            p.type === MaterialType.GOLD ? goldMaterial : 
            p.type === MaterialType.EMERALD ? emeraldMaterial : 
            silverMaterial
          }
          position={isTreeShape ? p.treePos : p.scatterPos} 
          rotation={p.initialRotation}
        />
      ))}

      {/* Floating Sparkles */}
      <Sparkles 
        count={150} 
        scale={isTreeShape ? [config.radius * 2.5, config.height + 2, config.radius * 2.5] : [20, 20, 20]}
        size={5} 
        speed={0.4} 
        opacity={0.6} 
        color="#FFF" 
      />
      
      {/* Bottom Glow */}
      <spotLight
        position={[0, -config.height/2 - 2, 0]}
        intensity={isTreeShape ? 10 : 2}
        angle={0.8}
        penumbra={0.5}
        color={THEME.colors.gold}
        distance={20}
      />
    </group>
  );
};