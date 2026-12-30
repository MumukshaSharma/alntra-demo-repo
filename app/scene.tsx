"use client";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  Group,
  DirectionalLight,
  MeshBasicMaterial,
  MeshStandardMaterial,
  MathUtils,
  Shape,
} from "three";
import { useRef, useState, useEffect, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { SceneProps } from "./interactive";
const white = "#f1f3f7",
  steel = "#acb3bf",
  black = "#363941",
  red = "#b0000c";
const mats = new Map<string, MeshStandardMaterial>();
function material(color: string) {
  if (!mats.has(color))
    mats.set(
      color,
      new MeshStandardMaterial({
        color,
        metalness: color === steel ? 0.88 : color === white ? 0.18 : 0.24,
        roughness: color === red ? 0.34 : 0.31,
        emissive: color === red ? "#630003" : "black",
      }),
    );
  return mats.get(color)!;
}
function Box({
  w,
  h,
  d,
  c = white,
  x = 0,
  y = 0,
  z = 0,
  r = 0,
}: {
  w: number;
  h: number;
  d: number;
  c?: string;
  x?: number;
  y?: number;
  z?: number;
  r?: number;
}) {
  const geo = useMemo(
    () => (r ? new RoundedBoxGeometry(w, h, d, r < 0.05 ? 1 : 3, r) : null),
    [w, h, d, r],
  );
  useEffect(() => () => geo?.dispose(), [geo]);
  return (
    <mesh position={[x, y, z]} material={material(c)}>
      {geo ? (
        <primitive object={geo} attach="geometry" />
      ) : (
        <boxGeometry args={[w, h, d]} />
      )}
    </mesh>
  );
}
function Mark() {
  const shape = new Shape();
  shape.moveTo(-0.79, 0.59);
  shape.lineTo(-0.03, -0.72);
  shape.lineTo(0.19, -0.32);
  shape.lineTo(-0.34, 0.59);
  shape.closePath();
  const right = new Shape();
  right.moveTo(-0.08, 0.59);
  right.lineTo(0.31, -0.11);
  right.lineTo(0.73, 0.59);
  right.closePath();
  return (
    <mesh
      rotation={[Math.PI / 2, 0, 0]}
      position={[0, 0.226, 0]}
      material={material(red)}
    >
      <extrudeGeometry
        args={[
          [shape, right],
          {
            depth: 0.03,
            bevelSize: 0.009,
            bevelThickness: 0.009,
            bevelSegments: 3,
          },
        ]}
      />
    </mesh>
  );
}
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
function Plate({ top, compact }: { top: boolean; compact: boolean }) {
  return (
    <>
      <Box w={3.62} h={0.39} d={3.62} r={0.145} />
      <Box w={3.56} h={0.082} d={3.56} y={-0.19} c={steel} r={0.04} />
      <Box w={3.35} h={0.09} d={3.35} y={-0.25} c={black} r={0.04} />
      {top && <Mark />}
      {range(4).map((i) => (
        <group key={i} rotation={[0, (i * Math.PI) / 2, 0]}>
          <Box w={0.012} h={0.384} d={0.66} x={-1.13} z={1.48} c={steel} />
          <Box w={0.014} h={0.19} d={0.012} x={-1.13} z={1.81} c={steel} />
          <Box
            w={1.88}
            h={0.008}
            d={0.012}
            z={1.15}
            x={-0.19}
            y={0.193}
            c={steel}
          />
          <Box
            w={0.22}
            h={0.047}
            d={0.022}
            x={-1.417}
            z={1.81}
            c={red}
            r={0.01}
          />
          {range(compact ? 5 : 14).map((j) => (
            <Box
              key={j}
              w={0.026}
              h={0.136}
              d={0.013}
              z={1.81}
              x={0.61 + j * 0.06}
              c={black}
              r={0}
            />
          ))}
          <mesh position={[1.43, 0.195, 1.43]} material={material(steel)}>
            <cylinderGeometry args={[0.055, 0.055, 0.009, 20]} />
          </mesh>
          <Box
            w={0.068}
            h={0.01}
            d={0.012}
            x={1.43}
            y={0.198}
            z={1.43}
            c={black}
          />
        </group>
      ))}
    </>
  );
}
function Core({
  root,
  compact,
}: {
  root: React.RefObject<Group>;
  compact: boolean;
}) {
  return (
    <group ref={root}>
      <group>
        <Plate compact={compact} top />
      </group>
      {[0, 1, 2, 3].map((i) => (
        <group key={i}>
          {i === 1 || i === 2 ? (
            <>
              <Box w={2.54} d={2.54} h={0.43} c={steel} r={0.09} />
              <Box
                w={3.22}
                d={3.22}
                h={0.23}
                c={red}
                r={0.095}
                y={i === 1 ? -0.08 : 0.08}
              />
              <Box
                w={3.14}
                d={3.14}
                h={0.043}
                y={i === 1 ? 0.057 : -0.057}
                c="#ff4553"
                r={0.02}
              />
            </>
          ) : (
            <>
              <Box w={3.46} d={3.46} h={0.22} c={steel} r={0.09} />
              <Box w={3.32} d={3.32} h={0.18} y={-0.124} c={black} r={0.06} />
              <Box w={3.22} d={3.22} h={0.055} y={0.12} c={white} r={0.027} />
              {range(4).map((k) => (
                <group key={k} rotation={[0, (k * Math.PI) / 2, 0]}>
                  {range(compact ? 8 : 24).map((j) => (
                    <Box
                      key={j}
                      w={0.048}
                      h={0.13}
                      d={0.083}
                      x={j * 0.083 - 0.96}
                      y={-0.151}
                      z={1.66}
                      c={steel}
                    />
                  ))}
                  <Box
                    w={0.43}
                    h={0.253}
                    d={0.13}
                    x={-1.29}
                    z={1.69}
                    r={0.04}
                  />
                  <Box w={0.28} h={0.04} d={0.025} z={1.73} x={1.22} c={red} />
                  <mesh
                    position={[1.23, 0.11, 1.23]}
                    material={material(steel)}
                  >
                    <cylinderGeometry args={[0.122, 0.122, 0.55, 24]} />
                  </mesh>
                </group>
              ))}
            </>
          )}
        </group>
      ))}
      <group>
        <Plate compact={compact} top={false} />
      </group>
    </group>
  );
}
function Module({ i, selected, choose }: SceneProps & { i: number }) {
  const ref = useRef<Group>(null!),
    [over, hover] = useState(false),
    on = selected === i;
  useFrame(({ invalidate }, dt) => {
    const g = ref.current;
    const target = on ? 0.85 : over ? 0.17 : 0;
    if (
      Math.abs(g.position.z - target) > 0.001 ||
      Math.abs(g.rotation.y - (on ? -0.52 : 0)) > 0.001
    )
      invalidate();
    g.position.z = MathUtils.damp(
      g.position.z,
      on ? 0.85 : over ? 0.17 : 0,
      7,
      dt,
    );
    g.rotation.y = MathUtils.damp(g.rotation.y, on ? -0.52 : 0, 7, dt);
    g.children[0].position.y = MathUtils.damp(
      g.children[0].position.y,
      on ? 0.42 : 0,
      7,
      dt,
    );
  });
  return (
    <group
      ref={ref}

      onPointerOver={(e) => {
        e.stopPropagation();
        hover(true);
      }}
      onPointerOut={() => hover(false)}
      onClick={(e) => {
        e.stopPropagation();
        choose(on ? -1 : i);
      }}
    >
      <group>
        <Box
          w={1.56}
          h={0.21}
          d={1.51}
          y={0.66}
          r={0.095}
          c={over || on ? red : white}
        />
      </group>
      <Box w={1.54} h={1.18} d={1.5} r={0.11} c={on ? red : white} />
      <Box w={1.36} h={0.94} d={0.1} z={0.75} r={0.05} c={black} />
      {range([1, 3, 2, 5, 4, 6][i]).map((j) => (
        <group
          key={j}
          position={[
            i === 3
              ? (j - 2) * 0.21
              : i === 1
                ? 0
                : i === 0
                  ? 0
                  : ((j % 2) - 0.5) * 0.5,
            i === 1
              ? (j - 1) * 0.22
              : i === 4
                ? (Math.floor(j / 2) - 0.5) * 0.36
                : i === 5
                  ? (Math.floor(j / 2) - 1) * 0.26
                  : 0,
            0.83,
          ]}
        >
          {i === 0 || i === 2 || i === 5 ? (
            <mesh material={material(j % 2 ? steel : red)}>
              <torusGeometry
                args={[
                  i === 0 ? 0.29 : i === 2 ? 0.17 : 0.071,
                  0.045,
                  8,
                  i === 0 ? 6 : 28,
                ]}
              />
            </mesh>
          ) : (
            <Box
              w={i === 1 ? 0.86 : i === 3 ? 0.13 : 0.38}
              h={i === 3 ? 0.19 + j * 0.115 : i === 1 ? 0.105 : 0.24}
              c={j % 2 ? white : red}
              d={0.09}
              r={0.036}
            />
          )}
        </group>
      ))}
    </group>
  );
}

const heights = [1.29, 0.69, 0.22, -0.22, -0.69, -1.26];
const mix = MathUtils.lerp;
function Mechanism(props: SceneProps) {
  const core = useRef<Group>(null!),
    bays = useRef<Group>(null!),
    rig = useRef<Group>(null!);
  const beam = useRef<DirectionalLight>(null!),
    phase = useRef({ p: props.hero ? 0 : 1, angle: 0 });
  const { invalidate, gl } = useThree();
  const compact = props.hero && props.width < 540;
  const wire = useMemo(
    () => new MeshBasicMaterial({ color: "#d71920", transparent: true }),
    [],
  );
  useEffect(() => () => wire.dispose(), [wire]);
  useEffect(() => {
    if (!props.hero) return;
    const track = gl.domElement.closest<HTMLElement>(".track")!;
    gsap.registerPlugin(ScrollTrigger);
    const state = phase.current;
    const ctx = gsap.context(() => {
      gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: invalidate,
        scrollTrigger: {
          trigger: track,
          start: () => (innerWidth <= 800 ? "top 80px" : "top 86px"),
          end: () =>
            "+=" +
            (innerWidth <= 800
              ? track.clientHeight - track.firstElementChild!.clientHeight
              : track.previousElementSibling!.clientHeight),
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    });
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [gl, invalidate, props.hero]);
  useFrame(({ camera, pointer }, dt) => {
    const state = phase.current,
      p = state.p,
      open = MathUtils.smoothstep(p, 0.24, 0.83),
      dock = MathUtils.smoothstep(p, 0.6, 0.96),
      lift = Math.sin(Math.PI * p);
    if (Math.abs(state.angle - props.turn) > 0.001) {
      state.angle = MathUtils.damp(
        state.angle,
        props.turn,
        6,
        Math.min(0.1, dt),
      );
      invalidate();
    }
    camera.position.set(
      lift * (compact ? 1.1 : 2.4),
      lift * 1.1,
      12 + lift * 2.8 + open * 1.05,
    );
    camera.lookAt(0, 0, 0);
    beam.current.intensity = 1.3 + lift * 1.25;
    beam.current.position.x = 5 - p * 9;
    rig.current.rotation.set(
      mix(compact ? 0.46 : 0.53, 0.32, open),
      mix(-0.68 + state.angle + pointer.x * 0.055, -0.26, open),
      lift * 0.045,
    );
    wire.opacity = 0.88 * dock;
    bays.current.visible = dock > 0.01;
    bays.current.children.forEach((slot, i) => {
      const x = compact ? ((i % 2) - 0.5) * 2.12 : ((i % 3) - 1) * 1.86;
      const y = compact ? (1 - Math.floor(i / 2)) * 1.9 : i < 3 ? 0.99 : -0.99;
      slot.position.set(x, y, 0);
      slot.scale.set(1, Math.max(0.001, dock), 1);
      if (!props.hero) return;
      const layer = core.current.children[i];
      const unit = slot.children[0];
      layer.position.set(
        mix(0, x, open),
        mix(heights[i] * (1 + lift * 0.78), y - 0.68 * dock, open),
        mix(0, unit.position.z, dock),
      );
      layer.rotation.y = lift * (i - 2.5) * 0.22 + unit.rotation.y * dock;
      layer.scale.setScalar(mix(1, 0.43, open));
    });
  });
  return (
    <>
      <directionalLight ref={beam} position={[5, 6, 4]} />
      <group ref={rig}>
        {props.hero && <Core root={core} compact={compact} />}
        <group ref={bays}>
          {range(6).map((i) => (
            <group key={i}>
              <Module {...props} i={i} />
              {i % (compact ? 2 : 3) !== (compact ? 1 : 2) && (
                <mesh position={[1, 0, 0]} material={wire}>
                  <boxGeometry args={[1, 0.05, 0.06]} />
                </mesh>
              )}
              {i < (compact ? 4 : 3) && (
                <mesh position={[0, -1, 0]} material={wire}>
                  <boxGeometry args={[0.06, 1, 0.06]} />
                </mesh>
              )}
            </group>
          ))}
        </group>
      </group>
    </>
  );
}
export default function Scene(props: SceneProps) {
  return (
    <>
      <ambientLight intensity={0.65} />

      <Environment resolution={props.width < 540 ? 64 : 128} frames={1}>
        <color attach="background" args={["#acb0b9"]} />
        {[-5, 5].map((x) => (
          <Lightformer
            key={x}
            position={[x, 3, 1]}
            rotation={[0, -Math.sign(x) * 1.57, 0]}
            scale={[8, 4, 1]}
            intensity={2.1}
          />
        ))}
        <Lightformer
          position={[0, 5, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[9, 8, 1]}
          intensity={1.8}
        />
        <Lightformer
          position={[0, -4, 3]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 4, 1]}
          color="#15161b"
        />
      </Environment>
      <Mechanism {...props} />
    </>
  );
}
import { Canvas } from "@react-three/fiber";
export function Stage(props: SceneProps) {
  return (
    <Canvas
      dpr={[1, props.width < 500 ? 1.15 : 1.5]}
      camera={{
        position: [0, 0, 10],
        fov: props.hero ? 28 : 30,
      }}
      gl={{ alpha: true, antialias: true }}
      frameloop={props.active ? "demand" : "never"}
    >
      <Scene {...props} />
    </Canvas>
  );
}
