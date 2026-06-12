"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  ContactShadows,
  MeshReflectorMaterial,
  Sparkles,
  OrbitControls,
} from "@react-three/drei";
import { Suspense, useRef, useMemo } from "react";
import { useReducedMotion } from "framer-motion";

const NAVY = "#0a0a8c";
const NAVY_DEEP = "#00006b";
const ECO = "#32cc32";

// Reusable glass material props — bright, crisp lab glass that reads
// clearly against the dark hero (high clearcoat + subtle blue tint).
const glass = {
  transmission: 0.96,
  thickness: 0.5,
  roughness: 0.04,
  ior: 1.5,
  metalness: 0,
  clearcoat: 1,
  clearcoatRoughness: 0.08,
  color: "#eaf0ff",
  emissive: "#9fb4ff",
  emissiveIntensity: 0.06,
  transparent: true,
  opacity: 0.5,
};

function Liquid({ color }) {
  return (
    <meshStandardMaterial
      color={color}
      emissive={color}
      emissiveIntensity={0.25}
      metalness={0.1}
      roughness={0.25}
      transparent
      opacity={0.95}
    />
  );
}

// Tiny bubbles rising inside a flask.
function Bubbles({ reduce, color = ECO }) {
  const group = useRef();
  const seeds = useMemo(
    () => Array.from({ length: 7 }, (_, i) => ({
      x: (i % 3 - 1) * 0.12,
      z: ((i % 2) - 0.5) * 0.18,
      phase: i * 0.5,
      r: 0.025 + (i % 3) * 0.012,
    })),
    []
  );
  useFrame((state) => {
    if (reduce || !group.current) return;
    const t = state.clock.elapsedTime;
    group.current.children.forEach((m, i) => {
      const s = seeds[i];
      const y = ((t * 0.4 + s.phase) % 1); // 0..1 loop
      m.position.y = -0.95 + y * 0.45;
      m.scale.setScalar(1 - y * 0.4);
    });
  });
  return (
    <group ref={group}>
      {seeds.map((s, i) => (
        <mesh key={i} position={[s.x, -0.9, s.z]}>
          <sphereGeometry args={[s.r, 12, 12]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} transparent opacity={0.8} />
        </mesh>
      ))}
    </group>
  );
}

// Erlenmeyer flask — the centerpiece, with green liquid + bubbles.
function Erlenmeyer({ reduce }) {
  return (
    <group position={[0, -0.05, 0]}>
      {/* conical body */}
      <mesh castShadow>
        <cylinderGeometry args={[0.22, 0.62, 1.0, 48, 1, true]} />
        <meshPhysicalMaterial {...glass} side={2} />
      </mesh>
      {/* neck */}
      <mesh position={[0, 0.66, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.16, 0.34, 32, 1, true]} />
        <meshPhysicalMaterial {...glass} side={2} />
      </mesh>
      {/* lip */}
      <mesh position={[0, 0.84, 0]}>
        <torusGeometry args={[0.16, 0.025, 12, 32]} />
        <meshPhysicalMaterial {...glass} />
      </mesh>
      {/* liquid */}
      <mesh position={[0, -0.22, 0]}>
        <cylinderGeometry args={[0.34, 0.55, 0.5, 48]} />
        <Liquid color={ECO} />
      </mesh>
      <Bubbles reduce={reduce} color={ECO} />
    </group>
  );
}

function Beaker() {
  return (
    <group position={[-1.45, -0.32, 0.25]} rotation={[0, 0.3, 0]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.4, 0.4, 0.78, 40, 1, true]} />
        <meshPhysicalMaterial {...glass} side={2} />
      </mesh>
      <mesh position={[0, -0.39, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.02, 40]} />
        <meshPhysicalMaterial {...glass} />
      </mesh>
      {/* spout lip */}
      <mesh position={[0, 0.39, 0]}>
        <torusGeometry args={[0.4, 0.02, 10, 40]} />
        <meshPhysicalMaterial {...glass} />
      </mesh>
      <mesh position={[0, -0.12, 0]}>
        <cylinderGeometry args={[0.37, 0.37, 0.42, 40]} />
        <Liquid color={NAVY} />
      </mesh>
    </group>
  );
}

function TestTube() {
  return (
    <group position={[1.5, -0.2, 0.15]} rotation={[0, 0, 0.18]}>
      <mesh castShadow>
        <capsuleGeometry args={[0.14, 0.8, 8, 24]} />
        <meshPhysicalMaterial {...glass} />
      </mesh>
      <mesh position={[0, -0.18, 0]}>
        <capsuleGeometry args={[0.1, 0.42, 8, 24]} />
        <Liquid color={ECO} />
      </mesh>
      {/* rim */}
      <mesh position={[0, 0.54, 0]}>
        <torusGeometry args={[0.14, 0.02, 10, 28]} />
        <meshPhysicalMaterial {...glass} />
      </mesh>
    </group>
  );
}

// Floating molecule — central atom with bonded atoms.
function Molecule({ reduce }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (!reduce && ref.current) ref.current.rotation.y += delta * 0.5;
  });
  const atoms = useMemo(
    () => [
      { p: [0.42, 0.16, 0.05], c: ECO, r: 0.13 },
      { p: [-0.4, 0.08, 0.22], c: ECO, r: 0.12 },
      { p: [0.08, -0.4, -0.18], c: "#3a3ad1", r: 0.12 },
      { p: [-0.08, 0.42, 0.12], c: "#3a3ad1", r: 0.11 },
    ],
    []
  );
  return (
    <Float speed={reduce ? 0 : 1.6} rotationIntensity={reduce ? 0 : 0.5} floatIntensity={reduce ? 0 : 1}>
      <group ref={ref} position={[0.1, 1.7, 0]} scale={0.85}>
        {/* central atom */}
        <mesh>
          <sphereGeometry args={[0.22, 32, 32]} />
          <meshStandardMaterial color={NAVY} metalness={0.45} roughness={0.18} emissive={NAVY_DEEP} emissiveIntensity={0.35} />
        </mesh>
        {/* satellite atoms */}
        {atoms.map((a, i) => (
          <mesh key={i} position={a.p}>
            <sphereGeometry args={[a.r, 24, 24]} />
            <meshStandardMaterial color={a.c} metalness={0.4} roughness={0.18} emissive={a.c} emissiveIntensity={0.3} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function Podium() {
  return (
    <group position={[0, -0.95, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <cylinderGeometry args={[2.8, 2.8, 0.16, 64]} />
        <MeshReflectorMaterial
          blur={[300, 90]}
          resolution={1024}
          mixBlur={1}
          mixStrength={42}
          roughness={0.6}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.2}
          color="#06062e"
          metalness={0.65}
        />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.8, 0.05, 16, 90]} />
        <meshStandardMaterial color={ECO} emissive={ECO} emissiveIntensity={0.45} metalness={0.4} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Scene({ reduce }) {
  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 7, 5]} intensity={2.2} castShadow />
      {/* front key light so the glassware reads clearly */}
      <spotLight position={[0, 4, 8]} angle={0.6} penumbra={0.8} intensity={2.4} color="#ffffff" />
      <pointLight position={[-5, 2, -1]} intensity={2} color={ECO} />
      <pointLight position={[5, 1, 3]} intensity={1.4} color="#5a7bff" />
      {/* rim light behind to outline the glass */}
      <pointLight position={[0, 2, -5]} intensity={2} color="#ffffff" />

      <group position={[0, -0.1, 0]}>
        <Erlenmeyer reduce={reduce} />
        <Beaker />
        <TestTube />
        <Molecule reduce={reduce} />
        <Podium />
      </group>

      <Sparkles count={36} scale={[7, 5, 7]} size={2.4} speed={reduce ? 0 : 0.35} color={ECO} opacity={0.5} />
      <ContactShadows position={[0, -0.86, 0]} opacity={0.45} scale={9} blur={2.6} far={4} color="#000022" />
      <Environment preset="studio" environmentIntensity={1.1} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={!reduce}
        autoRotateSpeed={0.6}
        minPolarAngle={Math.PI / 2.6}
        maxPolarAngle={Math.PI / 1.95}
      />
    </>
  );
}

export default function HeroScene() {
  const reduce = useReducedMotion();
  return (
    <Canvas
      shadows
      dpr={[1, 1.8]}
      camera={{ position: [0, 0.8, 7.2], fov: 44 }}
      gl={{ antialias: true, alpha: true }}
      className="!touch-none"
    >
      <Suspense fallback={null}>
        <Scene reduce={reduce} />
      </Suspense>
    </Canvas>
  );
}
