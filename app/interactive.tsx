"use client";
import { Component, useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Rotate3D,
  Plus,
  Minus,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { services, industries } from "./data";
const Stage = dynamic(() => import("./scene").then((m) => m.Stage), {
  ssr: false,
});
export function Header() {
  const path = usePathname();
  const [mobile, set] = useState(false),
    [open, toggle] = useState(-1);
  useEffect(() => {
    const focusSection = () => {
      if (location.hash !== "#consultation") return;
      const section = document.getElementById("consultation");
      section?.focus({ preventScroll: true });
      section?.scrollIntoView({ block: "start" });
    };
    const raf = requestAnimationFrame(focusSection);
    window.addEventListener("hashchange", focusSection);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", focusSection);
    };
  }, [path]);
  function close() {
    set(false);
    toggle(-1);
  }
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (open >= 0) {
            document.getElementById("nav" + open)?.focus();
            toggle(-1);
          } else {
            close();
            document.getElementById("menu")?.focus();
          }
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Link className="logo" href="/" aria-label="ALNTRA home">
          <svg viewBox="0 0 48 42" width="41" fill="#d71920">
            <path d="M0 40 23 1 30 13 14 40ZM21 40 34 19 46 40Z" />
          </svg>
          ALNTRA
        </Link>
        <nav className={mobile ? "show" : ""}>
          {[services, industries].map((list, i) => (
            <div key={i}>
              <button
                id={"nav" + i}
                aria-expanded={open === i}
                onClick={() => toggle(open === i ? -1 : i)}
              >
                {i ? "Industries" : "Services"}
                <ChevronDown size={15} />
              </button>
              {open === i && (
                <div className="drop">
                  <Link href={i ? "/industries" : "/services"}>
                    All {i ? "industries" : "services"} <ArrowRight size={17} />
                  </Link>
                  {list.map((s) => (
                    <Link key={s.url} href={s.url}>
                      {s.name}
                      <small>{s.desc.split(".")[0]}.</small>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            aria-current={path === "/partners" ? "page" : undefined}
            href="/partners"
          >
            Technology Partners
          </Link>
          <Link href="/about">About Us</Link>
        </nav>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Native anchors repeat navigation to the same fragment. */}
        <a className="btn" href="/#consultation">
          Talk to an Expert
          <ArrowUpRight size={18} />
        </a>
        <button
          id="menu"
          aria-label="Menu"
          aria-expanded={mobile}
          onClick={() => {
            toggle(-1);
            set(!mobile);
          }}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export type SceneProps = {
  hero: boolean;
  selected: number;
  choose: (i: number) => void;
  turn: number;
  width: number;
  active: boolean;
};
class SafeStage extends Component<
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
export function Journey({ children }: { children: React.ReactNode }) {
  const [selected, choose] = useState(-1);
  return (
    <div className="journey">
      <div className="wrap route">
        {children}
        <div className="track">
          <Sculpture hero selected={selected} choose={choose} />
        </div>
        <Selector control={{ selected, choose }} />
      </div>
    </div>
  );
}
export function Sculpture({
  hero = false,
  selected = -1,
  choose = () => {},
}: Partial<SceneProps>) {
  const el = useRef<HTMLDivElement>(null),
    [active, show] = useState(false),
    [width, resize] = useState(0),
    [turn, rotate] = useState(0),
    [ready, start] = useState(false);
  useEffect(() => {
    const node = el.current!,
      mq = matchMedia("(prefers-reduced-motion: reduce)");
    const low =
      navigator.hardwareConcurrency <= 2 ||
      ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ??
        8) <= 2;
    const web = !low && !!document.createElement("canvas").getContext("webgl2");
    const journey = node.closest<HTMLElement>(".journey");
    const track = node.parentElement!;
    const progress = () => {
      if (!journey) return;
      const mobile = innerWidth <= 800;
      const y = track.getBoundingClientRect().top;
      const span = mobile
        ? track.clientHeight - node.clientHeight
        : journey.querySelector(".hero")!.clientHeight;
      const offset = mobile ? 80 : 86;
      const value = Math.min(1, Math.max(0, (offset - y) / Math.max(span, 1)));
      journey.style.setProperty("--travel", String(value));
      node.classList.toggle("assembled", value > 0.74);
    };
    progress();
    window.addEventListener("scroll", progress, { passive: true });
    window.addEventListener("resize", progress);
    const observer = new IntersectionObserver(([e]) => {
      show(e.isIntersecting);
      if (e.isIntersecting) start(true);
    });
    const sync = () => resize(web && !mq.matches ? node.clientWidth : 0);
    const update = new ResizeObserver(sync);
    observer.observe(node);
    update.observe(node);
    mq.addEventListener("change", sync);
    return () => {
      window.removeEventListener("scroll", progress);
      window.removeEventListener("resize", progress);
      observer.disconnect();
      update.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);
  return (
    <div ref={el} className={"art " + (hero ? "core" : "rack")}>
      <div
        aria-hidden
        className="stage"
        style={{
          backgroundImage: "url(/" + (hero ? "core" : "rack") + ".webp)",
        }}
      >
        {width > 0 && ready && (
          <SafeStage>
            <Stage {...{ width, hero, active, turn, selected, choose }} />
          </SafeStage>
        )}
      </div>
      {hero && width > 0 && (
        <button
          className="rotate"
          aria-label="Rotate technology core"
          onClick={() => rotate(turn + Math.PI / 2)}
        >
          <Rotate3D size={23} />
        </button>
      )}
    </div>
  );
}
export function Selector({
  industry = false,
  control,
}: {
  industry?: boolean;
  control?: Pick<SceneProps, "selected" | "choose">;
}) {
  const [local, update] = useState(industry ? 0 : -1),
    index = control?.selected ?? local,
    set = control?.choose ?? update,
    items = industry ? industries : services;
  return (
    <MotionConfig reducedMotion="user">
      <section
        className={control ? "section choices" : "wrap split section"}
        id={industry ? "industries" : "services"}
      >
        {industry ? (
          <div className="photo">
            <Image
              key={index}
              src={"/" + items[index].i + ".jpg"}
              alt={items[index].name}
              fill
              sizes="(max-width:800px) 100vw,50vw"
            />
          </div>
        ) : (
          !control && <Sculpture selected={index} choose={set} />
        )}
        <div>
          <h2>
            {industry ? "Industries" : "Our Services"}
            <em>.</em>
          </h2>
          {items.map((s, i) => (
            <div className="row" key={s.url}>
              <button
                aria-expanded={index === i}
                onClick={() => set(i === index && !industry ? -1 : i)}
              >
                {s.name}
                {index === i ? <Minus /> : <Plus />}
              </button>
              {index === i && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <p>{s.desc}</p>
                  <Link className="more" href={s.url}>
                    Explore {industry ? "Industry" : "Service"}
                    <ArrowRight size={18} />
                  </Link>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
