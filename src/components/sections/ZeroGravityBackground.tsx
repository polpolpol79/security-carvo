import { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Instance, Instances } from '@react-three/drei';
import * as THREE from 'three';

const hexGeometry = new THREE.CylinderGeometry(1, 1, 0.2, 6);
const nodeGeometry = new THREE.IcosahedronGeometry(0.5, 0);

function FloatingShapes({ count = 30 }) {
    // Random positions for shapes
    const shapes = useMemo(() => {
        return new Array(count).fill(0).map(() => ({
            position: [
                (Math.random() - 0.5) * 30, // x
                (Math.random() - 0.5) * 20, // y
                (Math.random() - 0.5) * 10 - 5  // z (keep them mostly behind)
            ] as [number, number, number],
            rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0] as [number, number, number],
            scale: 0.5 + Math.random() * 0.5,
            speed: 0.5 + Math.random()
        }));
    }, [count]);

    return (
        <>
            <Instances range={count} geometry={hexGeometry}>
                <meshStandardMaterial
                    color="#3b82f6"
                    emissive="#3b82f6"
                    emissiveIntensity={0.5}
                    transparent
                    opacity={0.15}
                    wireframe
                />
                {shapes.map((shape, i) => (
                    <Float key={i} speed={shape.speed} rotationIntensity={1} floatIntensity={2} floatingRange={[-2, 2]}>
                        <Instance position={shape.position} rotation={shape.rotation} scale={shape.scale} />
                    </Float>
                ))}
            </Instances>

            <Instances range={count} geometry={nodeGeometry}>
                <meshStandardMaterial
                    color="#00ffff"
                    emissive="#00ffff"
                    emissiveIntensity={0.8}
                    transparent
                    opacity={0.2}
                    wireframe
                />
                {shapes.map((shape, i) => (
                    <Float key={`node-${i}`} speed={shape.speed * 1.5} rotationIntensity={2} floatIntensity={1.5} floatingRange={[-1, 1]}>
                        <Instance position={[shape.position[0] + 5, shape.position[1] - 5, shape.position[2]]} scale={shape.scale * 0.3} />
                    </Float>
                ))}
            </Instances>
        </>
    );
}

export function ZeroGravityBackground() {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none">
            {/* Gradient Overlay for "Dark Ocean" feel */}
            <div className="absolute inset-0 bg-gradient-to-b from-cyber-black via-navy-900/80 to-cyber-black z-10"></div>

            <Canvas camera={{ position: [0, 0, 15], fov: 50 }} style={{ position: 'absolute', top: 0, left: 0, zIndex: 0 }}>
                <ambientLight intensity={0.2} />
                <pointLight position={[10, 10, 10]} intensity={0.5} color="#3b82f6" />

                <FloatingShapes count={40} />

                {/* Fog for depth */}
                <fog attach="fog" args={['#05050a', 5, 25]} />
            </Canvas>
        </div>
    );
}
