"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { Group, MathUtils } from "three";
import { useRef } from "react";
export type ModelProps = {
  cloud: boolean;
  index: number;
  select: (i: number) => void;
  progress: number;
};
function Model({ cloud, index, select, progress }: ModelProps) {
  const ref = useRef<Group>(null!);
  const size = useThree((s) => s.size);
  useFrame(({ camera }) => {
    camera.zoom = Math.min(size.width / 7.6, size.height / 6.3);
    camera.updateProjectionMatrix();
    ref.current.rotation.y = -0.54 + (cloud ? progress * 0.38 : 0);
  });
  return (
    <group rotation={[0.46, -0.54, 0]} ref={ref}>
      {cloud ? (
        <>
          {[-2, 2].map((x) => (
            <group key={x} position={[x, -1, 0]}>
              <RoundedBox args={[2.6, 0.24, 2.8]} radius={0.07}>
                <meshStandardMaterial color="#78879b" />
              </RoundedBox>
              {x > 0 && (
                <group
                  scale={0.01 + 0.99 * MathUtils.smoothstep(progress, 0, 0.4)}
                >
                  {[0, 1, 2].map((i) => (
                    <mesh
                      key={i}
                      position={[
                        (i - 1) * 0.64,
                        2.45 + (i === 1 ? 0.27 : 0),
                        0,
                      ]}
                    >
                      <sphereGeometry args={[i === 1 ? 0.82 : 0.55, 24, 12]} />
                      <meshStandardMaterial color="#f8fbff" />
                    </mesh>
                  ))}
                  <mesh position={[0, 1.2, 0]}>
                    <boxGeometry args={[0.04, 1.6, 0.04]} />
                    <meshStandardMaterial color="#d71920" />
                  </mesh>
                </group>
              )}
            </group>
          ))}
          <mesh position={[0, -0.98, 0]}>
            <boxGeometry args={[2, 0.065, 0.08]} />
            <meshStandardMaterial color="#d71920" />
          </mesh>
          {[0, 1, 2].map((i) => {
            const t = MathUtils.smoothstep(
              progress,
              0.2 + i * 0.13,
              0.68 + i * 0.12,
            );
            return (
              <group
                key={i}
                position={[
                  -2 + 4 * t,
                  -0.58 + 0.52 * i + Math.sin(Math.PI * t) * 1.25,
                  0,
                ]}
                scale={0.8 + 0.2 * MathUtils.smoothstep(progress, 0, 0.2)}
              >
                <RoundedBox args={[2.1, 0.44, 1.9]} radius={0.08}>
                  <meshStandardMaterial
                    color={t > 0 && t < 1 ? "#dc1922" : "#e7edf6"}
                  />
                </RoundedBox>
                <mesh position={[0, 0, 0.96]}>
                  <boxGeometry args={[1.6, 0.08, 0.03]} />
                  <meshStandardMaterial color="#475466" />
                </mesh>
              </group>
            );
          })}
          <group
            position={[2, 1.35, 1]}
            scale={MathUtils.smoothstep(progress, 0.78, 1)}
          >
            <RoundedBox args={[1.9, 1, 0.12]} radius={0.05}>
              <meshStandardMaterial color="#273247" />
            </RoundedBox>
            {[0.23, 0.52, 0.36, 0.69, 0.58].map((v, i) => (
              <mesh key={i} position={[(i - 2) * 0.28, v / 2 - 0.35, 0.08]}>
                <boxGeometry args={[0.16, v, 0.04]} />
                <meshBasicMaterial color="#ff545c" />
              </mesh>
            ))}
          </group>
        </>
      ) : (
        Array.from({ length: 6 }, (_, i) => (
          <group
            key={i}
            position={[0, (2.5 - i) * 0.72, index === i ? 0.65 : 0]}
            onClick={(e) => {
              e.stopPropagation();
              select(i);
            }}
          >
            <RoundedBox args={[4.25, 0.3, 3.1]} radius={0.09}>
              <meshStandardMaterial
                color={index === i ? "#df1721" : "#e1e7ef"}
                metalness={0.18}
              />
            </RoundedBox>
            {Array.from({ length: i + 1 }, (_, k) => (
              <mesh key={k} position={[-1.64 + k * 0.29, 0, 1.56]}>
                <boxGeometry args={[0.17, 0.08, 0.02]} />
                <meshBasicMaterial color={i === index ? "white" : "#d71920"} />
              </mesh>
            ))}
          </group>
        ))
      )}
    </group>
  );
}
export default function Architecture(props: ModelProps) {
  return (
    <Canvas
      orthographic
      frameloop="demand"
      dpr={[1, 1.35]}
      camera={{ position: [0, 0, 10] }}
      gl={{ antialias: true, alpha: true }}
    >
      <hemisphereLight intensity={1.8} groundColor="#8894a4" />
      <directionalLight position={[4, 7, 2]} intensity={2} />
      <Model {...props} />
    </Canvas>
  );
}
