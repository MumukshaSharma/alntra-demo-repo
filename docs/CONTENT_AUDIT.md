# ALNTRA source coverage and approval notes

All ten linked public pages were accessible. The review covered their main text, service lists, diagrams’ subject matter, reasons to choose ALNTRA, calls to action, footer and legal sections. This is a mapping of published claims and proposed content. Company approval remains necessary.

## Page structure

The existing App Router catalog in `app/data.ts` still defines all 19 pages. The Services menu and footer derive their six links from the same collection. The service index retains its selector and editorial summaries. Each detail page uses `app/solution.tsx` with the source, capability descriptions, benefits, related services and reasons in `app/content/solutions.ts`. The challenge and examples are explanatory scenarios. The related technology names are examples from the technology ecosystem and do not imply project history.

The service templates retain the original contact pathway through the shared consultation link. Diagram definitions in `app/content/flows.ts` feed the HTML controls and explanations in `app/diagram.tsx`. The cloud and security views enhance these with `app/architecture.tsx`. The diagrams are illustrative, including feedback paths and general analytics concepts. The source does not establish these examples as delivered architectures or a fixed methodology.

## Service coverage

| Published source and destination | Main sections and redesigned coverage | Interactive explanation |
| --- | --- | --- |
| [Cyber Security](https://alntra.com/index.php/cyber-security/) → `/services/cybersecurity` | The introduction covers weak controls and configuration. Six capabilities cover network design, firewalls, intrusion detection and VPNs, endpoint protection, encryption and key management, assessments and authorized testing, awareness training, incident response and forensics. The closing section covers expertise, tailoring, proactive management, monitoring, support and regulatory assistance. | Six selectable security layers include identity and applications as illustrative dependencies. The response lifecycle runs from detection through recovery and improvement. |
| [Cloud Transformation](https://alntra.com/index.php/cloud/) → `/services/cloud-transformation` | The introduction compares capital purchases with consumption costs. Benefits cover cost optimization, elasticity, collaboration and productivity. All five approach areas cover assessment, migration, ongoing management, cloud-native development and adoption. The closing section covers expertise, customization, migration assistance, continuing support and long-term collaboration. | The five-phase journey illustrates migration, deployment and optimization. The hybrid view connects local infrastructure, protected connectivity, cloud, applications, storage and management. |
| [Automation Services](https://alntra.com/index.php/automation-service/) → `/services/automation` | All four areas cover frequent integration and automated releases, ETL and quality controls, documents and approvals, administrative scripts and configuration. Reasons cover development expertise, flexible implementation, integration at scale, operational efficiency, training and maintenance. The original opening sentence repeats the security page’s vulnerability message. That topic remains under cybersecurity. | The release pipeline includes failed validation returning to code. The business workflow includes a correction path for exceptions. |
| [Data Analytics](https://alntra.com/index.php/data-analytics/) → `/services/data-analytics` | Trend and traffic visualization, streaming and in-memory analytics, statistical and machine-learning forecasts and prescriptive optimization appear in four capabilities. The challenge explains big data. The closing section covers decision support, tailored analysis, training and collaboration. | Six steps connect raw sources to business decisions. A separate retail comparison uses illustrative bars for descriptive, diagnostic, predictive and prescriptive questions. |
| [Software Development](https://alntra.com/index.php/software-development/) → `/services/software-development` | Custom software, web, iOS and Android, cloud applications, product research and roadmaps, testing and QA have separate explanations. The four test categories are functional, performance, security and usability. The page covers accessible design, scalability, technical expertise, communication, continuous feedback, Scrum and Kanban. | Seven phases connect requirements to improvement. Testing can return a defect to development. Feedback returns to requirements. |
| [System Integrator](https://alntra.com/index.php/system-integrator/) → `/services/system-integration` | Five areas cover general integration, enterprise applications, cloud and on-site systems, IoT, and mobile and web APIs. The closing section covers expertise, tailored design, scaling, collaboration, quality and support. | Middleware connects ERP, CRM, SCM, databases, cloud, sensors, mobile and web systems. The second example follows an order through validation and transformation to a destination. |

## Company and shared sections

| Source | Destination and coverage |
| --- | --- |
| [Homepage](https://alntra.com/) | The original rotating messages on professional IT, security, service management and analytics are consolidated into the hero, interactive service selector and dedicated pages. The industry selector and six existing `/industries/*` pages cover banking, communications as telecommunications, retail, aviation, automobiles as automotive and public sector. Applications remain illustrative. The overview links to the full company story. |
| Homepage expertise artwork | The strip and `/partners` use local images from the official site's wp-content/uploads/2024/09 directory. CyberArk, SailPoint, Ping Identity, GitLab, Splunk, UiPath, Dynatrace, Tenable, Elastic, SolarWinds, Mendix, OpenText, AppDynamics and Ivanti are retained. The audit added Automation Anywhere, Micro Focus, Software AG and Jira. The SolarWinds image is clipped to avoid displaying a tier claim. No customer or endorsement inference is intended. |
| [About Us](https://alntra.com/index.php/about-us/) | `/about` covers the technology team’s origins, customer-led approach, mission, global ambition, continuing relationships and professional continuity. The three values from the homepage are interactive examples of innovation, passion and teamwork. No company scale, customer evidence or leadership particulars were inferred. |
| [Get In Touch](https://alntra.com/index.php/get-in-touch-2/) and common footer | `/contact`, `/#consultation`, `app/address.tsx` and the footer share info@alntra.com, +971 2674 9782, Office 103, first floor, Building 518, Shk. Rashid Bin Saeed Street, Old Airport Road, Al Manhal, Abu Dhabi, P.O. Box 2936, UAE. The landmark is omitted. The footer and contact information use the [LinkedIn destination](https://www.linkedin.com/company/infoalntra/) linked by ALNTRA. No response time is promised. |

## Privacy and terms

[Original combined publication](https://alntra.com/index.php/privacy-policy/) → `/privacy-policy`. The August 17, 2023 date belongs to the source only. The proposal uses original draft wording in `app/content/legal.ts`, rendered by `app/legal.tsx`. The site links to the official publication. Replace drafts when approved text is supplied.

| Source topic | Destination fragment and treatment |
| --- | --- |
| Personal details and collection methods | #information and #collection explain what the form requests, direct email and demo versus live delivery. |
| Device and specialized information, browser activity, cookies, tracking and local storage | #technical and #cookies distinguish ordinary requests and caching from optional analytics. No app identifiers, account features or tracking tools were added to reproduce old policy language. |
| Choice, use, disclosures and service providers | #sharing and #choices explain the purpose of an enquiry, provider roles and communication preferences. |
| Storage, security and cross-border processing | #storage explains configuration limits. No hosting country, transfer mechanism or retention duration is assumed. |
| Children, access, corrections, integrity, enforcement, complaints, contact and updates | #children, #choices, #privacy-contact and #updates provide instructions and a visible contact. No historical self-audit or legal compliance claim is carried forward. |
| Electronic communications, permissible use, user obligations and submitted content | #terms, #scope, #conduct and #submissions describe proposed site use. |
| Intellectual property, third-party sites, warranty disclaimers and cookies | #ownership, #external, #disclaimers and #cookies address rights, links, information limits and tracking. |
| Liability, indemnity, jurisdiction and disputes, assignment, waiver, severability and changes | #disclaimers and #applicable reserve contractual decisions for approval. No arbitration, governing law or liability terms were inferred. |

### Application data review

- `app/form.tsx` and `app/schema.ts` check contact fields, service, project text, acknowledgement and a hidden anti-spam field. The browser sends JSON to the same-origin POST endpoint even in demo mode.
- `app/api/contact/route.ts` validates the request and keeps temporary in-process counts per shared key or configured header. Demo submissions are not persisted or forwarded by the handler. Live delivery requires SITE_LIVE and CRM_URL, uses HTTPS and can use a server-side bearer credential. The code defines no persistent enquiry database.
- `app/layout.tsx` loads an analytics script only when live and configured. No new tracker, cookies or external data service was introduced. Local files serve the fonts, photography and vendor artwork. Hosting logs, recipient policies and external links are outside the handler.

## Remaining approval work

Confirm the current scope of monitoring and support, platform references, and rights to publish each mark and photograph. No guarantees, named certifications, partnership tiers, client outcomes or invented statistics were added. Confirm providers, locations, access procedures, retention, security controls, tracking choices, transfers and all contract terms with ALNTRA and counsel. Keep live delivery disabled until authorized. Test on physical devices and with assistive technologies before launch.

## Verification on the local production build

The rendered service pages contain 30 capability or approach sections and 11 interactive diagrams. The values explorer is separate. Lint, TypeScript and the production build passed. The route check found 19 pages and resolved 108 internal fragment references including repeats.

Chromium exercised all six menu links, keyboard selection, mouse selection, simulated touch, exception paths, privacy navigation, the acknowledgement link, demo validation and submission, and WebGL-disabled and reduced-motion states. The cloud view progressed from inventory to monitoring and back. A pointer selected the identity layer in the 3D security view. The service layout checks covered 375, 390 and 430 CSS pixels. The homepage and consultation checks also covered 768, 1024, 1440 and 1920. These were browser simulations, not physical device or screen-reader certification.
