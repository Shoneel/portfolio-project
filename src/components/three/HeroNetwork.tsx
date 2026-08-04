/* eslint-disable react/no-unknown-property */
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const ACCENT = "#f5d000";

/**
 * Build a sparse node/edge network on the surface of a sphere. Points are
 * distributed with the Fibonacci lattice for even coverage; edges connect any
 * two nodes closer than `linkDistance`.
 */
function buildNetwork(count: number, radius: number, linkDistance: number) {
  const points: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const ring = Math.sqrt(1 - y * y);
    const theta = golden * i;
    points.push(
      new THREE.Vector3(Math.cos(theta) * ring, y, Math.sin(theta) * ring).multiplyScalar(radius),
    );
  }

  const nodePositions = new Float32Array(points.length * 3);
  points.forEach((p, i) => {
    nodePositions[i * 3] = p.x;
    nodePositions[i * 3 + 1] = p.y;
    nodePositions[i * 3 + 2] = p.z;
  });

  const edges: number[] = [];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      if (points[i].distanceTo(points[j]) < linkDistance) {
        edges.push(points[i].x, points[i].y, points[i].z, points[j].x, points[j].y, points[j].z);
      }
    }
  }

  return { nodePositions, edgePositions: new Float32Array(edges) };
}

function WireframeNetwork() {
  const tiltGroup = useRef<THREE.Group>(null);
  const rotationGroup = useRef<THREE.Group>(null);

  const { icosaEdges, nodesGeometry, linesGeometry } = useMemo(() => {
    const icosaEdges = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.45, 1));

    const { nodePositions, edgePositions } = buildNetwork(30, 2.95, 1.75);
    const nodesGeometry = new THREE.BufferGeometry();
    nodesGeometry.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));
    const linesGeometry = new THREE.BufferGeometry();
    linesGeometry.setAttribute("position", new THREE.BufferAttribute(edgePositions, 3));

    return { icosaEdges, nodesGeometry, linesGeometry };
  }, []);

  // Geometries are created imperatively, so R3F won't auto-dispose them.
  useEffect(
    () => () => {
      icosaEdges.dispose();
      nodesGeometry.dispose();
      linesGeometry.dispose();
    },
    [icosaEdges, nodesGeometry, linesGeometry],
  );

  useFrame((state, delta) => {
    // Lerp the whole assembly toward a small tilt driven by the pointer —
    // eases in, never snaps.
    if (tiltGroup.current) {
      tiltGroup.current.rotation.x = THREE.MathUtils.lerp(
        tiltGroup.current.rotation.x,
        -state.pointer.y * 0.1,
        0.035,
      );
      tiltGroup.current.rotation.y = THREE.MathUtils.lerp(
        tiltGroup.current.rotation.y,
        state.pointer.x * 0.14,
        0.035,
      );
    }
    // Slow continuous auto-rotation.
    if (rotationGroup.current) {
      rotationGroup.current.rotation.x += delta * 0.025;
      rotationGroup.current.rotation.y += delta * 0.075;
    }
  });

  return (
    <group ref={tiltGroup} position={[1.05, 0.7, -1.2]}>
      <group ref={rotationGroup} rotation={[0.25, -0.35, 0.1]}>
        <lineSegments geometry={icosaEdges}>
          <lineBasicMaterial color={ACCENT} transparent opacity={0.2} depthWrite={false} toneMapped={false} />
        </lineSegments>
        <lineSegments geometry={linesGeometry}>
          <lineBasicMaterial color={ACCENT} transparent opacity={0.11} depthWrite={false} toneMapped={false} />
        </lineSegments>
        <points geometry={nodesGeometry}>
          <pointsMaterial color={ACCENT} size={0.055} sizeAttenuation transparent opacity={0.6} depthWrite={false} toneMapped={false} />
        </points>
      </group>
    </group>
  );
}

export function HeroNetwork() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 38 }}
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
    >
      <WireframeNetwork />
    </Canvas>
  );
}

export default HeroNetwork;
