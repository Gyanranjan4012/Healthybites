import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stage, Dodecahedron, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { Download, Share2 } from 'lucide-react';

function Starfield() {
  const ref = useRef();
  const sphere = useMemo(() => {
    const positions = new Float32Array(500 * 3);
    for (let i = 0; i < 500 * 3; i++) {
        // Random spherical distribution
        const theta = Math.random() * 2 * Math.PI;
        const phi = Math.acos((Math.random() * 2) - 1);
        const r = 5 + Math.random() * 5;
        positions[i] = r * Math.sin(phi) * Math.cos(theta);
        positions[i+1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i+2] = r * Math.cos(phi);
        i += 2;
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial transparent color="#7b61ff" size={0.05} sizeAttenuation={true} depthWrite={false} />
      </Points>
    </group>
  );
}

function FloatingModel({ materialType }) {
  const modelRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Anti-gravity floating effect
    modelRef.current.position.y = Math.sin(t * 1.5) * 0.2;
    modelRef.current.rotation.y += 0.01;
    modelRef.current.rotation.x = Math.sin(t * 0.5) * 0.1;
  });

  // Decide material based on inference
  const materialProps = materialType === 'metal' 
    ? { metalness: 0.9, roughness: 0.1, color: '#a0a0b0' }
    : { metalness: 0.1, roughness: 0.8, color: '#f0e6d2' };

  return (
    <Dodecahedron ref={modelRef} args={[1.5, 2]}>
      <meshStandardMaterial {...materialProps} />
    </Dodecahedron>
  );
}

export default function Viewer3D({ modelData, onReset }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="w-full h-full relative flex flex-col"
    >
      <div className="absolute top-6 left-6 z-10">
        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          The Stage
        </h2>
        <p className="text-secondary/80 text-sm">Material: {modelData?.material || 'Unknown'}</p>
      </div>

      <div className="flex-1 w-full relative group">
        <Canvas shadows camera={{ position: [0, 0, 8], fov: 45 }}>
          <color attach="background" args={['#0a0a0f']} />
          <ambientLight intensity={0.4} />
          <Starfield />
          <Stage environment="city" intensity={0.6}>
            <FloatingModel materialType={modelData?.material} />
          </Stage>
          {/* Allow user to pan, zoom, rotate */}
          <OrbitControls 
            makeDefault 
            autoRotate 
            autoRotateSpeed={0.5} 
            enablePan={true}
            enableZoom={true}
            minDistance={3}
            maxDistance={12}
          />
        </Canvas>

        {/* Overlay Tools */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-10 glass-panel px-6 py-3">
          <button 
            className="flex items-center gap-2 px-4 py-2 text-white hover:text-primary transition-colors cursor-pointer"
            onClick={() => alert("Simulating export to GLB...")}
          >
            <Download size={20} />
            <span>Export GLB</span>
          </button>
          <div className="w-px h-6 bg-white/20"></div>
          <button className="flex items-center gap-2 px-4 py-2 text-white hover:text-secondary transition-colors cursor-pointer">
            <Share2 size={20} />
            <span>Share</span>
          </button>
        </div>
      </div>

      <button 
        onClick={onReset}
        className="absolute top-6 right-6 z-10 text-sm text-gray-400 hover:text-white transition-colors"
      >
        Start Over
      </button>
    </motion.div>
  );
}
