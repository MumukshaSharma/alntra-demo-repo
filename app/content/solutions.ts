import type { services, industries } from "../data";
export type ServiceOverview = (typeof services)[number];
export type RelatedIndustry = (typeof industries)[number];
export type ConsultationCTA = { href: "/#consultation"; label: string };
export const consultation: ConsultationCTA = {
  href: "/#consultation",
  label: "Talk to an Expert",
};
export type Capability = [name: string, detail: string];
export type BusinessBenefit = [title: string, reason: string];
export type Solution = {
  source: string;
  headline: string;
  intro: string;
  challenge: string;
  capabilities: Capability[];
  benefits: BusinessBenefit[];
  why: string;
  related: string[];
};
const source = (slug: string) => "https://alntra.com/index.php/" + slug + "/";
export const solutions: Record<string, Solution> = {
  cybersecurity: {
    source: source("cyber-security"),
    headline: "Where does access become exposure?",
    intro:
      "ALNTRA helps teams trace how people, applications and devices reach critical information. A review of network design, system settings and operating practices can uncover gaps that a single security tool would miss.",
    challenge:
      "A legitimate account on an unmanaged laptop can cross several trust boundaries. Teams need to know what that account can reach, how to spot unusual activity and who can contain an incident.",
    capabilities: [
      [
        "Network security",
        "Design network segments around the systems that need to communicate. Firewalls restrict traffic between zones, intrusion detection flags suspicious patterns and VPNs provide protected connections for remote users.",
      ],
      [
        "Endpoint protection",
        "Combine secure device settings, antivirus software and host intrusion prevention to protect endpoints against malware, including ransomware. Endpoint threat detection helps responders identify unusual activity and isolate affected devices before reconnecting them.",
      ],
      [
        "Data encryption",
        "Protect stored records and backups with encryption at rest. Encrypt traffic between devices and services in transit. Key management determines who can use keys and how teams rotate or retire them.",
      ],
      [
        "Vulnerability assessments",
        "Review architecture, configurations and controls for weaknesses. Within an agreed and authorized scope, penetration testing can validate exposure. Prioritize remediation by impact and retest the affected controls.",
      ],
      [
        "Security awareness training",
        "Teach employees to recognize phishing and social engineering, verify unexpected requests and report concerns. Role-specific examples make secure working practices easier to apply to daily decisions.",
      ],
      [
        "Incident response and forensics",
        "Identify affected systems, contain the incident and preserve evidence for investigation. Reconstruct the sequence of events, restore services in a controlled order and use findings to improve monitoring.",
      ],
    ],
    benefits: [
      [
        "Limit exposure",
        "Access boundaries can reduce the number of systems affected by a compromised device.",
      ],
      [
        "Focus remediation",
        "A risk-based review helps teams address the most consequential weaknesses first.",
      ],
      [
        "Prepare for recovery",
        "Defined responsibilities help operations and security teams coordinate during an incident.",
      ],
    ],
    why: "ALNTRA combines security expertise with controls tailored to your environment. Its security operations centre offers round-the-clock monitoring and support. Regular reviews help teams anticipate threats and assess applicable compliance requirements. Confirm coverage and escalation arrangements for your engagement.",
    related: ["cloud-transformation", "system-integration"],
  },
  "cloud-transformation": {
    source: source("cloud"),
    headline: "What should move to the cloud?",
    intro:
      "ALNTRA assesses workloads, plans migration and helps teams operate applications after deployment. The choice to move, modernize or retain a system depends on its dependencies, data requirements and business role.",
    challenge:
      "Owned infrastructure typically requires up-front purchases, spare capacity and ongoing maintenance. Cloud consumption shifts more spending toward usage. Compare computing time, storage, network traffic, licensing and support against the cost of keeping existing systems. Savings depend on workload patterns and ongoing oversight.",
    capabilities: [
      [
        "Strategy and infrastructure assessment",
        "Inventory applications, hardware, data and service dependencies. Compare business priorities with technical constraints to identify suitable workloads, a target architecture and migration order.",
      ],
      [
        "Migration and deployment",
        "Group dependent systems into migration waves. Prepare cloud resources, transfer applications and data, then verify connectivity and service behaviour before redirecting users. Define rollback conditions in advance.",
      ],
      [
        "Optimization and ongoing management",
        "Track utilization, response times and spend together. Adjust capacity, investigate unexpected usage and revisit resource choices as demand changes. Ongoing management keeps performance and budgets visible.",
      ],
      [
        "Cloud-native application development",
        "Use containers to package applications consistently. Where separate services need different scaling or release schedules, microservices can let teams deploy and scale those functions independently.",
      ],
      [
        "Training and adoption",
        "Give administrators practice with monitoring and cost controls. Help users adapt to changed workflows through role-specific training and support as the new environment enters daily use.",
      ],
    ],
    benefits: [
      [
        "Cost optimization",
        "Compare usage with demand to find idle capacity and plan budgets.",
      ],
      [
        "Scalability and flexibility",
        "Adjust resources for busy periods or temporary workloads.",
      ],
      [
        "Collaboration",
        "Cloud collaboration tools help distributed teams work on the same information.",
      ],
      [
        "Productivity",
        "Reusable environments can reduce setup time for development and operations.",
      ],
    ],
    why: "ALNTRA brings cloud engineering and migration assistance into a strategy tailored to your infrastructure. After deployment, ongoing support, training and joint reviews help your team adapt the environment as business priorities change.",
    related: ["cybersecurity", "software-development"],
  },
  automation: {
    source: source("automation-service"),
    headline: "Which decisions need a person?",
    intro:
      "ALNTRA automates repeatable work across software delivery, data processing and business operations. A useful starting point is to separate predictable rules from decisions that need human judgment.",
    challenge:
      "When teams copy records between tools, a missing field can travel all the way to an approval queue. A reliable workflow checks inputs early, records what happened and sends exceptions to the person who can resolve them.",
    capabilities: [
      [
        "Continuous integration and continuous delivery (CI/CD)",
        "Developers integrate small changes frequently. Automated builds produce a versioned package and tests check its behaviour. Validation gates hold back failed changes, while deployment automation promotes an approved package consistently across environments.",
      ],
      [
        "Data integration and ETL automation",
        "Extract records from databases and business systems, transform fields into a common format and load the results into a destination. Scheduled synchronization, duplicate checks and reconciliation help keep data accurate and flag rejected records.",
      ],
      [
        "Workflow automation",
        "Capture requests, process documents and populate data-entry fields from validated inputs. Business rules assign tasks, route approvals and track outstanding work. Exceptions remain visible to the responsible team.",
      ],
      [
        "Scripting and script automation",
        "Scripts can repeat administrative tasks, manipulate data files and apply system configuration consistently. Schedule routine runs, check the result and report errors so administrators spend less time repeating manual steps.",
      ],
    ],
    benefits: [
      [
        "Shorter queues",
        "Routine requests can move forward without waiting for manual assignment.",
      ],
      [
        "Repeatable releases",
        "The same checks run against each build, making failures easier to trace.",
      ],
      [
        "Fewer corrections",
        "Early validation can prevent incomplete records from reaching downstream systems.",
      ],
    ],
    why: "ALNTRA pairs development expertise with flexible automation tailored to your tools and approval rules. Integrations can expand as volumes grow. Training, ongoing support and maintenance help retain time savings as business rules and systems change.",
    related: ["software-development", "data-analytics"],
  },
  "data-analytics": {
    source: source("data-analytics"),
    headline: "What decision should the data support?",
    intro:
      "ALNTRA brings historical records and live activity together to explain trends, anticipate demand and compare possible actions. Start with the decision owner, the time available to act and the evidence they need.",
    challenge:
      "A surge in traffic could reflect more customers, repeated requests or a change in measurement. At big data scale, the volume, speed and variety of records make consistent definitions and quality checks especially important.",
    capabilities: [
      [
        "Trend and traffic analysis",
        "Turn complex datasets into visual comparisons across channels and time periods. Compare like-for-like intervals to identify recurring patterns, traffic shifts and trends that warrant investigation.",
      ],
      [
        "Real-time analytics",
        "Process streaming events as they arrive. In-memory analytics can update live metrics without waiting for a batch report. Anomaly detection can highlight unusual changes so operators can investigate while there is still time to respond.",
      ],
      [
        "Predictive analytics",
        "Use historical observations to train statistical models or machine learning systems. Test forecasts against unseen periods and revisit assumptions when behaviour changes. Predictions carry uncertainty.",
      ],
      [
        "Prescriptive analytics",
        "Combine forecasts with objectives and constraints to compare feasible actions. Optimization can suggest a schedule or allocation for a decision-maker to review against cost, capacity and service priorities.",
      ],
    ],
    benefits: [
      [
        "Shared definitions",
        "Teams can compare performance using consistent measures.",
      ],
      [
        "Earlier investigation",
        "Live signals help operators decide what needs attention now.",
      ],
      [
        "More informed planning",
        "Forecasts help teams examine alternatives before committing resources.",
      ],
    ],
    why: "ALNTRA tailors analysis to the decisions your team makes. Specialists collaborate with users to translate findings into practical actions and provide ongoing support and training as questions evolve.",
    related: ["system-integration", "automation"],
  },
  "software-development": {
    source: source("software-development"),
    headline: "How will people use the software?",
    intro:
      "ALNTRA develops applications and products around business requirements and the people who use them. Teams can test a small, usable feature with users before investing in the rest of a product.",
    challenge:
      "Requirements change during development. Scrum organizes work into short review cycles, while Kanban makes work in progress and bottlenecks visible. Both approaches support continuous feedback and transparent decisions about scope.",
    capabilities: [
      [
        "Custom software development",
        "Map business rules, user roles and integration needs to a software design. Build and refine the functions that make a workflow distinctive, from the first requirements discussion through delivery.",
      ],
      [
        "Web application development",
        "Connect responsive portals, enterprise tools and online stores to application services and databases. Design keyboard navigation, clear feedback and accessible forms alongside scalable request handling so more people can complete their tasks.",
      ],
      [
        "Mobile application development",
        "Build iOS and Android experiences around touch, device capabilities and shorter sessions. Test key journeys on different screen sizes and account for interruptions and unreliable connections.",
      ],
      [
        "Cloud application development",
        "Design applications around managed services and resource demand on platforms such as AWS, Microsoft Azure or Google Cloud. Plan for security, accessibility and performance as usage changes.",
      ],
      [
        "Software product development",
        "Use market research to test a product idea and build a roadmap around verified user needs. Prototype the core interaction, validate it with users and use feedback to decide what to develop next.",
      ],
      [
        "Software testing and quality assurance",
        "Functional tests check requirements. Performance tests examine behaviour under load, security tests assess safeguards and usability tests reveal where people struggle. Retest fixes before release.",
      ],
    ],
    benefits: [
      [
        "Better fit",
        "Early prototypes expose gaps between written requirements and real work.",
      ],
      [
        "Manageable change",
        "Modular architecture helps teams extend individual functions.",
      ],
      [
        "Release confidence",
        "Repeated tests provide evidence for each release decision.",
      ],
    ],
    why: "ALNTRA combines technical expertise and user-focused design with agile delivery. Open communication about progress and trade-offs keeps customers involved, while scalable architecture allows the product to evolve.",
    related: ["automation", "cloud-transformation"],
  },
  "system-integration": {
    source: source("system-integrator"),
    headline: "Which system owns each record?",
    intro:
      "ALNTRA connects enterprise applications, databases, devices and digital channels. An integration design specifies who owns each field, when changes should move and how the receiving system confirms an update.",
    challenge:
      "A customer may change an address online while a warehouse prepares a shipment. Without agreed ownership and update rules, conflicting versions can leave staff unsure which address to use.",
    capabilities: [
      [
        "System integration",
        "Map existing interfaces, data formats and dependencies. Connect applications and databases through agreed interfaces, using shared identifiers and validation rules to keep exchanges consistent.",
      ],
      [
        "Enterprise application integration",
        "Connect enterprise resource planning (ERP), customer relationship management (CRM) and supply chain management (SCM). For example, an accepted order can update inventory and return fulfillment status to customer service.",
      ],
      [
        "Cloud integration",
        "Connect on-premises systems to AWS, Microsoft Azure or Google Cloud through secure interfaces for hybrid deployments. Define which data crosses each boundary, how updates synchronize and how interrupted transfers resume.",
      ],
      [
        "IoT integration",
        "Collect, analyze and visualize readings from connected devices and sensors. Normalize units and timestamps, associate each event with the correct asset and route relevant readings to monitoring or maintenance tools.",
      ],
      [
        "Mobile and web integration",
        "Expose shared business functions through APIs for mobile and web applications. Validate requests centrally and return consistent records so customers and employees see the same transaction status.",
      ],
    ],
    benefits: [
      [
        "Less re-entry",
        "Shared records reduce repeated manual entry across departments.",
      ],
      [
        "Clear ownership",
        "Defined update rules help resolve conflicting information.",
      ],
      [
        "Adaptable connections",
        "Stable interfaces let teams change a single application with fewer downstream changes.",
      ],
    ],
    why: "ALNTRA’s integration specialists work with application owners to design a tailored, scalable architecture. Collaborative implementation, quality checks and continued support help maintain reliable exchanges as connected systems evolve.",
    related: ["data-analytics", "cybersecurity"],
  },
};
