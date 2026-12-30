export const vendors =
  "CyberArk|SailPoint|Ping Identity|GitLab|Splunk|UiPath|Dynatrace|Tenable|Elastic|SolarWinds|Mendix|OpenText|AppDynamics|Ivanti|Automation Anywhere|Micro Focus (OpenText)|Software AG|Jira by Atlassian".split(
    "|",
  );
export const company = {
  name: "ALNTRA Technologies LLC",
  email: "info@alntra.com",
  phone: "+971 2674 9782",
  address:
    "Office #103, 1st Floor, Building No. 518, Shk. Rashid Bin Saeed Street, Old Airport Road, Al Manhal, Abu Dhabi, P.O. Box 2936, UAE",
  linkedin: "https://www.linkedin.com/company/infoalntra/",
};
export const services = [
  [
    "Cybersecurity",
    "cybersecurity",
    "Protect sensitive data across networks, devices and applications. As access spreads across locations, a single overlooked endpoint can expose critical systems.",
    "Network security|Endpoint protection|Data encryption|Vulnerability assessments|Security awareness|Incident response",
    "Review privileged access to payment systems|Coordinate incident response across branch offices",
    "CyberArk, Tenable, Splunk",
  ],
  [
    "Cloud Transformation",
    "cloud-transformation",
    "Move workloads to the cloud while keeping essential services running. Plan around application dependencies, cost and the needs of the teams who operate them.",
    "Cloud strategy|Migration planning|Deployment|Cost and performance optimization|Cloud-native applications|Adoption support",
    "Move a customer portal in stages|Adjust computing capacity for seasonal demand",
    "Dynatrace, AppDynamics",
  ],
  [
    "Intelligent Automation",
    "automation",
    "Reduce repetitive work and handoffs between teams. Identify predictable tasks that software can handle and keep people in control of exceptions.",
    "Workflow automation|Data integration and ETL|CI/CD pipelines|Scripting",
    "Route account approvals to the right team|Run automated tests before a software release",
    "UiPath, GitLab",
  ],
  [
    "Data Analytics",
    "data-analytics",
    "Turn scattered records into a clear view of operations. Bring historical trends and live signals together to help teams decide when to act.",
    "Data visualization|Predictive analytics|Real-time analytics|Prescriptive analytics",
    "Forecast inventory needs|Flag unusual patterns in live equipment readings",
    "Elastic, Splunk",
  ],
  [
    "Software Development",
    "software-development",
    "Build applications around the way people work. Replace cumbersome workarounds with web and mobile experiences that fit existing business systems.",
    "Custom software|Web development|Mobile applications|Cloud-native applications|Product development|Testing and quality assurance",
    "Develop a self-service portal|Give field teams mobile access to work orders",
    "GitLab, Mendix",
  ],
  [
    "System Integration",
    "system-integration",
    "Connect applications, devices and cloud platforms. When systems store separate versions of the same record, staff lose time reconciling changes.",
    "System integration|Enterprise application integration|Cloud integration|IoT integration|Mobile and web integration",
    "Sync orders with warehouse records|Connect equipment sensors to maintenance tools",
    "OpenText, Elastic",
  ],
].map(([name, slug, desc, skills, uses, tech], i) => ({
  name,
  url: "/services/" + slug,
  desc,
  skills,
  uses,
  tech,
  i,
}));
export const industries = [
  [
    "Banking",
    "Protect financial records while making digital banking easier to use.",
    "Review staff access to sensitive accounts|Automate document routing during onboarding",
    "024",
  ],
  [
    "Telecommunications",
    "Keep distributed networks available as demand changes across locations.",
    "Detect changes in network performance|Connect service requests with field dispatch",
    "135",
  ],
  [
    "Retail",
    "Keep inventory and customer experiences consistent across stores and online channels.",
    "Forecast stock by store|Synchronize online orders with local inventory",
    "345",
  ],
  [
    "Aviation",
    "Coordinate time-sensitive work across airport systems and mobile teams.",
    "Send gate changes to mobile staff|Monitor turnaround times",
    "345",
  ],
  [
    "Automotive",
    "Connect production, maintenance and dealer operations across separate platforms.",
    "Route diagnostic events to service teams|Digitize vehicle inspection records",
    "245",
  ],
  [
    "Public Sector",
    "Make public services accessible while protecting personal information.",
    "Build a secure permit portal|Move document workflows to the cloud",
    "014",
  ],
].map(([name, desc, uses, ids], i) => ({
  name,
  desc,
  uses,
  ids,
  i: i + 6,
  url: "/industries/" + name.toLowerCase().replace(" ", "-"),
}));
export const pages: Record<string, string> = {
  "/": "Secure. Automate. Transform.",
  "/services": "Services",
  "/industries": "Industries",
  "/partners": "Technology Partners",
  "/about": "About Us",
  "/contact": "Talk to an Expert",
  "/privacy-policy": "Privacy Policy and Terms of Use",
  ...Object.fromEntries(
    [...services, ...industries].map((s) => [s.url, s.name]),
  ),
};
export const live = process.env.SITE_LIVE === "true",
  base = process.env.SITE_URL || "http://localhost:3000";
