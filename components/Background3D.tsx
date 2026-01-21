"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function NeuralNetwork() {
    const ref = useRef<THREE.Points>(null!);
    const { viewport, mouse } = useThree();

    // Create particles
    const count = 200;
    const positions = useMemo(() => {
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 20; // x
            positions[i * 3 + 1] = (Math.random() - 0.5) * 20; // y
            positions[i * 3 + 2] = (Math.random() - 0.5) * 20; // z
        }
        return positions;
    }, [count]);

    useFrame((state, delta) => {
        if (!ref.current) return;

        // Rotate the entire cloud slowly
        ref.current.rotation.x -= delta / 15;
        ref.current.rotation.y -= delta / 20;

        // Mouse interaction (parallax)
        // We lerp the rotation based on mouse position
        const x = (mouse.x * viewport.width) / 50;
        const y = (mouse.y * viewport.height) / 50;

        ref.current.position.x += (x - ref.current.position.x) * 0.05;
        ref.current.position.y += (y - ref.current.position.y) * 0.05;
    });

    // Click interaction state
    const targetScale = useRef(1);
    useFrame((state) => {
        // Pulse effect logic could go here, or simpler:
        // scaling the points up/down on click is tricky with basic Points.
        // Let's rely on the global Canvas pointer events for the click shockwave if feasible,
        // or just keep it subtle.

        // Let's make them breathe
        const t = state.clock.getElapsedTime();
        ref.current.rotation.z = Math.cos(t / 10) / 10;
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color="#00E5FF" // Cyan to match Clinical theme
                    size={0.15}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.4}
                />
            </Points>
        </group>
    );
}

// Click and Shockwave effect
function Shockwave() {
    const { viewport } = useThree();
    const planeRef = useRef<THREE.Mesh>(null!);

    // We can use a shader material or a simple expanding ring
    // For simplicity and performance: A simple ring that expands on click

    // Actually, let's keep it simple first:
    // Just the particles reacting is often cleaner.
    // Implementing a full shader shockwave might be overkill and error-prone without testing.
    // Let's stick to the high-quality NeuralNetwork for now.
    return null;
}

export function Background3D() {
    return (
        <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-60">
            <Canvas
                camera={{ position: [0, 0, 10], fov: 60 }}
                dpr={[1, 2]} // Optimize pixel ratio
                gl={{ antialias: true, alpha: true }}
            >
                <NeuralNetwork />
            </Canvas>
        </div>
    );
}
