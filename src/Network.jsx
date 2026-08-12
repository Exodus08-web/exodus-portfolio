import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function NetworkShape() {
  const groupRef = useRef(null);

  const { points, lines } = useMemo(() => {
    const points = [];
    const lines = [];

    const count = 140;
    const radius = 2.8;

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;

      points.push(
        new THREE.Vector3(
          radius * Math.cos(theta) * Math.sin(phi),
          radius * Math.sin(theta) * Math.sin(phi),
          radius * Math.cos(phi)
        )
      );
    }

    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const distance = points[i].distanceTo(points[j]);

        if (distance < 0.9) {
          lines.push(points[i], points[j]);
        }
      }
    }

    return { points, lines };
  }, []);

  const lineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();

    const positions = new Float32Array(lines.length * 3);

    lines.forEach((point, index) => {
      positions[index * 3] = point.x;
      positions[index * 3 + 1] = point.y;
      positions[index * 3 + 2] = point.z;
    });

    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    return geometry;
  }, [lines]);

  useFrame((state) => {
    if (!groupRef.current) return;

    const time = state.clock.elapsedTime;

    groupRef.current.rotation.y = time * 0.08;

    groupRef.current.rotation.x =
      Math.sin(time * 0.3) * 0.08;
  });

  return (
    <group ref={groupRef}>

      {/* NETWORK LINES */}
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial
          color="#8b7cff"
          transparent
          opacity={0.35}
        />
      </lineSegments>

      {/* NETWORK NODES */}
      {points.map((point, index) => (
        <mesh key={index} position={point}>
          <sphereGeometry args={[0.035, 8, 8]} />

          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}

    </group>
  );
}

function Network() {
  return (
    <div className="network">
      <Canvas
        camera={{
          position: [0, 0, 7],
          fov: 45,
        }}
      >
        <NetworkShape />
      </Canvas>
    </div>
  );
}

export default Network;