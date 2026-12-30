export type DiagramNode = { title: string; detail: string };
export type WorkflowStage = DiagramNode & { handoff: string };
export type DiagramConnector = {
  from: number;
  to: number;
  label: string;
  both?: boolean;
};
type Mode =
  | "pipeline"
  | "branch"
  | "cycle"
  | "cloud"
  | "hybrid"
  | "security"
  | "analysis"
  | "network"
  | "values"
  | "flow";
export type Diagram = {
  name: string;
  mode: Mode;
  nodes: WorkflowStage[];
  edges: DiagramConnector[];
};
function diagram(
  name: string,
  mode: Mode,
  rows: string[],
  custom?: DiagramConnector[],
): Diagram {
  const nodes = rows.map((row) => {
    const [title, detail, handoff = ""] = row.split("|");
    return { title, detail, handoff };
  });
  const edges =
    custom ??
    nodes
      .slice(0, -1)
      .map(({ handoff }, i) => ({ from: i, to: i + 1, label: handoff }));
  return { name, mode, nodes, edges };
}
export const values = diagram("Our values", "values", [
  "Innovation|Start with a customer problem and test a new way to solve it. A prototype gives the team something concrete to evaluate.|Experiment",
  "Passion|Follow a promising idea through the small details that determine whether a solution works in daily use.|Refine",
  "Teamwork|Bring technical specialists and customer teams together. Their different perspectives help shape the next improvement.|Share learning",
]);
export const flows: Record<string, Diagram[]> = {
  automation: [
    diagram("CI/CD pipeline", "pipeline", [
      "Code commit|A developer submits a small change to version control. The revision identifies exactly what the team is testing.|Source revision",
      "Automated build|Resolve dependencies and package the change into a repeatable build. Keep that artifact for subsequent checks.|Build artifact",
      "Automated testing|Run unit and integration tests and collect the results alongside the version that produced them.|Test report",
      "Validation|Compare results with release criteria. A failed check blocks promotion and returns the findings to development.|Approved version",
      "Deployment|Promote the approved package using repeatable configuration. Verify service health before widening access.|Running service",
      "Monitoring and feedback|Compare errors and response times with the baseline. Turn regressions into issues for the next commit.|New issue",
    ]),
    diagram("Business workflow automation", "branch", [
      "Trigger or request|An employee submits a purchase request with the item, cost and responsible department.|Request",
      "Validation|Check required fields and confirm the cost centre exists. Flag missing information for correction.|Checked record",
      "Automated processing|Match the request against spending rules and assign the correct approver.|Decision required",
      "Approval or exception handling|An approver reviews the request. An exception sends it back with a reason so the requester can correct the record.|Approved request",
      "Completion|Record the outcome, notify the requester and close the task. A rejected request stays out of the ordering system.",
    ]),
  ],
  "cloud-transformation": [
    diagram("Cloud transformation journey", "cloud", [
      "Existing infrastructure|Identify the servers, data stores and applications that support each business process. Record current performance and ownership.|Inventory",
      "Assessment and strategy|Compare the inventory with business goals and security constraints. Identify what should stay on site and what could move.|Target design",
      "Migration planning|Sequence dependent workloads, agree on a test window and prepare a recovery plan before switching traffic.|Migration wave",
      "Cloud deployment|Provision connected services, transfer data and test application behaviour. Switch traffic only after the checks pass.|Live telemetry",
      "Monitoring and optimization|Track cost, performance and service health. Adjust capacity against demand and teach operators how to review changes.",
    ]),
    diagram(
      "Hybrid cloud architecture",
      "hybrid",
      [
        "On-premises systems|Existing servers retain local processes and records that applications in the cloud still need.",
        "Secure connectivity|An authenticated, protected connection carries permitted requests and responses across the boundary.",
        "Cloud services|Cloud compute and managed services host workloads that can change capacity as demand varies.",
        "Applications|Application logic requests authorized records from local services and writes results to cloud storage.",
        "Data storage|Data services persist application records. Access controls and backup policies govern retrieval and recovery.",
        "Monitoring and management|Operational signals from both environments help teams investigate outages and adjust resources.",
      ],
      [
        { from: 0, to: 1, label: "Protected requests", both: true },
        { from: 1, to: 2, label: "Service traffic", both: true },
        { from: 2, to: 3, label: "Compute" },
        { from: 3, to: 4, label: "Read and write", both: true },
        { from: 4, to: 5, label: "Health metrics" },
        { from: 0, to: 5, label: "Local metrics" },
      ],
    ),
  ],
  cybersecurity: [
    diagram("Layered enterprise security", "security", [
      "Network boundary|Traffic rules restrict which connections reach the business network. Endpoint controls still check the devices behind that boundary.|Permitted connection",
      "Endpoints|Device protection examines local activity and reports suspicious behaviour. Device health can inform an access decision.|Device status",
      "Identity and access|Check the user and the permissions associated with the request. The application must still enforce those permissions.|Access decision",
      "Applications|Enforce business rules before reading or changing a record. Restrict data access to the functions that need it.|Authorized operation",
      "Sensitive data|Encryption and controlled key access help protect records even if storage is exposed. Access logs feed monitoring.|Audit events",
      "Monitoring and incident response|Correlate events across every layer. An investigation can lead to a revised firewall rule or a change in access policy.|Revised controls",
    ]),
    diagram("Incident response lifecycle", "cycle", [
      "Detection|An alert or report indicates activity that differs from expected behaviour. Preserve the original signal.|Alert",
      "Assessment|Confirm the event, identify affected assets and assign a severity based on likely impact.|Response priority",
      "Containment|Limit the spread while keeping evidence available. Coordinate any service interruption with its owner.|Isolated systems",
      "Investigation|Reconstruct events from logs and other evidence. Identify contributing conditions and the scope of the incident.|Findings",
      "Recovery|Restore verified services in order of priority and watch for signs that the problem has returned.|Recovery review",
      "Continuous improvement|Update detection rules, staff guidance and recovery procedures based on lessons from the incident.|Updated detection",
    ]),
  ],
  "data-analytics": [
    diagram("Data-to-decision pipeline", "flow", [
      "Data sources|Identify the transactions, application events and sensor readings relevant to the business question.|Raw events",
      "Data collection|Capture batches or streams with timestamps and source identifiers so records can be traced.|Ingested records",
      "Processing and transformation|Remove duplicates, align units and reconcile missing fields before joining datasets.|Prepared data",
      "Analysis and modelling|Explore patterns and test models against separate observations to understand reliability.|Estimates",
      "Visualization|Show trends alongside their time window, definitions and uncertainty so comparisons are meaningful.|Evidence",
      "Business decisions|Compare options, assign an action and decide how to review the outcome.",
    ]),
    diagram("Four ways to examine demand", "analysis", [
      "Descriptive|What happened? A retailer compares orders by day to see when demand increased.|Observed pattern",
      "Diagnostic|Why did it happen? Compare channels and promotions to investigate possible causes. An association alone cannot establish cause.|Possible explanation",
      "Predictive|What may happen? A forecast uses past orders and seasonal changes to estimate future demand.|Demand forecast",
      "Prescriptive|What action could be taken? Compare replenishment plans subject to shelf space, budget and lead time.|Suggested action",
    ]),
  ],
  "software-development": [
    diagram("Software development lifecycle", "cycle", [
      "Requirements|Listen to users and define a successful outcome in terms the team can test.|Acceptance criteria",
      "Planning|Prioritize a small release, identify dependencies and agree on review points.|Release scope",
      "UI/UX design|Prototype the main journey, including error recovery and accessible keyboard interaction. Review it with users.|Tested prototype",
      "Development|Implement the interface, application logic and data access in small, reviewable changes.|Build",
      "Testing|Check functionality, performance, security and usability. Send defects back to development with reproduction steps.|Verified build",
      "Deployment|Release the tested version and confirm key journeys work in the target environment.|User experience",
      "Feedback and improvement|Turn user observations into revised requirements. Revisit implementation and tests for the next iteration.|Refined requirements",
    ]),
  ],
  "system-integration": [
    diagram(
      "Connected enterprise architecture",
      "network",
      [
        "Integration layer|Middleware routes messages, translates formats and tracks delivery. Select a connected system to inspect an exchange.",
        "ERP|The enterprise resource planning system confirms stock and posts accepted orders so finance and operations can reconcile them.|Orders and stock",
        "CRM|Customer relationship management supplies account changes and receives order status for the service team.|Accounts and status",
        "SCM|Supply chain management receives fulfillment requests and returns shipment milestones to customer-facing channels.|Dispatch and tracking",
        "Databases|Read reference data and persist validated updates using agreed record identifiers.|Records",
        "Cloud systems|Hosted services exchange events with on-premises applications through protected interfaces.|Service events",
        "IoT|Sensors send timestamped readings that can trigger a maintenance review for a particular asset.|Sensor readings",
        "Mobile apps|A field technician submits a work update and receives the current job record.|Job updates",
        "Web apps|A customer portal sends a request and displays the confirmed transaction status.|Requests and status",
      ],
      [],
    ),
    diagram("From source to target", "flow", [
      "Source system|A change to an order produces an event with its identifier and the fields that changed.|Order event",
      "Integration layer|Route the event to the correct destination and attach a reference for tracing its delivery.|Routed message",
      "Validation and transformation|Check required fields, resolve identifiers and convert values into the destination format. Return invalid records for correction.|Mapped record",
      "Target system|Apply the update once and return a receipt. Reconcile the confirmation with the original event.|Receipt",
    ]),
  ],
};
const network = flows["system-integration"][0];
network.edges = network.nodes
  .slice(1)
  .map(({ handoff }, i) => ({
    from: i + 1,
    to: 0,
    label: handoff,
    both: i !== 5,
  }));
