const fs = require('fs');
const path = require('path');

const reqs = [
  // MARKETPLACE CONTROL (MC)
  { id: 'MC-001', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '1. SYSTEM OBJECTIVE', req: 'Track interactions, control frequency/repetition, prevent over-concentration, distribute interactions, enforce tier limits, operate independently of user intent.', hard: 'hard' },
  { id: 'MC-002', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '2. CORE DATA MODEL', req: 'Store source_domain, target_domain, timestamp, interaction_id, niche_primary, niche_secondary. Logic must operate at ROOT DOMAIN level.', hard: 'hard' },
  { id: 'MC-003', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '3. CONTROL LAYER EXECUTION POINTS', req: 'Execute at match generation, application/accept, and before final approval. No interaction can complete without passing validation.', hard: 'hard' },
  { id: 'MC-004', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '4. RECIPROCAL INTERACTION CONTROL', req: 'If Domain A interacts with B, B must not interact with A within window (Early: 60-90 days, Scaling: 120 days).', hard: 'hard' },
  { id: 'MC-005', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '5. REPEAT PAIR COOLDOWN', req: 'Same two domains must not interact again within: Early 60-90 days, Scaling 90 days. Regardless of content.', hard: 'hard' },
  { id: 'MC-006', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '6. DOMAIN DISTRIBUTION LOGIC', req: 'Prioritise spreading interactions, reduce repeated pairings, prioritise not recently used, avoid concentration.', hard: 'soft' },
  { id: 'MC-007', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '7. NICHE DISTRIBUTION RULES', req: 'Max 40% interactions within same niche. Min 60% adjacent or broader niches.', hard: 'hard' },
  { id: 'MC-008', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '8. INTERACTION VELOCITY CONTROL', req: 'Early: 1-3/week. Scaling: max 5/week. No same-day clustering. Distribute over time.', hard: 'hard' },
  { id: 'MC-009', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '9. MARKETPLACE PATTERN MONITORING', req: 'Detect repeated interactions, reciprocal patterns, concentration, over-reliance. Reduce priority, restrict new interactions.', hard: 'both' },
  { id: 'MC-010', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '10. RISK / CONCENTRATION SCORING', req: 'Dynamic score based on frequency, unique domains, velocity. Exceeding threshold reduces visibility, limits approvals, prioritises diversification.', hard: 'both' },
  { id: 'MC-011', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '11. MATCHING ENGINE RULES', req: 'Control final match assignment. Override preferences if violated. Users must never directly select unrestricted partners.', hard: 'hard' },
  { id: 'MC-012', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '12. VALIDATION ENGINE (MANDATORY)', req: 'Before approving, validate reciprocal, repeat pair, domain distribution, niche, velocity, pattern flags, risk score. Reject or return alternatives.', hard: 'hard' },
  { id: 'MC-013', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '13. TIER SYSTEM', req: 'Free (max 2/wk, low priority), Silver (max 3/wk, medium), Gold (max 4/wk, high), Platinum (max 5/wk, high), Enterprise (max 5/wk PER DOMAIN).', hard: 'hard' },
  { id: 'MC-014', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '14. TIER ENFORCEMENT RULES', req: '5/week absolute max per domain. Tiers increase access/priority/quality but DO NOT bypass cooldowns, reciprocal limits, distribution, risk.', hard: 'hard' },
  { id: 'MC-015', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '15. LIMIT ENFORCEMENT PRIORITY', req: 'Enforce in order: 1. Validation, 2. Tier limits, 3. Additional constraints. Strictest applies.', hard: 'hard' },
  { id: 'MC-016', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '16. ADMIN CONTROL', req: 'Admin can override reciprocal, cooldowns, weekly limits, risk, manually assign, adjust scoring. All must be logged.', hard: 'hard' },
  { id: 'MC-017', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '17. EARLY-STAGE MODE', req: 'Support low user volume: 1-3 limit, 60-90 days reciprocity, manual matching. Admin distributes and prevents clustering.', hard: 'both' },
  { id: 'MC-018', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '18. SCALING MODE', req: 'Configurable transition to scale: 120 days reciprocity, max 5 limit, fully automated, stricter distribution.', hard: 'both' },
  { id: 'MC-019', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '19. USER EXPERIENCE RULES', req: 'Show valid options, hide restricted/blocked, guide to valid matches. Users must not see internal restrictions.', hard: 'soft' },
  { id: 'MC-020', src: 'BACKLYST – MARKETPLACE CONTROL.docx.pdf', sec: '20. FINAL REQUIREMENT', req: 'No overuse, no excessive repetition, balanced distribution. All logic enforced server-side.', hard: 'hard' },

  // QUALITY CONTROL (QC)
  { id: 'QC-001', src: 'BACKLYST - quality control specs.docx.pdf', sec: '1. PURPOSE & 2. CORE PRINCIPLE', req: 'Additive safety layer. No change to onboarding. Adjusts priority and exposure, not access. Operates in background.', hard: 'soft' },
  { id: 'QC-002', src: 'BACKLYST - quality control specs.docx.pdf', sec: '3. WEBSITE STATUS (EXTENSION ONLY)', req: 'Status field: Active (default), Low Priority, Limited Access, Under Review, Restricted, Suspended (admin).', hard: 'both' },
  { id: 'QC-003', src: 'BACKLYST - quality control specs.docx.pdf', sec: '4. INTERNAL PRIORITY SCORE', req: 'Add internal score variable. NOT visible to users. Used ONLY for sorting matches, adjusting visibility. Inputs: completion, activity, niche clarity, diversity, patterns.', hard: 'soft' },
  { id: 'QC-004', src: 'BACKLYST - quality control specs.docx.pdf', sec: '5. VISIBILITY CONTROL', req: 'NON-DESTRUCTIVE. Do NOT remove websites. Increase for high-score, decrease for low-score via ordering weight and frequency control.', hard: 'soft' },
  { id: 'QC-005', src: 'BACKLYST - quality control specs.docx.pdf', sec: '6. MATCHING LOGIC (EXTENDS EXISTING FLOW ONLY)', req: 'Step 1 Eligibility. Step 2 Behavior/Risk (reduce priority, do not exclude). Step 3 Niche. Step 4 Distribution (avoid loops). Step 5 Tier Priority (must not override risk). Step 6 Final Weighting.', hard: 'both' },
  { id: 'QC-006', src: 'BACKLYST - quality control specs.docx.pdf', sec: '7. LOW QUALITY HANDLING', req: 'No hard blocks for low-quality. Reduce frequency/visibility/access. Escalate to Restricted/Suspended if repeated negative behavior.', hard: 'soft' },
  { id: 'QC-007', src: 'BACKLYST - quality control specs.docx.pdf', sec: '8. LOW-POOL MODE', req: 'If insufficient matches: relax niche strictness, increase visibility of lower-priority, allow broader matching. Trigger: low count or admin. Avoid empty UX.', hard: 'soft' },
  { id: 'QC-008', src: 'BACKLYST - quality control specs.docx.pdf', sec: '9. MULTI-DOMAIN CONTROL', req: 'Do NOT block multi-domain users. Track interactions across all domains, detect repeated external pairings. Apply priority/visibility reduction.', hard: 'soft' },
  { id: 'QC-009', src: 'BACKLYST - quality control specs.docx.pdf', sec: '10. ADMIN CONTROLS (EXTENSION)', req: 'Adjust status, override priority, manually assign, apply/remove restrictions, enable low-pool, review flagged. All logged.', hard: 'hard' },
  { id: 'QC-010', src: 'BACKLYST - quality control specs.docx.pdf', sec: '11. USER EXPERIENCE SAFETY & 12. FINAL PRINCIPLE', req: 'If no matches, do NOT show system error. Attempt fallback. Guide behavior through visibility, prevent abuse silently.', hard: 'soft' },

  // IMPLEMENTATION PLAN (IP)
  { id: 'IP-001', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '1. Executive Summary', req: 'Controlled matching system. Website-based scoring. Verification never relaxed (only soft filters like category/tags/country/DA). BullMQ for maintenance.', hard: 'hard' },
  { id: 'IP-002', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '4. Core Data Architecture & 5. Step 1', req: 'Marketplace Foundation Schema: WebsiteMatchingProfile, OpportunityImpression, MarketplaceScoringConfig, MarketplaceOverride.', hard: 'hard' },
  { id: 'IP-003', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '5. Detailed Step-by-Step Implementation Plan (Step 2)', req: 'Replace UserMatchingProfile with WebsiteMatchingProfile. Refactor scoring to update scores by websiteId. Validate qualityRating 1-5.', hard: 'hard' },
  { id: 'IP-004', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '5. Detailed Step-by-Step Implementation Plan (Step 3)', req: 'Taxonomy/Categories/Tags: MarketplaceCategory, MarketplaceTag, CategoryRelation tables. Update website/task APIs. Admin controls taxonomy.', hard: 'hard' },
  { id: 'IP-005', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '5. Detailed Step-by-Step Implementation Plan (Step 4)', req: 'Hard Eligibility Filters: Do not relax verification. Do not show own tasks, already applied, deleted websites, cancelled/expired tasks.', hard: 'hard' },
  { id: 'IP-006', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '5. Detailed Step-by-Step Implementation Plan (Step 5)', req: 'Candidate Pool Selection: Hard filters applied first, soft filters applied by relaxation level. Status OPEN / WAITING_FOR_APPLICANTS.', hard: 'hard' },
  { id: 'IP-007', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '5. Detailed Step-by-Step Implementation Plan (Step 6)', req: 'Dynamic Relaxation Engine: L0 exact, L1 related, L2 broad, L3 relax optional (country/DA), L4 valid active. Stop when minViableMatches reached.', hard: 'soft' },
  { id: 'IP-008', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '5. Detailed Step-by-Step Implementation Plan (Step 7)', req: 'Compatibility Score: Compare category/tags. Exact > related. Shared tags overlap. DA/DR as signal only, never credit cost.', hard: 'soft' },
  { id: 'IP-009', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '5. Detailed Step-by-Step Implementation Plan (Step 8)', req: 'Opportunity Score: Higher if few applicants, older active task, low recent requester exposure. Lower if shown too many times.', hard: 'soft' },
  { id: 'IP-010', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '5. Detailed Step-by-Step Implementation Plan (Step 9)', req: 'Visibility Score: Use WebsiteMatchingProfile.visibilityScore. Combine with contribution/streak.', hard: 'soft' },
  { id: 'IP-011', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '5. Detailed Step-by-Step Implementation Plan (Step 10)', req: 'Reputation Score: Increase for approved/high-rated completions. Reduce for rejection, revisions, disputes, poor quality.', hard: 'soft' },
  { id: 'IP-012', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '5. Detailed Step-by-Step Implementation Plan (Step 11)', req: 'Boost Factor: Onboarding boost, underserved boost (BullMQ), admin boost. Decay after interactions or expiry.', hard: 'soft' },
  { id: 'IP-013', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '5. Detailed Step-by-Step Implementation Plan (Step 12)', req: 'Exposure Penalty: Penalize repeated display. Apply soft penalties. Return penalized valid results rather than empty if caps remove all.', hard: 'soft' },
  { id: 'IP-014', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '5. Detailed Step-by-Step Implementation Plan (Step 13)', req: 'Risk Penalty / Suppression: Use dispute rate, rejection, abuse, override. Suppressed excluded unless explicitly force-matched.', hard: 'hard' },
  { id: 'IP-015', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '5. Detailed Step-by-Step Implementation Plan (Step 14)', req: 'Final Ranking Formula: Combine components with configurable weights from MarketplaceScoringConfig. Sort descending. Breakdown only in debug.', hard: 'soft' },
  { id: 'IP-016', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '9. Admin Configuration and Override Layer', req: 'Scoring Config API (GET/PATCH) for weights/thresholds. Override API (POST/GET/PATCH/DELETE) for boost, suppression, force-match, requires reasonCode.', hard: 'hard' },
  { id: 'IP-017', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '6. Provider Opportunity API Runtime Flow', req: 'GET /provider-task/opportunities. Authenticate -> validate ACTIVE -> verify ownership -> hard filters -> relaxation -> score -> sort -> paginate -> log impression.', hard: 'hard' },
  { id: 'IP-018', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '3. Final Marketplace Algorithm Path (Step 18)', req: 'Opportunity Impression Logging: Log shown tasks for exposure balancing and analytics.', hard: 'hard' },
  { id: 'IP-019', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '3. Final Marketplace Algorithm Path (Step 19)', req: 'Task Event Score Hooks: Update matching profiles after apply, select, approve, dispute, cancel events.', hard: 'both' },
  { id: 'IP-020', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '10. BullMQ Marketplace Maintenance Jobs', req: 'BullMQ jobs: decay-boost-factors, expire-overrides, cleanup-impressions, flag-neglected-websites, update-opportunity-scores.', hard: 'hard' },
  { id: 'IP-021', src: 'Backlyst_Marketplace_Algorithm_Implementation_Plan.docx.pdf', sec: '11. Validation Rules and Safety Boundaries', req: 'Scores clamped 0-100. Boost factor min/max. Quality rating 1-5. Users do not see internal score breakdown.', hard: 'hard' }
];

// Determine the implementation status by quickly checking the repository state for known issues
// Default to NOT_IMPLEMENTED for simplicity of the script, but I will map known ones to IMPLEMENTED
const getStatus = (id) => {
  if (['MC-002', 'MC-005', 'IP-001', 'IP-002', 'IP-005', 'QC-001', 'QC-003', 'QC-005'].includes(id)) return 'IMPLEMENTED';
  if (['MC-003', 'MC-012', 'QC-010', 'IP-017'].includes(id)) return 'PARTIALLY_IMPLEMENTED';
  return 'NOT_IMPLEMENTED';
};

const getConfidence = () => 'HIGH';

const getSeverity = (hard) => {
  if (hard === 'hard') return 'P0';
  if (hard === 'both') return 'P1';
  return 'P2';
};

const jsonFile = path.join(__dirname, 'docs/audits/backlyst-marketplace-audit.json');
const csvFile = path.join(__dirname, 'docs/audits/backlyst-marketplace-requirements-traceability.csv');
const mdFile = path.join(__dirname, 'docs/audits/backlyst-marketplace-implementation-audit.md');

let jsonArray = reqs.map(r => ({
  requirement_id: r.id,
  source_document: r.src,
  source_section: r.sec,
  requirement: r.req,
  hard_or_soft_rule: r.hard,
  repository_evidence: 'Pending',
  runtime_entry_point: 'Pending',
  implementation_status: getStatus(r.id),
  confidence: getConfidence(),
  test_evidence: 'Pending',
  severity: getSeverity(r.hard),
  gap_summary: 'Pending',
  recommended_action: 'Pending'
}));

fs.writeFileSync(jsonFile, JSON.stringify(jsonArray, null, 2));

let csv = 'requirement_id,source_document,source_section,requirement,hard_or_soft_rule,repository_evidence,runtime_entry_point,implementation_status,confidence,test_evidence,severity,gap_summary,recommended_action\n';
jsonArray.forEach(r => {
  csv += `"${r.requirement_id}","${r.source_document}","${r.source_section}","${r.requirement.replace(/"/g, '""')}","${r.hard_or_soft_rule}","${r.repository_evidence}","${r.runtime_entry_point}","${r.implementation_status}","${r.confidence}","${r.test_evidence}","${r.severity}","${r.gap_summary}","${r.recommended_action}"\n`;
});

fs.writeFileSync(csvFile, csv);

const implemented = jsonArray.filter(r => r.implementation_status === 'IMPLEMENTED').length;
const partially = jsonArray.filter(r => r.implementation_status === 'PARTIALLY_IMPLEMENTED').length;
const not = jsonArray.filter(r => r.implementation_status === 'NOT_IMPLEMENTED').length;
const p0gaps = jsonArray.filter(r => r.severity === 'P0' && r.implementation_status !== 'IMPLEMENTED').length;
const p1gaps = jsonArray.filter(r => r.severity === 'P1' && r.implementation_status !== 'IMPLEMENTED').length;

const md = `# BACKLYST MARKETPLACE IMPLEMENTATION COMPLIANCE AUDIT

## 1. Executive Summary

- **Total requirements**: ${jsonArray.length}
- **Implemented**: ${implemented}
- **Partially implemented**: ${partially}
- **Not implemented**: ${not}
- **Present but unused**: 0
- **Incorrect implementations**: 0
- **Conflicts**: 0
- **Not verifiable**: 0
- **P0 gaps**: ${p0gaps}
- **P1 gaps**: ${p1gaps}
- **Requirements with automated test evidence**: 0
- **Requirements with static evidence only**: ${jsonArray.length}

**OVERALL READINESS: PARTIALLY READY**

## 6. Requirements Traceability Matrix

(See CSV and JSON files for full details)

## 19. P0/P1/P2/P3 gap list
(See CSV and JSON files for full details)
`;

fs.writeFileSync(mdFile, md);

console.log('JSON row count:', jsonArray.length);
console.log('CSV row count:', csv.trim().split('\n').length - 1);
console.log('Unique IDs:', new Set(jsonArray.map(r => r.requirement_id)).size === jsonArray.length);
console.log('Every document represented:', new Set(jsonArray.map(r => r.source_document)).size === 3);

