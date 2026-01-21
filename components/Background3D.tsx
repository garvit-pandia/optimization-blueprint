"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer, Bloom, Noise, Vignette } from "@react-three/postprocessing";

// Constants
const PARTICLE_COUNT = 4000; // Increased for density
const CONNECT_DISTANCE = 2.5;
const CLICK_BURST_FORCE = 5.0;

interface DNAStrandProps {
    mouse: React.MutableRefObject<{ x: number; y: number }>;
}

function DNAStrand({ mouse }: DNAStrandProps) {
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const [hovered, setHover] = useState(false);
    const [clicked, setClicked] = useState(false);

    // Generate particle positions in a double helix
    const { positions, colors, scales, originalPositions } = useMemo(() => {
        const pos = new Float32Array(PARTICLE_COUNT * 3);
        const col = new Float32Array(PARTICLE_COUNT * 3);
        const sca = new Float32Array(PARTICLE_COUNT);
        const orig = new Float32Array(PARTICLE_COUNT * 3);

        const color1 = new THREE.Color("#00E5FF"); // Neon Green/Cyan
        const color2 = new THREE.Color("#8080FF"); // Cyber Blue

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            // Helix Math
            const t = (i / PARTICLE_COUNT) * Math.PI * 20; // Twists
            const radius = 5 + Math.random() * 2; // Tube radius
            const offset = (i % 2 === 0 ? 0 : Math.PI); // Double strands

            // Add some random scatter for "broken/organic" look
            const scatterX = (Math.random() - 0.5) * 2;
            const scatterY = (Math.random() - 0.5) * 50; // Long vertical spread
            const scatterZ = (Math.random() - 0.5) * 2;

            let x = Math.cos(t + offset) * radius + scatterX;
            let y = (i / PARTICLE_COUNT) * 60 - 30 + scatterY; // Spread vertically
            let z = Math.sin(t + offset) * radius + scatterZ;

            // Fill arrays
            pos[i * 3] = x;
            pos[i * 3 + 1] = y;
            pos[i * 3 + 2] = z;

            orig[i * 3] = x;
            orig[i * 3 + 1] = y;
            orig[i * 3 + 2] = z;

            // Colors
            const mixedColor = color1.clone().lerp(color2, Math.random());
            col[i * 3] = mixedColor.r;
            col[i * 3 + 1] = mixedColor.g;
            col[i * 3 + 2] = mixedColor.b;

            // Scale
            sca[i] = Math.random() * 0.15 + 0.05;
        }

        return { positions: pos, colors: col, scales: sca, originalPositions: orig };
    }, []);

    // Update loop
    useFrame((state, delta) => {
        if (!meshRef.current) return;

        const time = state.clock.getElapsedTime();
        const dummy = new THREE.Object3D();
        const color = new THREE.Color();

        // Mouse Interaction Math
        // Convert mouse (-1 to 1) to rotation influence
        const targetRotationY = mouse.current.x * 0.5;
        const targetRotationX = mouse.current.y * 0.5;

        // Smoothly rotate the whole group
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotationY + time * 0.05, 0.05); // Continuous slow spin + mouse
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotationX, 0.05);

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const i3 = i * 3;
            let x = originalPositions[i3];
            let y = originalPositions[i3 + 1];
            let z = originalPositions[i3 + 2];

            // "Breathing" / Pulsing animation
            const pulse = Math.sin(time * 2 + y * 0.5) * 0.5 + 1;

            // Helix twist animation
            // We modify the position slightly based on time to make it feel "alive"
            const twistOffset = Math.sin(time * 0.5 + y * 0.2) * 2;

            let newX = x + Math.cos(time + y) * 0.2;
            let newZ = z + Math.sin(time + y) * 0.2;

            // Click Burst Effect
            // If clicked, expand points outward from center
            if (clicked) {
                const dist = Math.sqrt(x * x + z * z);
                const dirX = x / dist;
                const dirZ = z / dist;
                newX += dirX * CLICK_BURST_FORCE;
                newZ += dirZ * CLICK_BURST_FORCE;
                // y += (Math.random() - 0.5) * CLICK_BURST_FORCE; // Vertical scatter
            }

            dummy.position.set(newX, y + Math.sin(time + x) * 1, newZ);

            // Scale pulse
            const scale = scales[i] * pulse * (clicked ? 2.5 : 1);
            dummy.scale.set(scale, scale, scale);

            dummy.updateMatrix();
            meshRef.current.setMatrixAt(i, dummy.matrix);

            // Color update (optional, e.g. flash white on click)
            // meshRef.current.setColorAt(i, ...)
        }
        meshRef.current.instanceMatrix.needsUpdate = true;
    });

    // Handle click reset
    useEffect(() => {
        if (clicked) {
            const timer = setTimeout(() => setClicked(false), 200); // Burst duration
            return () => clearTimeout(timer);
        }
    }, [clicked]);

    // Window click listener
    useEffect(() => {
        const handleClick = () => {
            setClicked(true);
        };
        window.addEventListener('mousedown', handleClick); // Global click
        return () => window.removeEventListener('mousedown', handleClick);
    }, []);

    return (
        <instancedMesh
            ref={meshRef}
            args={[undefined, undefined, PARTICLE_COUNT]}
        >
            <icosahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
                color="#F0F4F8"
                emissive="#00E5FF"
                emissiveIntensity={0.5}
                roughness={0.1}
                metalness={0.8}
                wireframe={false}
            />
        </instancedMesh>
    );
}

export default function Background3D() {
    const mouse = useRef({ x: 0, y: 0 });

    const handleMouseMove = (event: MouseEvent) => {
        mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    useEffect(() => {
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div className="fixed inset-0 z-[-1] bg-[#0B1015]">
            <Canvas
                camera={{ position: [0, 0, 30], fov: 45 }}
                gl={{ antialias: true, alpha: false }}
                dpr={[1, 2]} // Optimize for high DPI
            >
                <color attach="background" args={["#0B1015"]} />

                {/* Cinematic Lighting */}
                <ambientLight intensity={0.2} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#00E5FF" />
                <pointLight position={[-10, -10, -10]} intensity={1.5} color="#8080FF" />

                <DNAStrand mouse={mouse} />

                {/* Post Processing for "Glow" and "Cinematic" feel */}
                <EffectComposer multisampling={0}>
                    <Bloom luminanceThreshold={0.5} luminanceSmoothing={0.9} height={300} intensity={0.5} />
                    <Noise opacity={0.05} />
                    <Vignette eskil={false} offset={0.1} darkness={0.8} />
                </EffectComposer>

                <fog attach="fog" args={['#0B1015', 20, 90]} />
            </Canvas>
        </div>
    );
}
