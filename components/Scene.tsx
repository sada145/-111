import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera, ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import { ArixTree } from './Tree';
import { DEFAULT_TREE_CONFIG, THEME } from '../constants';

interface SceneProps {
  isTreeShape: boolean;
}

export const Scene: React.FC<SceneProps> = ({ isTreeShape }) => {
  return (
    <div className="w-full h-full absolute inset-0 bg-[#010a06]">
      <Canvas dpr={[1, 2]} gl={{ antialias: false, toneMappingExposure: 1.2 }}>
        <PerspectiveCamera makeDefault position={[0, 1, 14]} fov={40} />
        
        <Suspense fallback={null}>
          <Environment preset="city" />
          
          <group position={[0, -1.5, 0]}>
            <ArixTree config={DEFAULT_TREE_CONFIG} isTreeShape={isTreeShape} />
            <ContactShadows opacity={0.8} scale={30} blur={3} far={4} color={THEME.colors.emeraldDark} />
          </group>
          
          {/* Cinematic Lighting Setup */}
          <ambientLight intensity={0.1} color={THEME.colors.emeraldDark} />
          
          {/* Main Key Light (Warm Gold) */}
          <spotLight 
            position={[10, 15, 10]} 
            angle={0.2} 
            penumbra={1} 
            intensity={3} 
            color={THEME.colors.goldLight} 
            castShadow
          />
          
          {/* Rim Light (Cool Emerald) */}
          <spotLight 
            position={[-10, 5, -10]} 
            angle={0.5} 
            intensity={4} 
            color={THEME.colors.emerald} 
          />

          {/* Fill Light (Soft) */}
          <pointLight position={[0, 0, 8]} intensity={0.5} color="#ffffff" />

          {/* Post Processing for the "Resplendent" look */}
          <EffectComposer disableNormalPass>
            <Bloom 
              luminanceThreshold={THEME.bloom.luminanceThreshold} 
              mipmapBlur 
              intensity={THEME.bloom.intensity} 
              radius={0.7}
            />
            <Vignette eskil={false} offset={0.1} darkness={1.2} />
            <Noise opacity={0.03} />
          </EffectComposer>

        </Suspense>
        
        <OrbitControls 
          enablePan={false} 
          minPolarAngle={Math.PI / 3} 
          maxPolarAngle={Math.PI / 1.7}
          minDistance={8}
          maxDistance={25}
          autoRotate={true}
          autoRotateSpeed={isTreeShape ? 0.3 : 0.05} // Slow down rotation when scattered
          enableZoom={true}
        />
      </Canvas>
    </div>
  );
};