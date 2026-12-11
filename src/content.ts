/** All site copy and data in one place. */

export const CONTACT_EMAIL = "hello@supercutstudios.com";

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  {
    id: "corporate",
    title: "Corporate Films",
    line: "Brand stories for customers, employees, partners and stakeholders.",
    image: "/img/enterprise-960.webp",
    formats: ["Brand films", "Product launches", "Company profiles", "Customer testimonials", "Campaign & social cut-downs"],
  },
  {
    id: "explainer",
    title: "Explainers",
    line: "Complex products and services, understood in ninety seconds.",
    image: "/img/loan-application.webp",
    formats: ["Product introductions", "Features & benefits", "Demonstrations", "Financial & insurance explainers", "Comparisons"],
  },
  {
    id: "industrial",
    title: "Industrial",
    line: "Processes, machines and safe work practices, shown clearly.",
    image: "/img/plant-960.webp",
    formats: ["Machine operation", "Maintenance procedures", "Workplace safety", "Installation guides", "Process films"],
  },
  {
    id: "training",
    title: "Training",
    line: "Onboarding and learning people actually finish.",
    image: "/img/cpr-960.webp",
    formats: ["Employee onboarding", "SOP videos", "Software training", "Compliance", "Internal communication"],
  },
  {
    id: "animation",
    title: "Animation",
    line: "Data, systems and ideas turned into motion.",
    image: "/img/ai-studio.webp",
    formats: ["2D animation", "Motion graphics", "Data visualisation", "Process animation", "Animated presentations"],
  },
];

export type CaseStudy = {
  id: string;
  client: string;
  industry: string;
  service: string;
  title: string;
  problem: string;
  urgent: string;
  did: string;
  result: string;
  metric: string;
  metricLabel: string;
  timeline: string;
  image: string;
  accent: string;
  tone: string;
};

/**
 * Case studies are FICTIONAL concept projects. Client names are invented and do not
 * refer to real companies. The UI labels every one of them as a concept, and the
 * figures are illustrative rather than audited client results.
 */
export const caseStudies: CaseStudy[] = [
  {
    id: "calder",
    client: "Calder & Rye Assurance",
    industry: "Insurance",
    service: "Corporate film",
    title: "A policy launch people could follow",
    problem:
      "A new life policy was being explained in forty pages of adviser notes. Customers and sales teams were reading the same document and reaching different conclusions about what was covered.",
    urgent:
      "The launch date was fixed by a regulatory calendar and the sales team had two weeks of briefings booked with no film to show.",
    did:
      "One family's week, shot documentary-style, with adviser interviews and motion-graphic overlays that separate cover from exclusions. Delivered as 60, 30 and 15-second cuts.",
    result:
      "Launch month saw more quote starts, and advisers reported fewer repeat questions about eligibility.",
    metric: "+42%",
    metricLabel: "quote starts",
    timeline: "5 weeks, concept to master",
    image: "/img/cases/policy-launch.webp",
    accent: "#1F4FFF",
    tone: "#16130f",
  },
  {
    id: "brightmoor",
    client: "Brightmoor Steel",
    industry: "Manufacturing",
    service: "Industrial film",
    title: "Lock-out, tag-out, on the plant floor",
    problem:
      "The lock-out/tag-out procedure lived in a binder. New operators learned it from whoever was on shift, so isolation steps varied line to line.",
    urgent:
      "Two near-misses in one quarter and an external safety audit booked six weeks out.",
    did:
      "Shot on the live line, isolating each energy source with animated overlays and supervisor narration, plus a three-minute refresher cut for shift handovers.",
    result:
      "Every line now works from the same sequence, and procedure errors fell in the following quarter's audit.",
    metric: "-27%",
    metricLabel: "procedure errors",
    timeline: "4 weeks",
    image: "/img/cases/plant-maintenance.webp",
    accent: "#E5385B",
    tone: "#0d1114",
  },
  {
    id: "aster",
    client: "Aster Valley Health",
    industry: "Healthcare",
    service: "Training film",
    title: "Hands-only CPR in four minutes",
    problem:
      "Hands-only CPR training was classroom-only. Community volunteers and non-clinical staff could not be reached at the scale the programme needed.",
    urgent:
      "A regional cardiac-response push had funding for a single quarter and needed a reusable asset, reviewed before release.",
    did:
      "Two-camera practical sessions filmed with real trainees, a metronome-led edit for compression rhythm, clinician review, and captioned versions for public screening.",
    result:
      "The film trained community volunteers across thirty sessions without needing a live instructor.",
    metric: "4,800",
    metricLabel: "volunteers trained",
    timeline: "3 weeks",
    image: "/img/cases/hands-only-cpr.webp",
    accent: "#0A84D6",
    tone: "#0c0f17",
  },
  {
    id: "fennix",
    client: "Fennix Drinks Co.",
    industry: "D2C beverage",
    service: "Brand film",
    title: "Three flavours, one loud launch",
    problem:
      "Three sparkling flavours were launching at once with no hero asset, and every channel was asking for its own version before the retail window opened.",
    urgent:
      "Retail listings were confirmed before the creative existed, and shelf dates do not move for a shoot.",
    did:
      "A hero film built around one kinetic product move, high-speed product photography, and a modular edit designed to output thirty platform cut-downs without a second shoot.",
    result:
      "Launch week drew the audience, and the range sold through its first production run.",
    metric: "2.4M",
    metricLabel: "views in week one",
    timeline: "6 weeks",
    image: "/img/cases/beverage-launch.webp",
    accent: "#E07B00",
    tone: "#160f0a",
  },
  {
    id: "quayline",
    client: "Quayline Logistics",
    industry: "Logistics",
    service: "Explainer",
    title: "From scan to doorstep",
    problem:
      "Customers misread tracking statuses, and support answered the same 'where is my parcel' questions every day in peak season.",
    urgent:
      "Peak season started in eight weeks and there was no time to retrain a temporary support team.",
    did:
      "An explainer following one parcel from warehouse scan to last mile, with animated milestones mapped to the live status labels and a script for support agents.",
    result:
      "The film, embedded on every tracking page, cut repeated questions in the first month.",
    metric: "-31%",
    metricLabel: "status tickets",
    timeline: "3 weeks",
    image: "/img/cases/logistics-tracking.webp",
    accent: "#0E9F7E",
    tone: "#0a1210",
  },
  {
    id: "meridian",
    client: "Meridian Lending",
    industry: "Fintech",
    service: "Explainer",
    title: "The application nobody abandons",
    problem:
      "Applicants dropped out at the verification step because they did not know what documents were needed or what happened next.",
    urgent:
      "A funding round was tied to a lower cost per approved application, and the drop-off was visible in the model.",
    did:
      "A step-by-step explainer from eligibility to decision, including a document checklist, embedded at the top of the application flow and cut down for paid social.",
    result:
      "Verification support calls fell at the same time as more applications were completed.",
    metric: "+22%",
    metricLabel: "completed applications",
    timeline: "4 weeks",
    image: "/img/cases/loan-application.webp",
    accent: "#1F4FFF",
    tone: "#12101a",
  },
  {
    id: "northline",
    client: "Northline Telecom",
    industry: "Telecom",
    service: "Animation",
    title: "The yearly budget, explained once",
    problem:
      "Department heads built annual budgets in seven different spreadsheet formats, so finance spent the first month reconciling instead of planning.",
    urgent:
      "The budget cycle opened in five weeks and the internal course had to launch with it.",
    did:
      "An animated infographic covering goals, revenue forecasts, cost lines and review gates, paired with a one-page template that matched the film frame for frame.",
    result:
      "With the template now the default, four thousand staff completed the internal course.",
    metric: "86%",
    metricLabel: "course completion",
    timeline: "5 weeks",
    image: "/img/cases/yearly-budget.webp",
    accent: "#E07B00",
    tone: "#101320",
  },
  {
    id: "halcyon",
    client: "Halcyon Capital",
    industry: "Fintech",
    service: "Video campaign",
    title: "Trust, not hype",
    problem:
      "A new investing app was being judged on trust, and acquisition costs were climbing as the category got louder.",
    urgent:
      "Paid social spend was due to scale in three weeks, and the existing creative was not converting.",
    did:
      "A series of educational ads featuring trusted financial voices, one message per film, and twelve variants built for structured creative testing.",
    result:
      "The explainer became the always-on asset, and acquisition cost fell across the campaign.",
    metric: "-45%",
    metricLabel: "cost per acquisition",
    timeline: "8 weeks",
    image: "/img/cases/investing-app.webp",
    accent: "#0A84D6",
    tone: "#0c1016",
  },
  {
    id: "beacon",
    client: "Beacon Mutual",
    industry: "Insurance",
    service: "Explainer",
    title: "What happens after you claim",
    problem:
      "Claimants called support because they did not know what happened after they reported a claim, or which documents were still outstanding.",
    urgent:
      "The claims team was already at capacity two weeks before storm season.",
    did:
      "A step-by-step claims journey covering notification, documents, assessment and decision, with policy-specific variants embedded in the claim confirmation email.",
    result:
      "Fewer status calls per claim freed the team for complex cases during the surge.",
    metric: "-41%",
    metricLabel: "status calls",
    timeline: "4 weeks",
    image: "/img/cases/insurance-claims.webp",
    accent: "#E5385B",
    tone: "#170f12",
  },
  {
    id: "orin",
    client: "Orin Precision",
    industry: "Manufacturing",
    service: "Corporate film",
    title: "Capability, not catalogue",
    problem:
      "Procurement teams could not tell what the plant could actually make from a website full of product photos and tolerance tables.",
    urgent:
      "A trade fair in seven weeks would be the first meeting with most of the target accounts.",
    did:
      "A capability film following material through approved production stages, engineer interviews, and verified quality-process detail, built for booth loop and email follow-up.",
    result:
      "Sales now open technical conversations with the film, turning the fair into qualified enquiries.",
    metric: "38",
    metricLabel: "qualified enquiries",
    timeline: "5 weeks",
    image: "/img/cases/corporate-manufacturing.webp",
    accent: "#1F4FFF",
    tone: "#12140f",
  },
  {
    id: "vale",
    client: "Vale Health Partners",
    industry: "Healthcare",
    service: "Training film",
    title: "Privacy induction people remember",
    problem:
      "Patient-information induction was a slide deck that staff clicked through without reading, so the same access mistakes kept recurring.",
    urgent:
      "An accreditation review was scheduled in two months and induction evidence had to be defensible.",
    did:
      "Scenario-based modules on identity checks, appropriate access, discreet communication and incident reporting, reviewed against the provider's policies and built for short shift gaps.",
    result:
      "Induction completion rose across clinical and admin staff, with incident reporting up as a leading indicator.",
    metric: "96%",
    metricLabel: "induction completion",
    timeline: "4 weeks",
    image: "/img/cases/training-healthcare.webp",
    accent: "#0A84D6",
    tone: "#0d1118",
  },
  {
    id: "ledgerline",
    client: "Ledgerline",
    industry: "Fintech",
    service: "Animation",
    title: "A payment dashboard in motion",
    problem:
      "Merchants could not interpret settlement and fee reports, so support walked customers through the same dashboard one call at a time.",
    urgent:
      "A merchant self-serve launch was six weeks away and the reporting screens were already built.",
    did:
      "An animated dashboard tour using fictional figures, following a payment from transaction to settlement, including refund and exception states.",
    result:
      "The film now handles the first explanation, and demo requests rose from the merchant portal.",
    metric: "2.6x",
    metricLabel: "demo requests",
    timeline: "3 weeks",
    image: "/img/cases/animation-fintech.webp",
    accent: "#0E9F7E",
    tone: "#0b1214",
  },
];

export const process = [
  { n: "01", title: "Discover", text: "We learn the audience, the message and what must change after people watch." },
  { n: "02", title: "Concept & script", text: "One clear idea, a script and a board you can approve in days, not weeks." },
  { n: "03", title: "Produce", text: "Crew, cast, locations and animation, run by one producer from first call to wrap." },
  { n: "04", title: "Edit & refine", text: "Cut, grade, sound and motion graphics, with review rounds built into the schedule." },
  { n: "05", title: "Launch", text: "Masters, platform cut-downs and captions, delivered ready to publish." },
];

export const kit = [
  {
    id: "lens",
    label: "Cinematography",
    title: "Shot like cinema",
    text: "Cinema cameras, prime lenses and lighting crews on every live-action shoot.",
    node: "Lens",
  },
  {
    id: "monitor",
    label: "Live review",
    title: "You see it on set",
    text: "Remote client monitoring, so approvals happen while we are still filming.",
    node: "Monitor",
  },
  {
    id: "matte",
    label: "Grade & finish",
    title: "Finished in-house",
    text: "Edit, colour, sound and motion graphics under one roof, so nothing gets lost in hand-offs.",
    node: "MatteBox",
  },
  {
    id: "rec",
    label: "Turnaround",
    title: "Concept in 24 hours",
    text: "Share a brief and receive a written creative concept within one working day, free.",
    node: "Body",
  },
];

export const faqs = [
  {
    q: "How long does a corporate film take?",
    a: "Most projects run three to six weeks from approved concept to final delivery. Animation-only work can be faster.",
  },
  {
    q: "Do you work outside our city?",
    a: "Yes. We travel with a core crew and hire local specialists where it makes sense.",
  },
  {
    q: "What does the free concept include?",
    a: "A short written treatment: the core idea, the structure, a tone reference and a suggested format. No commitment.",
  },
  {
    q: "Can you handle regulated content?",
    a: "We build legal, compliance and subject-expert review into the schedule for banking, insurance, healthcare and industrial safety work.",
  },
];

export const projectTypes = ["Corporate film", "Explainer", "Industrial", "Training", "Animation", "Not sure yet"];
export const budgets = ["Under $10k", "$10k–$25k", "$25k–$50k", "$50k+"];
export const timelines = ["ASAP", "1–2 months", "3+ months", "Flexible"];
