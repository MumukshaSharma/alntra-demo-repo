import { privacy, terms } from "./content/legal";
import { company } from "./data";
import Link from "next/link";
const groups = [
  { name: "Privacy Policy", id: "privacy", sections: privacy },
  { name: "Terms of Use", id: "terms", sections: terms },
];
function Contents() {
  return (
    <>
      {groups.map((g) => (
        <div key={g.id}>
          <a href={"#" + g.id}>
            <b>{g.name}</b>
          </a>
          {g.sections.map(([id, label]) => (
            <a key={id} href={"#" + id}>
              {label}
            </a>
          ))}
        </div>
      ))}
    </>
  );
}
export function Legal() {
  return (
    <article className="wrap legal">
      <div className="crumb">
        <Link href="/">Home</Link> / Legal
      </div>
      <h1>
        Privacy Policy <em>&amp;</em> Terms of Use
      </h1>
      <p className="notice">
        Both documents are drafts pending company approval.{" "}
        <a href="https://alntra.com/index.php/privacy-policy/">
          Read ALNTRA’s official privacy policy and terms ↗
        </a>
      </p>
      <aside aria-label="Contents">
        <Contents />
      </aside>
      <details className="mobileContents">
        <summary>Table of contents</summary>
        <Contents />
      </details>
      <div className="reading">
        {groups.map((g) => (
          <section key={g.id} id={g.id}>
            <h2>{g.name}</h2>
            {g.sections.map(([id, title, text]) => (
              <section key={id} id={id}>
                <h3>{title}</h3>
                <p>{text}</p>
                {id === "privacy-contact" && (
                  <address>
                    <a href={"mailto:" + company.email}>{company.email}</a>
                    <a href="tel:+97126749782">{company.phone}</a>
                    {company.address}
                  </address>
                )}
              </section>
            ))}
            <a href={"#" + (g.id === "privacy" ? "terms" : "privacy")}>
              {g.id === "privacy"
                ? "Read Terms of Use ↓"
                : "Back to Privacy Policy ↑"}
            </a>
          </section>
        ))}
      </div>
    </article>
  );
}
