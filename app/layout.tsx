import { ContactInfo } from "./address";
import "./style.css";
import "./solutions.css";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/inter/index.css";
import Link from "next/link";
import Script from "next/script";
import { Header } from "./interactive";
import { company as c, services, industries, live } from "./data";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <footer>
          <div className="wrap">
            <div className="links">
              {[services, industries].map((items, i) => (
                <div key={i}>
                  <b>{i ? "Industries" : "Services"}</b>
                  {items.map((s) => (
                    <Link key={s.url} href={s.url}>
                      {s.name}
                    </Link>
                  ))}
                </div>
              ))}
              <div>
                <b>Company</b>
                <Link href="/partners">Technology Partners</Link>
                <Link href="/about">About Us</Link>
                <Link href="/contact">Contact</Link>
                <Link href="/privacy-policy">Privacy Policy</Link>
                <Link href="/privacy-policy#terms">Terms of Use</Link>
              </div>
              <ContactInfo />
            </div>
            <div className="big">ALNTRA</div>© {new Date().getFullYear()}{" "}
            {c.name}
          </div>
        </footer>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: c.name,
              email: c.email,
              telephone: c.phone,
              address: c.address,
              sameAs: [c.linkedin],
            }),
          }}
        />
        {live && process.env.ANALYTICS_SRC && (
          <Script src={process.env.ANALYTICS_SRC} />
        )}
      </body>
    </html>
  );
}
