/**
 * Advisor categories for Advisory Board members. Kept in step with
 * ADVISOR_CATEGORIES in altvivo-core/src/routes/admin.ts and the DB CHECK.
 * The label is shown on public profile cards; the scope text is for the admin CMS and letters only.
 */
export const ADVISOR_CATEGORIES = [
  { id: "SCIENTIFIC", label: "Scientific Advisor", scope: "Technical accuracy, R&D and validation methods, domain standards, publication strategy." },
  { id: "ACADEMIC", label: "Academic / Curriculum Advisor", scope: "Syllabus and regulator alignment (PCI, UGC, AICTE), learning outcomes, institutional pilots." },
  { id: "FINANCIAL", label: "Financial Advisor", scope: "Pricing, unit economics, budgets and cash flow, grants, fundraising and valuation." },
  { id: "REGULATORY", label: "Regulatory & Compliance Advisor", scope: "Statutory approvals, ethics (CCSEA, CDSCO, 3Rs), data privacy, certifications." },
  { id: "LEGAL_IP", label: "Legal & IP Advisor", scope: "Agreements, entity structure, copyright, patent and trademark strategy, licensing terms." },
  { id: "TECHNOLOGY", label: "Technology / Product Advisor", scope: "Architecture, AI/ML workflows, scalability, security, build-vs-buy, roadmap review." },
  { id: "GROWTH", label: "Business & Growth (GTM) Advisor", scope: "Sales channels, institutional outreach, positioning, strategic partnerships." },
] as const;

export type AdvisorCategory = (typeof ADVISOR_CATEGORIES)[number]["id"];

export const advisorCategoryLabel = (id: string) => ADVISOR_CATEGORIES.find((c) => c.id === id)?.label ?? id;
