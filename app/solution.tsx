import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  ShieldCheck,
  Cloud,
  Workflow,
  ChartSpline,
  CodeXml,
  Network,
} from "lucide-react";
import { services, industries } from "./data";
import {
  solutions,
  type ServiceOverview,
  type RelatedIndustry,
} from "./content/solutions";
import { flows } from "./content/flows";
import { Explorer } from "./diagram";
export function SolutionPage({
  service: s,
  children,
}: {
  service: ServiceOverview;
  children: React.ReactNode;
}) {
  const slug = s.url.split("/").pop()!,
    content = solutions[slug],
    diagrams = flows[slug];
  const Icon = [ShieldCheck, Cloud, Workflow, ChartSpline, CodeXml, Network][
    s.i
  ];
  const sectors: RelatedIndustry[] = industries.filter((a) =>
    a.ids.includes(String(s.i)),
  );
  return (
    <article className={"solution " + slug}>
      <section className="mast">
        <Image src={"/" + s.i + ".jpg"} alt="" fill priority sizes="100vw" />
        <div className="wrap">
          <div className="eyebrow">
            <Icon size={21} />
            <Link href="/services">Services</Link> / {s.name}
          </div>
          <h1>
            {s.name}
            <em>.</em>
          </h1>
          <p>{s.desc}</p>
          <div className="actions">
            {children}
            <a className="more" href="#architecture">
              Explore workflow <ArrowDown size={17} />
            </a>
          </div>
        </div>
      </section>
      <section className="wrap section split introduction">
        <h2>{content.headline}</h2>
        <div>
          <p>{content.intro}</p>
          <p>{content.challenge}</p>
        </div>
      </section>
      <section className="wrap capabilities">
        <div className="eyebrow">{s.name}</div>
        <h2>
          {s.i === 1 ? "Our cloud transformation approach" : "Capabilities"}
          <em>.</em>
        </h2>
        <div className="catalog">
          {content.capabilities.map(([label, text], i) => (
            <details key={label} open={i === 0}>
              <summary>{label}</summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
      </section>
      <div id="architecture">
        <Explorer diagram={diagrams[0]} />
      </div>
      <section className="wrap section gains">
        <h2>
          Business benefits<em>.</em>
        </h2>
        <div>
          {content.benefits.map(([title, detail]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </section>
      {diagrams[1] && <Explorer diagram={diagrams[1]} />}
      <section className="wrap split section reasons">
        <div>
          <h2>
            Why choose ALNTRA<em>?</em>
          </h2>
          <p>{content.why}</p>
          <h3>Illustrative applications</h3>
          <ul>
            {s.uses.split("|").map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Relevant technologies</h3>
          <p>{s.tech}</p>
          <h3>Related industries</h3>
          {sectors.map((a) => (
            <Link key={a.url} href={a.url}>
              {a.name}
              <ArrowUpRight size={18} />
            </Link>
          ))}
          <h3>Related services</h3>
          {content.related.map((slug) => {
            const a = services.find((x) => x.url === "/services/" + slug)!;
            return (
              <Link href={a.url} key={slug}>
                {a.name}
                <ArrowUpRight size={18} />
              </Link>
            );
          })}
        </div>
      </section>
    </article>
  );
}
