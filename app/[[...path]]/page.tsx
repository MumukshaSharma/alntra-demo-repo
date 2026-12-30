import { SolutionPage } from "../solution";
import { Legal } from "../legal";
import { Explorer } from "../diagram";
import { values } from "../content/flows";
import { consultation } from "../content/solutions";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { pages, base, live, services, industries, vendors } from "../data";
import { Journey, Selector } from "../interactive";
import { ContactInfo } from "../address";
import Form from "../form";
type Props = { params: Promise<{ path?: string[] }> };
export function generateStaticParams() {
  return Object.keys(pages).map((url) => ({
    path: url.split("/").filter(Boolean),
  }));
}
async function urlOf({ params }: Props) {
  return "/" + ((await params).path || []).join("/");
}
export async function generateMetadata(props: Props) {
  const url = await urlOf(props),
    title = pages[url] + " | ALNTRA Technologies LLC",
    description =
      url === "/privacy-policy"
        ? "Draft privacy notice and website terms for ALNTRA Technologies LLC, including enquiry handling, information choices and contact details."
        : [...services, ...industries].find((s) => s.url === url)?.desc ||
          pages[url] +
            " — Explore ALNTRA’s enterprise technology services and expertise in Abu Dhabi.",
    canonical = new URL(url, base).href;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { url: canonical, title, description },
    robots: { index: live, follow: live },
  };
}
function CTA() {
  return (
    <a className="btn" href={consultation.href}>
      {consultation.label}
      <ArrowUpRight size={19} />
    </a>
  );
}
function Photo({ i }: { i: number }) {
  return (
    <div className="photo">
      <Image
        src={"/" + i + ".jpg"}
        alt={
          [
            "Electronic circuit board",
            "Earth at night",
            "Engineering workspace",
            "Analytics display",
            "Source code",
            "Server racks",
            "Commercial towers",
            "Network cabling",
            "Retail display",
            "Aircraft wing",
            "Vehicle maintenance",
            "Public administration",
            "Office interior",
          ][i]
        }
        fill
        sizes="(max-width:800px) 100vw,50vw"
      />
    </div>
  );
}
function Editorial() {
  return services.map((s) => (
    <section key={s.url} className="wrap split section story">
      <Photo i={s.i} />
      <div>
        <h2>{s.name}</h2>
        <p>{s.desc}</p>
        <p>{s.skills.replaceAll("|", " · ")}</p>
        <Link className="more" href={s.url}>
          Explore Service <ArrowRight />
        </Link>
      </div>
    </section>
  ));
}
function About({ full = false }) {
  return (
    <>
      <section className="wrap split section">
        <div>
          <h2>
            {full ? "Our approach" : "About ALNTRA"}
            <em>.</em>
          </h2>
          <p>
            ALNTRA Technologies LLC helps enterprises transform how they work.
            We start with each customer’s priorities, from protecting critical
            infrastructure to simplifying everyday operations.
          </p>
          {full ? (
            <>
              <p>
                Technologists founded ALNTRA to put new technology to practical
                use for businesses and individuals. Our specialists bring
                technical knowledge to the customer’s own understanding of their
                operations.
              </p>
              <h3>Long-term relationships</h3>
              <p>
                We aim to stay involved as customer needs change. A stable team
                of skilled professionals helps preserve knowledge of earlier
                decisions and improve the systems people depend on.
              </p>
            </>
          ) : (
            <>
              <p>
                Our vision is to empower businesses through connected
                technology. Innovation, passion and teamwork guide that mission.
              </p>
              <Link href="/about" className="more">
                About Us <ArrowRight />
              </Link>
            </>
          )}
        </div>
        <Photo i={12} />
      </section>
      {full && (
        <>
          <section className="wrap split section purpose">
            <div>
              <h2>Our mission</h2>
              <p>
                Use technology to improve how people work and help industries
                adapt through digital transformation.
              </p>
            </div>
            <div>
              <h2>Our vision</h2>
              <p>
                Earn global recognition for technology that empowers businesses
                and connects people across organizations.
              </p>
            </div>
          </section>
          <Explorer diagram={values} />
        </>
      )}
    </>
  );
}
const brandFiles =
  "cyberArk.png Sailpoint.png pingIdentity.png gitlab.png Splunk3.jpg uipath.png dynatrace.png tenable.png elastic.png solarwinds.png mendix.jpg opentext.png Appdynamics.jpg ivanti.png Automation.png MF.png SoftwareAG.png jira.png".split(
    " ",
  );
function Tech({ full = false }) {
  const logos = vendors.map((v, i) => (
    <div className="brand" key={v}>
      <Image
        unoptimized
        alt={v}
        width={180}
        height={70}
        src={"/brands/" + brandFiles[i]}
      />
    </div>
  ));
  return (
    <section
      aria-label="Technology ecosystem"
      className={full ? "tech full" : "tech"}
    >
      {!full && (
        <Link href="/partners">
          Technology Ecosystem <ArrowUpRight size={16} />
        </Link>
      )}
      <div className={full ? "wrap" : "belt"}>
        <div className="brands">{logos}</div>
        {!full && (
          <div aria-hidden className="brands">
            {logos}
          </div>
        )}
      </div>
    </section>
  );
}
function List({ title, items }: { title: string; items: string }) {
  return (
    <>
      <h3>{title}</h3>
      <ul>
        {items.split("|").map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </>
  );
}
export default async function Page(props: Props) {
  const url = await urlOf(props),
    title = pages[url],
    s = services.find((a) => a.url === url),
    industry = industries.find((a) => a.url === url),
    item = s || industry;
  if (!title) notFound();
  if (url === "/privacy-policy") return <Legal />;
  return (
    <>
      {url === "/" ? (
        <>
          <Journey>
            <section className="hero">
              <div className="wrap">
                <div className="copy">
                  <h1>
                    Secure.
                    <br />
                    Automate.
                    <br />
                    <em>Transform.</em>
                  </h1>
                  <p>
                    Empowering enterprises through cybersecurity, cloud
                    transformation, intelligent automation and integrated
                    technology solutions.
                  </p>
                  <div className="actions">
                    <CTA />
                    <Link href="#services" className="btn secondary">
                      Explore Our Services
                      <ArrowRight size={19} />
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          </Journey>
          <Tech />
          <Selector industry />
          <About />
        </>
      ) : (
        <>
          {s ? (
            <SolutionPage service={s}>
              <CTA />
            </SolutionPage>
          ) : (
            <section className={"wrap section " + (item ? "split" : "")}>
              <div>
                <div className="crumb">
                  <Link href="/">Home</Link> /{" "}
                  {item && (
                    <>
                      <Link href={"/industries"}>Industries</Link> /{" "}
                    </>
                  )}
                  {title}
                </div>
                <h1>
                  {url === "/contact"
                    ? "Let's build your next technology transformation"
                    : title}
                  <em>.</em>
                </h1>
                {item && <p>{item.desc}</p>}
              </div>
              {item && <Photo i={item.i} />}
            </section>
          )}
          {industry && (
            <section className="wrap split details">
              <div>
                <List title="Illustrative applications" items={industry.uses} />
              </div>
              <div>
                <h3>Related services</h3>
                {services
                  .filter((a) => industry.ids.includes(String(a.i)))
                  .map((a) => (
                    <Link key={a.url} href={a.url}>
                      {a.name} ↗<small>{a.skills.replaceAll("|", " · ")}</small>
                    </Link>
                  ))}
              </div>
            </section>
          )}
          {url === "/services" && (
            <>
              <Selector />
              <Editorial />
            </>
          )}
          {url === "/industries" && <Selector industry />}
          {url === "/partners" && <Tech full />}
          {url === "/about" && <About full />}
          {url === "/contact" && (
            <section className="wrap split details">
              <div>
                <ContactInfo />
                <Link className="more" href="/privacy-policy">
                  Privacy Policy and Terms of Use ↗
                </Link>
              </div>
              <Form demo={!live || !process.env.CRM_URL} />
            </section>
          )}
        </>
      )}
      {url === "/" ? (
        <section
          id="consultation"
          tabIndex={-1}
          aria-labelledby="consult-title"
        >
          <div className="wrap split section">
            <div>
              <h2 id="consult-title">
                Let’s build <em>what’s next.</em>
              </h2>
              <p>
                Tell us about your technology priorities and the challenges your
                team is working through.
              </p>
              <ContactInfo />
            </div>
            <Form demo={!live || !process.env.CRM_URL} />
          </div>
        </section>
      ) : (
        url !== "/contact" && (
          <section className="wrap section actions justify-between">
            <h2>
              Let’s talk<em>.</em>
            </h2>
            <CTA />
          </section>
        )
      )}
    </>
  );
}
