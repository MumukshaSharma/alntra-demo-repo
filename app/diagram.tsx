"use client";
import { Component, useEffect, useRef, useState, useId } from "react";
import dynamic from "next/dynamic";
import { ArrowDown, ArrowRight, RotateCcw, Play, Pause } from "lucide-react";
import type { Diagram } from "./content/flows";
const Architecture = dynamic(() => import("./architecture"), { ssr: false });
class OptionalModel extends Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
const positions = [
  [50, 50],
  [50, 10],
  [82, 20],
  [85, 50],
  [82, 80],
  [50, 90],
  [18, 80],
  [15, 50],
  [18, 20],
];
export function Explorer({ diagram }: { diagram: Diagram }) {
  const { nodes, mode, name, edges } = diagram,
    last = nodes.length - 1;
  const [index, set] = useState(0),
    [play, run] = useState(false),
    [branch, divert] = useState(false),
    [web, enable] = useState(false),
    [progress, move] = useState(0),
    [quiet, reduce] = useState(true);
  const ref = useRef<HTMLElement>(null!),
    id = useId().replaceAll(":", "");
  const cloud = mode === "cloud",
    model = cloud || mode === "security",
    radial = mode === "network",
    compare = mode === "analysis",
    values = mode === "values";
  const current = nodes[index],
    software = mode === "cycle" && last === 6;
  const fork = mode === "pipeline" || mode === "branch" ? 3 : software ? 4 : -1;
  const back = mode === "pipeline" ? 0 : mode === "branch" ? 1 : 3;
  const rejected = branch && index === fork;
  const next = rejected ? back : index === last ? 0 : index + 1;
  const manual = useRef(false);
  function select(i: number) {
    manual.current = true;
    run(false);
    set(i);
    move(i / last);
    divert(false);
  }
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)"),
      box = ref.current;
    let active = false;
    const sync = () => {
      reduce(motion.matches);
      if (motion.matches) run(false);
      enable(
        active &&
          model &&
          !motion.matches &&
          !!document.createElement("canvas").getContext("webgl2"),
      );
    };
    const observer = new IntersectionObserver(
      ([e]) => {
        active = e.isIntersecting;
        sync();
        if (!active) {
          run(false);
          manual.current = false;
        }
      },
      { rootMargin: "100px" },
    );
    observer.observe(box);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, [model]);
  useEffect(() => {
    if (quiet) return;
    let disposed = false,
      clean = () => {};
    const box = ref.current;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          gsap.fromTo(
            box.querySelectorAll(".node"),
            { y: 12 },
            {
              y: 0,
              stagger: 0.1,
              ease: "none",
              scrollTrigger: {
                trigger: box,
                start: "top 95%",
                end: "top 45%",
                scrub: true,
              },
            },
          );
          if (cloud)
            ScrollTrigger.create({
              trigger: box,
              start: () => (innerWidth <= 800 ? "center 72%" : "top 72%"),
              end: () => (innerWidth <= 800 ? "bottom 62%" : "bottom 82%"),
              onUpdate: ({ progress: p }) => {
                if (manual.current) return;
                move(p);
                set(Math.round(p * last));
                run(false);
              },
            });
        }, box);
        clean = () => ctx.revert();
      },
    );
    return () => {
      disposed = true;
      clean();
    };
  }, [quiet, cloud, last]);
  useEffect(() => {
    if (!play) return;
    const timer = setTimeout(() => {
      set(next);
      move(next / last);
      if (index === last || rejected || next === last) run(false);
      if (rejected) divert(false);
    }, 1700);
    return () => clearTimeout(timer);
  }, [play, index, last, next, rejected]);
  useEffect(() => {
    const box = ref.current!;
    const rail = box.querySelector<HTMLElement>(".returnRail");
    if (!rail) return;
    const buttons = box.querySelectorAll<HTMLButtonElement>(".node button");
    function middle(i: number) {
      return buttons[i].parentElement!.offsetTop + buttons[i].offsetHeight / 2;
    }
    const observer = new ResizeObserver(() => {
      const top = middle(rejected ? back : 0);
      rail.style.top = top + "px";
      rail.style.height = middle(rejected ? fork : last) - top + "px";
    });
    observer.observe(box.querySelector(".schematic")!);
    return () => observer.disconnect();
  }, [back, last, fork, rejected]);
  const returning =
    rejected || ((mode === "cycle" || mode === "pipeline") && index === last);
  const extra = edges.filter((e) => e.from === index || e.to === index);
  const action =
    mode === "pipeline"
      ? "Fail validation"
      : mode === "branch"
        ? "Route exception"
        : "Report a defect";
  const heading = values
    ? "Company values"
    : compare
      ? "General concepts · illustrative retail example"
      : radial || mode === "hybrid" || mode === "security"
        ? "Illustrative architecture"
        : "Illustrative workflow";
  return (
    <section ref={ref} className={"explore " + mode} aria-labelledby={id}>
      <div className="wrap">
        <div className="eyebrow">{heading}</div>
        <h2 id={id}>
          {name}
          <em>.</em>
        </h2>
        {compare && (
          <p>
            These four questions describe common forms of analysis. ALNTRA’s
            advertised service areas are listed above.
          </p>
        )}
        <div className="workbench">
          <div className={"schematic" + (returning ? " returning" : "")}>
            {(mode === "cycle" || fork >= 0) && (
              <div className="returnRail" aria-hidden>
                <ArrowRight size={15} />
              </div>
            )}
            {radial && (
              <svg
                className="spokes"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden
              >
                <defs>
                  <marker
                    id={"tip" + id}
                    markerWidth="5"
                    markerHeight="5"
                    refX="4"
                    refY="2.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M0 0L5 2.5L0 5Z" fill="#bb1923" />
                  </marker>
                </defs>
                {edges.map(({ from, both }) => {
                  const [x, y] = positions[from];
                  return (
                    <g key={from}>
                      <line
                        x1={x}
                        y1={y}
                        x2="50"
                        y2="50"
                        className={!index || index === from ? "lit" : ""}
                      />
                      <line
                        x1={50 + (x - 50) * 0.575}
                        y1={50 + (y - 50) * 0.65}
                        x2={50 + (x - 50) * 0.425}
                        y2={50 + (y - 50) * 0.39}
                        markerEnd={"url(#tip" + id + ")"}
                        markerStart={both ? "url(#tip" + id + ")" : undefined}
                        className={!index || index === from ? "lit" : ""}
                      />
                    </g>
                  );
                })}
              </svg>
            )}
            {nodes.map((node, i) => (
              <div
                className="node"
                key={node.title}
                style={
                  radial
                    ? {
                        left: positions[i][0] + "%",
                        top: positions[i][1] + "%",
                      }
                    : undefined
                }
              >
                <button
                  aria-pressed={index === i}
                  onClick={() => select(i)}
                  aria-controls={id + "panel"}
                >
                  {!values && !radial && (
                    <span>{String(i + 1).padStart(2, "0")}</span>
                  )}
                  {node.title}
                  {compare && <small>{node.detail.split("?")[0]}?</small>}
                </button>
                {!radial && !compare && !values && i < last && (
                  <div className={"connector " + (index === i ? "lit" : "")}>
                    {mode === "hybrid" && edges[i].both ? (
                      <span aria-label="both directions">↕</span>
                    ) : (
                      <ArrowDown size={16} />
                    )}
                    {rejected && i === fork
                      ? "Blocked"
                      : node.handoff || edges[i].label}
                  </div>
                )}
              </div>
            ))}
            {(mode === "cycle" || fork >= 0) && (
              <small className="feedback">
                {rejected
                  ? nodes[fork].title + " → " + nodes[back].title
                  : mode === "branch"
                    ? "Exceptions return to validation"
                    : last === 6
                      ? "Feedback returns to requirements"
                      : mode === "pipeline"
                        ? "Feedback returns to development"
                        : "Lessons update detection"}
              </small>
            )}
            {fork >= 0 && (
              <button
                className="branchButton"
                aria-pressed={branch}
                onClick={() => {
                  select(fork);
                  divert(!branch);
                }}
              >
                <RotateCcw size={16} />
                {action}
              </button>
            )}
          </div>
          <div className="readout" id={id + "panel"}>
            {model && (
              <div className="model" aria-hidden>
                <div className="fallback">
                  {cloud ? (
                    <>
                      <strong>On site</strong>
                      <ArrowRight />
                      <strong>Cloud</strong>
                    </>
                  ) : (
                    nodes.map((n, i) => (
                      <i
                        key={n.title}
                        className={i === index ? "active" : ""}
                      />
                    ))
                  )}
                </div>
                {web && (
                  <OptionalModel>
                    <Architecture {...{ cloud, index, select, progress }} />
                  </OptionalModel>
                )}
              </div>
            )}
            {compare && (
              <svg
                className="plot"
                viewBox="0 0 320 104"
                aria-label="Illustrative order pattern without measured values"
              >
                {[25, 36, 31, 51, 49, 76, 55, 83, 69, 80, 90, 82].map(
                  (h, i) => (
                    <rect
                      key={i}
                      x={8 + i * 26}
                      y={98 - h}
                      height={h}
                      width={16}
                      rx={2}
                      fill={
                        (index === 1 && i === 7) || (index === 3 && i >= 8)
                          ? "#d71920"
                          : "#8492a7"
                      }
                      opacity={i < 8 ? 1 : index < 2 ? 0 : 0.45}
                    />
                  ),
                )}
              </svg>
            )}
            <div aria-live={play ? "off" : "polite"}>
              <h3>{current.title}</h3>
              <p>{current.detail}</p>
              {radial || mode === "hybrid" ? (
                <div className="exchanges">
                  {extra.map((e) => (
                    <div key={e.from + "-" + e.to}>
                      {nodes[e.from].title} {e.both ? "↔" : "→"}{" "}
                      {nodes[e.to].title}
                      <small>{e.label}</small>
                    </div>
                  ))}
                </div>
              ) : (
                !compare && (
                  <div className="handoff">
                    {rejected ? (
                      <>
                        <RotateCcw size={18} />{" "}
                        {mode === "pipeline"
                          ? "Validation failed"
                          : mode === "branch"
                            ? "Correction required"
                            : "Test failed"}{" "}
                        → {nodes[back].title}
                      </>
                    ) : (
                      <>
                        {current.handoff || "Complete"}
                        {(index !== last || current.handoff) && (
                          <> → {nodes[next].title}</>
                        )}
                      </>
                    )}
                  </div>
                )
              )}
            </div>
            {!values && !compare && (
              <div className="stepper">
                <button onClick={() => select(next)}>
                  {rejected
                    ? "Return to " + nodes[back].title
                    : index === last
                      ? "Start again"
                      : radial
                        ? "Next system"
                        : "Next stage"}{" "}
                  <ArrowRight size={17} />
                </button>
                {!quiet && !radial && (
                  <button
                    onClick={() => {
                      if (index === last) select(0);
                      run(!play);
                    }}
                  >
                    {play ? <Pause size={15} /> : <Play size={15} />}
                    {play ? "Pause" : "Play"}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
