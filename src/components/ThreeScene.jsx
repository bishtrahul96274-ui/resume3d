import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';

function RotatingShape() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.7;
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[1.1, 0.35, 180, 16]} />
      <meshStandardMaterial color="#6D5DF6" emissive="#8B5CF6" emissiveIntensity={0.5} roughness={0.2} metalness={0.8} />
    </mesh>
  );
}

export default function ThreeScene() {
  return (
    <div className="h-[320px] w-full rounded-[1.5rem] border border-white/10 bg-slate-950/50">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#6D5DF6" />
        <pointLight position={[-5, -3, 3]} intensity={1.6} color="#8B5CF6" />
        <RotatingShape />
      </Canvas>
    </div>
  );
}
