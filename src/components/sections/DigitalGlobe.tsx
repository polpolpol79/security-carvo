import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Stars } from '@react-three/drei';
import * as THREE from 'three';

interface Particle {
    x: number;
    y: number;
    z: number;
    speed: number;
}

function GlowingEarth() {
    const earthRef = useRef<THREE.Mesh>(null);
    const cloudsRef = useRef<THREE.Mesh>(null);
    const glowRef = useRef<THREE.Mesh>(null);

    useFrame(({ clock }) => {
        const t = clock.getElapsedTime();
        if (earthRef.current) {
            earthRef.current.rotation.y = t * 0.05;
        }
        if (cloudsRef.current) {
            cloudsRef.current.rotation.y = t * 0.07;
        }
        // Breathing effect
        if (glowRef.current) {
            glowRef.current.scale.setScalar(1.2 + Math.sin(t * 2) * 0.02);
        }
    });

    return (
        <group>
            {/* Main Earth Sphere - Precise Silver Emissive */}
            <Sphere ref={earthRef} args={[1, 64, 64]}>
                <meshPhongMaterial
                    color="#0D0D0D"
                    emissive="#D9D6D2"
                    emissiveIntensity={0.05}
                    specular="#D9D6D2"
                    shininess={100}
                />
            </Sphere>

            {/* Wireframe / Grid Layer - Precise Silver */}
            <Sphere args={[1.01, 64, 64]}>
                <meshBasicMaterial color="#D9D6D2" wireframe transparent opacity={0.05} />
            </Sphere>

            {/* Data Clouds / Atmosphere - Neural Purple */}
            <Sphere ref={cloudsRef} args={[1.05, 64, 64]}>
                <meshStandardMaterial
                    color="#9373D9"
                    transparent
                    opacity={0.05}
                    side={THREE.DoubleSide}
                    blending={THREE.AdditiveBlending}
                />
            </Sphere>

            {/* Active Shield Points - Active Lemon */}
            <points>
                <sphereGeometry args={[1.3, 64, 64]} />
                <pointsMaterial color="#93D929" size={0.012} transparent opacity={0.2} blending={THREE.AdditiveBlending} />
            </points>

            {/* Atmospheric Glow - Obsidian Shadow */}
            <mesh ref={glowRef}>
                <sphereGeometry args={[1.2, 32, 32]} />
                <meshBasicMaterial color="#9373D9" transparent opacity={0.02} side={THREE.BackSide} blending={THREE.AdditiveBlending} />
            </mesh>
        </group>
    );
}

function ParticleField() {
    const count = 1500;
    const mesh = useRef<THREE.InstancedMesh>(null);
    const dummy = useMemo(() => new THREE.Object3D(), []);

    const particles = useMemo<Particle[]>(() => {
        const temp: Particle[] = [];
        for (let i = 0; i < count; i++) {
            const r = 1.5 + Math.random() * 2.5;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const x = r * Math.sin(phi) * Math.cos(theta);
            const y = r * Math.sin(phi) * Math.sin(theta);
            const z = r * Math.cos(phi);
            temp.push({ x, y, z, speed: Math.random() * 0.01 });
        }
        return temp;
    }, []);

    useFrame(() => {
        if (!mesh.current) return;
        particles.forEach((particle, i) => {
            const time = Date.now() * 0.0001;

            // Simple orbit logic
            const cosS = Math.cos(particle.speed);
            const sinS = Math.sin(particle.speed);

            const nextX = particle.x * cosS - particle.z * sinS;
            const nextZ = particle.x * sinS + particle.z * cosS;

            particle.x = nextX;
            particle.z = nextZ;

            dummy.position.set(
                particle.x,
                particle.y + Math.sin(time + i) * 0.05,
                particle.z
            );

            dummy.scale.setScalar(Math.random() > 0.98 ? 1.5 : 1);
            dummy.updateMatrix();
            mesh.current!.setMatrixAt(i, dummy.matrix);
        });
        mesh.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
            <dodecahedronGeometry args={[0.015, 0]} />
            <meshBasicMaterial color="#D9D6D2" transparent opacity={0.3} blending={THREE.AdditiveBlending} />
        </instancedMesh>
    );
}

export function DigitalGlobe() {
    return (
        <div className="w-full h-full relative">
            <Canvas camera={{ position: [0, 0, 4], fov: 45 }} fallback={null}>
                <ambientLight intensity={0.2} color="#D9D6D2" />
                <pointLight position={[10, 10, 10]} intensity={1} color="#93D929" />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#9373D9" />

                <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={0.5} />

                <GlowingEarth />
                <ParticleField />

                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    autoRotate
                    autoRotateSpeed={0.3}
                    maxPolarAngle={Math.PI / 1.5}
                    minPolarAngle={Math.PI / 3}
                />
            </Canvas>

            {/* Overlay Vignette - Precise Obsidian */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0D0D0D_90%)] pointer-events-none"></div>
        </div>
    );
}
