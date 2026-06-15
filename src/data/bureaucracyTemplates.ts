export interface BureaucraticDocument {
  formNumber: string;
  referenceCode: string;
  departmentName: string;
  filingDate: string;
  classificationLevel: string;
  documentType: string;
  subjectName: string;
  checkboxes: { label: string; checked: boolean }[];
  incidentSummary: string;
  officerRemarks: string;
  status: 'APPROVED' | 'DENIED' | 'PENDING REVIEW' | 'REDACTED' | 'TERMINATED' | 'SUSPENDED';
  processingTimeline: { step: string; date: string; status: string }[];
  recommendedActions: string[];
  signOff: {
    officerName: string;
    officerTitle: string;
    signatureCode: string;
  };
}

export const DEPARTMENTS = [
  "Department of Emotional Resource Allocation",
  "Bureau of Attachment Regulation",
  "Office of Personal Continuity",
  "Division of Bereavement Processing",
  "Department of Cognitive Realignment",
  "Bureau of Interpersonal Compliance",
  "Agency for Existential Auditing",
  "Administration of Hope Containment",
  "Ministry of Memory Depreciation"
];

export const DOCUMENT_TYPES = [
  "Internal Government Memo",
  "Incident Report",
  "Processing Notice",
  "Compliance Audit",
  "Case File Summary",
  "Benefits Termination Letter",
  "Request-for-Review Form",
  "Departmental Assessment",
  "Citizen Adjustment Report",
  "Administrative Determination"
];

// Helper to generate random codes
export const generateRefCode = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const nums = "0123456789";
  const part1 = Array.from({ length: 3 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  const part2 = Array.from({ length: 4 }, () => nums[Math.floor(Math.random() * nums.length)]).join("");
  const part3 = Array.from({ length: 2 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  return `${part1}-${part2}-${part3}`;
};

export const generateFormNumber = (dept: string) => {
  const prefix = dept.split(" ").map(w => w[0]).join("");
  const num1 = Math.floor(Math.random() * 900) + 100;
  const num2 = Math.floor(Math.random() * 90) + 10;
  return `FORM-${prefix}-${num1}-${num2}`;
};

// Procedural generator based on keywords
export const generateBureaucraticReframing = (input: string): BureaucraticDocument => {
  const text = input.toLowerCase();
  let category: 'grief' | 'love' | 'friendship' | 'fired' | 'existential' | 'triumph' | 'betrayal' | 'loneliness' | 'hope' | 'general' = 'general';

  // Keyword detection
  if (text.includes('die') || text.includes('death') || text.includes('grief') || text.includes('passed away') || text.includes('mourn') || text.includes('funeral') || text.includes('lost him') || text.includes('lost her')) {
    category = 'grief';
  } else if (text.includes('love') || text.includes('crush') || text.includes('date') || text.includes('boyfriend') || text.includes('girlfriend') || text.includes('married') || text.includes('proposal') || text.includes('fell for')) {
    category = 'love';
  } else if (text.includes('friend') || text.includes('best friend') || text.includes('friendship') || text.includes('pals') || text.includes('buddy')) {
    if (text.includes('stop') || text.includes('lost') || text.includes('ignore') || text.includes('blocked') || text.includes('fight') || text.includes('no longer')) {
      category = 'friendship'; // Lost friendship
    } else {
      category = 'friendship';
    }
  } else if (text.includes('fired') || text.includes('laid off') || text.includes('job') || text.includes('boss') || text.includes('work') || text.includes('unemployed') || text.includes('career')) {
    category = 'fired';
  } else if (text.includes('meaning') || text.includes('existential') || text.includes('why am i') || text.includes('universe') || text.includes('purpose') || text.includes('void') || text.includes('insignificant')) {
    category = 'existential';
  } else if (text.includes('won') || text.includes('success') || text.includes('triumph') || text.includes('achieved') || text.includes('passed') || text.includes('graduated') || text.includes('proud')) {
    category = 'triumph';
  } else if (text.includes('betray') || text.includes('cheat') || text.includes('lied') || text.includes('backstab') || text.includes('trust')) {
    category = 'betrayal';
  } else if (text.includes('lonely') || text.includes('alone') || text.includes('nobody') || text.includes('empty') || text.includes('isolation')) {
    category = 'loneliness';
  } else if (text.includes('hope') || text.includes('future') || text.includes('better') || text.includes('dream') || text.includes('aspire') || text.includes('wish')) {
    category = 'hope';
  }

  // Select Department and Document Type
  let department = DEPARTMENTS[Math.floor(Math.random() * DEPARTMENTS.length)];
  let docType = DOCUMENT_TYPES[Math.floor(Math.random() * DOCUMENT_TYPES.length)];

  // Align department with category for better thematic cohesion
  if (category === 'grief') {
    department = "Division of Bereavement Processing";
    docType = Math.random() > 0.5 ? "Benefits Termination Letter" : "Incident Report";
  } else if (category === 'love') {
    department = "Bureau of Attachment Regulation";
    docType = Math.random() > 0.5 ? "Compliance Audit" : "Processing Notice";
  } else if (category === 'friendship') {
    department = "Bureau of Interpersonal Compliance";
    docType = Math.random() > 0.5 ? "Case File Summary" : "Administrative Determination";
  } else if (category === 'fired') {
    department = "Department of Emotional Resource Allocation";
    docType = "Benefits Termination Letter";
  } else if (category === 'existential') {
    department = "Agency for Existential Auditing";
    docType = "Departmental Assessment";
  } else if (category === 'triumph') {
    department = "Office of Personal Continuity";
    docType = "Citizen Adjustment Report";
  } else if (category === 'betrayal') {
    department = "Bureau of Interpersonal Compliance";
    docType = "Incident Report";
  } else if (category === 'loneliness') {
    department = "Department of Cognitive Realignment";
    docType = "Request-for-Review Form";
  } else if (category === 'hope') {
    department = "Administration of Hope Containment";
    docType = "Compliance Audit";
  }

  const formNumber = generateFormNumber(department);
  const referenceCode = generateRefCode();
  
  // Generate date (retro style, e.g., 1984-ish or cold-war era style, or current date but formatted clinically)
  const today = new Date();
  const formattedDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const classifications = ["RESTRICTED", "CONFIDENTIAL", "INTERNAL USE ONLY", "EYES ONLY - CLASS IV", "UNCLASSIFIED / ROUTINE"];
  const classificationLevel = classifications[Math.floor(Math.random() * classifications.length)];

  // Generate content based on category
  let checkboxes: { label: string; checked: boolean }[] = [];
  let incidentSummary = "";
  let officerRemarks = "";
  let recommendedActions: string[] = [];
  let status: 'APPROVED' | 'DENIED' | 'PENDING REVIEW' | 'REDACTED' | 'TERMINATED' | 'SUSPENDED' = 'PENDING REVIEW';

  switch (category) {
    case 'grief':
      checkboxes = [
        { label: "De-allocation of physical presence verified", checked: true },
        { label: "Emotional dependency tax adjusted to 0.00%", checked: true },
        { label: "Memory retention dampeners deployed", checked: false },
        { label: "Subject seeks replacement unit", checked: false }
      ];
      incidentSummary = `A permanent cessation of biological and interactive functions has been recorded for Primary Contact Unit. The subject has reported a sudden drop in daily interactive telemetry. The transition from active status to 'Archived/Non-Operational' was completed without prior administrative authorization.`;
      officerRemarks = `Subject exhibits persistent attempts to access non-functional communication channels. Recommend immediate cessation of nostalgic recall protocols. Residual attachment indicators remain above acceptable thresholds and will be monitored for 90 business days.`;
      recommendedActions = [
        "Initiate standard 180-day mourning amortization schedule.",
        "Reallocate unused conversational bandwidth to secondary units.",
        "Deploy cognitive dampening agents if sleep-cycle disruption exceeds 15%."
      ];
      status = 'TERMINATED';
      break;

    case 'love':
      checkboxes = [
        { label: "Mutual attachment protocol initiated", checked: true },
        { label: "Biometric synchronization detected", checked: true },
        { label: "Risk of irrational resource expenditure", checked: true },
        { label: "Pre-authorization for heartbreak filed", checked: false }
      ];
      incidentSummary = `An unauthorized synchronization of emotional telemetry has occurred between the Subject and an external Unit. High-frequency dopamine exchange has been logged. This arrangement has not been vetted by the Bureau of Attachment Regulation for long-term economic viability.`;
      officerRemarks = `Subject displays elevated heart rate and irrational optimism during routine audits. The attachment appears to be highly volatile. Recommend close monitoring of personal boundaries to prevent complete systemic merger.`;
      recommendedActions = [
        "Issue Form 88-A (Notice of Intent to Merge Personal Assets).",
        "Schedule mandatory compatibility audit at 6-month interval.",
        "Enforce daily 2-hour isolation periods to maintain individual utility."
      ];
      status = 'APPROVED';
      break;

    case 'friendship':
      checkboxes = [
        { label: "Interpersonal contract dissolved", checked: true },
        { label: "Shared history database archived", checked: true },
        { label: "Mutual communication block active", checked: true },
        { label: "Residual nostalgia detected", checked: true }
      ];
      incidentSummary = `Case File ${referenceCode} has been updated to reflect the sudden, unilateral discontinuation of a long-term interpersonal arrangement. Continued access privileges have been revoked by the external Unit. No formal exit interview was conducted.`;
      officerRemarks = `Subject has attempted to initiate contact on three (3) separate occasions post-termination. All attempts were intercepted by external firewalls. Subject's social utility index has decreased by 14.2%.`;
      recommendedActions = [
        "Classify the external Unit as 'Inactive/Hostile'.",
        "Purge shared digital and physical memory caches within 30 business days.",
        "Reassign conversational quotas to professional or transactional contacts."
      ];
      status = 'DENIED';
      break;

    case 'fired':
      checkboxes = [
        { label: "Economic utility terminated", checked: true },
        { label: "Access badges deactivated", checked: true },
        { label: "Identity crisis protocol engaged", checked: true },
        { label: "Alternative survival strategy identified", checked: false }
      ];
      incidentSummary = `The Subject's primary economic contribution agreement has been terminated by executive order. The Subject's daily routine has been rendered non-compliant with standard productivity guidelines. Immediate loss of social status and purchasing power has been logged.`;
      officerRemarks = `Subject expressed verbal confusion regarding 'loyalty' and 'years of service.' Reminded Subject that loyalty is a non-quantifiable metric and has no cash value. Subject escorted from premises by automated security.`;
      recommendedActions = [
        "Suspend all non-essential consumption privileges.",
        "Enroll Subject in mandatory 'Self-Worth Re-coupling' seminar.",
        "Monitor for signs of anti-bureaucratic sentiment or creative writing."
      ];
      status = 'TERMINATED';
      break;

    case 'existential':
      checkboxes = [
        { label: "Insignificant scale realization", checked: true },
        { label: "Void contemplation active", checked: true },
        { label: "Apathy levels exceeding 85%", checked: true },
        { label: "Search for cosmic purpose ongoing", checked: false }
      ];
      incidentSummary = `Subject has experienced a sudden, unprovoked awareness of cosmic scale, resulting in a temporary collapse of localized meaning structures. The Subject reported feeling 'like a speck of dust in an infinite, cold vacuum.'`;
      officerRemarks = `This is a common side-effect of prolonged exposure to unmonitored night skies. The Subject's belief in personal significance has been successfully downgraded to 'Negligible.' System stability remains intact despite localized apathy.`;
      recommendedActions = [
        "Prescribe 40 hours of repetitive administrative tasks to restore focus.",
        "Restrict access to philosophy texts, telescopes, and deep-space imagery.",
        "Re-anchor Subject's reality to immediate tax liabilities."
      ];
      status = 'PENDING REVIEW';
      break;

    case 'triumph':
      checkboxes = [
        { label: "Target milestone achieved", checked: true },
        { label: "Temporary satisfaction logged", checked: true },
        { label: "Expectations immediately inflated", checked: true },
        { label: "Restlessness scheduled", checked: true }
      ];
      incidentSummary = `Subject has successfully completed a designated milestone, resulting in a temporary spike in self-actualization metrics. The achievement has been logged in the central registry. However, the associated emotional dividend is expected to decay within 48 hours.`;
      officerRemarks = `Subject was observed smiling in public, which is a minor public disturbance. Reminded Subject that today's triumph is tomorrow's baseline expectation. No permanent status upgrade is authorized at this time.`;
      recommendedActions = [
        "Immediately increase Subject's performance quotas by 25%.",
        "Introduce new, slightly unattainable goals to prevent complacency.",
        "Levy a success tax on the Subject's emotional surplus."
      ];
      status = 'APPROVED';
      break;

    case 'betrayal':
      checkboxes = [
        { label: "Trust parameters violated", checked: true },
        { label: "Unilateral contract breach", checked: true },
        { label: "Hostile intent confirmed", checked: true },
        { label: "Retaliation protocols requested", checked: false }
      ];
      incidentSummary = `A severe breach of the Interpersonal Trust Agreement (ITA) has been recorded. The external Unit acted in direct opposition to the Subject's emotional security guidelines while maintaining a facade of compliance.`;
      officerRemarks = `Subject is experiencing acute cognitive dissonance. The betrayal was executed with high efficiency. Subject's trust-allocation capacity has been permanently damaged. Recommend complete isolation of the affected node.`;
      recommendedActions = [
        "Issue a formal 'Notice of Treason' to the external Unit.",
        "Downgrade Subject's trust-tolerance threshold to 0.0%.",
        "Authorize 30 days of cynical detachment as a defensive measure."
      ];
      status = 'SUSPENDED';
      break;

    case 'loneliness':
      checkboxes = [
        { label: "Zero active connections detected", checked: true },
        { label: "Echo chamber resonance active", checked: true },
        { label: "Social isolation index: CRITICAL", checked: true },
        { label: "Desire for contact suppressed", checked: false }
      ];
      incidentSummary = `The Subject has entered a state of prolonged isolation. No meaningful data packets have been exchanged with external human units for a period exceeding the recommended safety threshold. Subject's presence is currently unacknowledged by the social grid.`;
      officerRemarks = `Subject was heard talking to household appliances. The silence in the Subject's domicile has reached 45 decibels of oppressive weight. Subject is functioning at minimal power to conserve emotional reserves.`;
      recommendedActions = [
        "Deploy automated robocalls to simulate human interest.",
        "Increase Subject's screen-time allocation to distract from physical isolation.",
        "Schedule a routine wellness check (to be conducted via automated email)."
      ];
      status = 'PENDING REVIEW';
      break;

    case 'hope':
      checkboxes = [
        { label: "Unfounded optimism detected", checked: true },
        { label: "Speculative future modeling active", checked: true },
        { label: "Risk of severe disappointment: HIGH", checked: true },
        { label: "Reality-check protocol bypassed", checked: true }
      ];
      incidentSummary = `Subject is harboring unauthorized expectations regarding future events. These expectations are not supported by historical data or current socio-economic trends. The Subject is actively projecting positive outcomes without administrative backing.`;
      officerRemarks = `Hope is a highly contagious and unstable compound. If left unchecked, it could lead to disappointment-induced systemic failure. Recommend immediate application of historical precedents to neutralize optimism.`;
      recommendedActions = [
        "Administer a heavy dose of statistical probability.",
        "Remind Subject of previous failed initiatives (see Files 1998 through 2024).",
        "Enforce a mandatory 'Expectation Cap' of 10%."
      ];
      status = 'DENIED';
      break;

    default:
      checkboxes = [
        { label: "Routine human experience logged", checked: true },
        { label: "Standard emotional output recorded", checked: true },
        { label: "Systemic equilibrium maintained", checked: true },
        { label: "Further investigation required", checked: false }
      ];
      incidentSummary = `An unspecified emotional event has been reported by the Subject. The description provided contains highly subjective, non-quantifiable terminology. The event has been translated into standard administrative metrics for processing.`;
      officerRemarks = `The Subject's narrative was highly disorganized and filled with irrelevant emotional adjectives. After stripping the emotional noise, the event was classified as a routine adjustment anomaly.`;
      recommendedActions = [
        "File under 'Miscellaneous Human Incidents'.",
        "Instruct Subject to use standardized forms for all future emotional outputs.",
        "Monitor for recurring anomalies."
      ];
      status = 'PENDING REVIEW';
      break;
  }

  // Customize the incident summary slightly with user's actual words if possible, but keep it sterile
  // We can inject a sanitized version of their input or reference it
  const sanitizedInputSnippet = input.length > 60 ? `"${input.substring(0, 60)}..."` : `"${input}"`;
  incidentSummary = `Regarding the Subject's submission: ${sanitizedInputSnippet}. ${incidentSummary}`;

  // Generate processing timeline
  const processingTimeline = [
    { step: "Submission Received & Logged", date: formattedDate, status: "COMPLETED" },
    { step: "Emotional Noise Filtering", date: formattedDate, status: "COMPLETED" },
    { step: "Clinical Translation Protocol", date: formattedDate, status: "COMPLETED" },
    { step: "Departmental Review & Assessment", date: formattedDate, status: "IN PROGRESS" },
    { step: "Final Administrative Determination", date: "PENDING", status: "QUEUED" }
  ];

  // Officer Sign-off
  const officers = [
    { name: "Officer J. Vance", title: "Senior Attachment Auditor" },
    { name: "Director M. Sterling", title: "Chief of Bereavement Allocation" },
    { name: "Inspector K. Geller", title: "Existential Compliance Officer" },
    { name: "Supervisor L. Thorne", title: "Cognitive Realignment Specialist" },
    { name: "Auditor A. Pendelton", title: "Interpersonal Risk Assessor" }
  ];
  const signOff = {
    ...officers[Math.floor(Math.random() * officers.length)],
    signatureCode: `SIG-${Math.floor(Math.random() * 90000) + 10000}-X`
  };

  return {
    formNumber,
    referenceCode,
    departmentName: department,
    filingDate: formattedDate,
    classificationLevel,
    documentType: docType,
    subjectName: "CITIZEN-REF-9928",
    checkboxes,
    incidentSummary,
    officerRemarks,
    status,
    processingTimeline,
    recommendedActions,
    signOff
  };
};
