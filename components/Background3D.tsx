"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer, Bloom, Noise } from "@react-three/postprocessing";
import { Environment, Float, MeshTransmissionMaterial } from "@react-three/drei";

// Constants
const SHARD_COUNT = 400; // Number of shards
const PYRAMID_SIZE = 4;
const CHAOS_RADIUS = 15;
const CYBER_BLUE = "#8080FF";

interface ShardsProps {
    mouse: React.MutableRefObject<{ x: number; y: number; speed: number }>;
}

function Shards({ mouse }: ShardsProps) {
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const [clicked, setClicked] = useState(false);

    // Initialize positions
    const { pyramidPositions, randomOffsets, rotations, scales } = useMemo(() => {
        const pyrPos = new Float32Array(SHARD_COUNT * 3);
        const randOff = new Float32Array(SHARD_COUNT * 3);
        const rot = new Float32Array(SHARD_COUNT * 3);
        const sca = new Float32Array(SHARD_COUNT);

        for (let i = 0; i < SHARD_COUNT; i++) {
            // PYRAMID FORMATION LOGIC
            // We distribute points on 4 faces of a pyramid
            const face = Math.floor(Math.random() * 4);
            // Barycentric coordinates for triangle
            let r1 = Math.random();
            let r2 = Math.random();
            if (r1 + r2 > 1) { r1 = 1 - r1; r2 = 1 - r2; }

            const h = PYRAMID_SIZE; // Height
            const w = PYRAMID_SIZE; // Base width

            let x = 0, y = 0, z = 0;

            // Simple Pyramid approximation: 
            // Apex at (0, h/2, 0), Base corners at (+-w/2, -h/2, +-w/2)
            // Let's generate randomly inside a cone/pyramid volume for volume look
            // Or surface. Let's do surface for "shell"

            // Simplified: random point in base [-w, w] then scale by Y height
            const heightPercent = Math.random(); // 0 (base) to 1 (tip)
            y = (heightPercent - 0.5) * h * 2; // -h to +h
            const layerScale = 1 - heightPercent;
            x = (Math.random() - 0.5) * w * 2 * layerScale;
            z = (Math.random() - 0.5) * w * 2 * layerScale;

            // Store target pyramid position
            pyrPos[i * 3] = x;
            pyrPos[i * 3 + 1] = y;
            pyrPos[i * 3 + 2] = z;

            // Chaos Offsets (velocity vectors effectively)
            randOff[i * 3] = (Math.random() - 0.5) * CHAOS_RADIUS;
            randOff[i * 3 + 1] = (Math.random() - 0.5) * CHAOS_RADIUS;
            randOff[i * 3 + 2] = (Math.random() - 0.5) * CHAOS_RADIUS;

            // Rotations
            rot[i * 3] = Math.random() * Math.PI;
            rot[i * 3 + 1] = Math.random() * Math.PI;
            rot[i * 3 + 2] = Math.random() * Math.PI;

            // Scales (Shards are irregular)
            sca[i] = Math.random() * 0.4 + 0.1;
        }
        return { pyramidPositions: pyrPos, randomOffsets: randOff, rotations: rot, scales: sca };
    }, []);

    // Animation State
    // We need to store current positions to interpolate smoothly
    const currentPositions = useMemo(() => new Float32Array(SHARD_COUNT * 3), []);

    // We initialize current positions to pyramid positions
    useMemo(() => {
        for (let i = 0; i < SHARD_COUNT * 3; i++) currentPositions[i] = pyramidPositions[i];
    }, [pyramidPositions, currentPositions]);

    useFrame((state, delta) => {
        if (!meshRef.current) return;

        const time = state.clock.getElapsedTime();
        const dummy = new THREE.Object3D();

        // Calculate "Entropy" based on mouse speed
        // mouse.current.speed decays slowly if not moving
        mouse.current.speed = THREE.MathUtils.lerp(mouse.current.speed, 0, 0.05);

        // Chaos factor: 0 = Order (Pyramid), 1 = Chaos
        // The faster the mouse, the more chaos.
        const chaos = Math.min(mouse.current.speed * 8.0, 1.2);

        // Rotation of the entire group (slow spin)
        meshRef.current.rotation.y += delta * 0.1;

        for (let i = 0; i < SHARD_COUNT; i++) {
            const i3 = i * 3;

            // Target Position Logic
            // P_target = P_pyramid + (ChaosVector * ChaosStrength)
            const tx = pyramidPositions[i3] + randomOffsets[i3] * chaos;
            const ty = pyramidPositions[i3 + 1] + randomOffsets[i3 + 1] * chaos;
            const tz = pyramidPositions[i3 + 2] + randomOffsets[i3 + 2] * chaos;

            // Interpolate current position towards target
            // If clicked (Phase Shift), we freeze or explode? 
            // User said: "Lose gravity, freeze, pulse". 
            // Let's stop position updates if clicked, but pulse scale/rotn.

            if (!clicked) {
                currentPositions[i3] = THREE.MathUtils.lerp(currentPositions[i3], tx, 0.03); // Smooth lerp
                currentPositions[i3 + 1] = THREE.MathUtils.lerp(currentPositions[i3 + 1], ty, 0.03);
                currentPositions[i3 + 2] = THREE.MathUtils.lerp(currentPositions[i3 + 2], tz, 0.03);
            }

            // Apply Phase Shift Pulse (Wireframe reveal effect handled in material or via scale glitch)
            const pulse = clicked ? Math.sin(time * 10 + i) * 0.2 + 1.0 : 1.0;

            dummy.position.set(
                currentPositions[i3],
                currentPositions[i3 + 1] + (clicked ? Math.sin(time * 2 + i) * 0.5 : 0), // Gentle levitation when frozen
                currentPositions[i3 + 2]
            );

            // Rotate individual shards
            dummy.rotation.set(
                rotations[i3] + time * (chaos + 0.1),
                rotations[i3 + 1] + time * (chaos + 0.1),
                rotations[i3 + 2]
            );

            const scale = scales[i] * pulse;
            dummy.scale.set(scale, scale, scale);

            dummy.updateMatrix();
            meshRef.current.setMatrixAt(i, dummy.matrix);
        }
        meshRef.current.instanceMatrix.needsUpdate = true;
    });

    // Handle click reset
    useEffect(() => {
        if (clicked) {
            const timer = setTimeout(() => setClicked(false), 2000); // 2 seconds phase shift
            return () => clearTimeout(timer);
        }
    }, [clicked]);

    // Global click listener
    useEffect(() => {
        const handleClick = () => {
            setClicked(true);
        };
        window.addEventListener('mousedown', handleClick);
        return () => window.removeEventListener('mousedown', handleClick);
    }, []);

    return (
        <instancedMesh
            ref={meshRef}
            args={[undefined, undefined, SHARD_COUNT]}
        >
            <octahedronGeometry args={[1, 0]} /> {/* Diamond/Shard shape */}

            {/* 
         We toggle between two materials using the `groups` or just re-rendering? 
         InstancedMesh makes material switching per-instance hard without custom shader.
         However, for "Phase Shift", we can globally switch the material roughly by 
         changing properties.
      */}

            {/* High Quality Glass Material */}
            <MeshTransmissionMaterial
                resolution={512}
                distortion={0.5}
                color={clicked ? "#FFFFFF" : CYBER_BLUE} // White flash on click
                thickness={1.5}
                anisotropy={1}
                chromaticAberration={0.5}
                wireframe={clicked} // The requirement: change to wireframe
                roughness={0.2}
                clearcoat={1}
                attenuationDistance={5}
                attenuationColor={CYBER_BLUE}
                background={new THREE.Color("#0B1015")}
            />
        </instancedMesh>
    );
}

export default function Background3D() {
    const mouse = useRef({ x: 0, y: 0, speed: 0 });
    const prevMouse = useRef({ x: 0, y: 0, time: 0 });

    const handleMouseMove = (event: MouseEvent) => {
        const now = performance.now();
        const dt = Math.max(1, now - prevMouse.current.time);

        const x = (event.clientX / window.innerWidth) * 2 - 1;
        const y = -(event.clientY / window.innerHeight) * 2 + 1;

        // Calculate speed
        const dx = x - prevMouse.current.x;
        const dy = y - prevMouse.current.y;
        const speed = Math.sqrt(dx * dx + dy * dy) / dt * 1000; // Normalized speed

        mouse.current.x = x;
        mouse.current.y = y;
        mouse.current.speed = Math.min(speed, 5); // Cap speed

        prevMouse.current = { x, y, time: now };
    };

    useEffect(() => {
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div className="fixed inset-0 z-[-1] bg-[#0B1015]">
            <Canvas
                camera={{ position: [0, 0, 15], fov: 35 }}
                gl={{ antialias: true, alpha: false }}
                dpr={[1, 2]}
            >
                <color attach="background" args={["#0B1015"]} />

                {/* Environment map for glass reflections */}
                <Environment preset="city" />

                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={2} color={CYBER_BLUE} />

                <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                    <Shards mouse={mouse} />
                </Float>

                <EffectComposer multisampling={0}>
                    {/* Subtle bloom for the "Glowing" pyramid feel */}
                    <Bloom luminanceThreshold={0.8} luminanceSmoothing={0.5} intensity={0.8} />
                    {/* Noise for "Film" look */}
                    <Noise opacity={0.05} />
                </EffectComposer>

                <fog attach="fog" args={['#0B1015', 5, 30]} />
            </Canvas>
        </div>
    );
}
