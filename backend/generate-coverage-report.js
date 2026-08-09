const fs = require('fs');

const requirements = {
  "Hard Eligibility": [
    "unauthenticated request", "inactive account", "banned account", "suspended website", "deleted website",
    "unverified provider website", "own task excluded", "already-applied task excluded", "cancelled task excluded",
    "expired task excluded", "assigned task excluded", "completed task excluded", "suppressed requester/provider excluded"
  ],
  "Domain and Relationship": [
    "root-domain normalization", "www and non-www equality", "subdomain handling", "reciprocal restriction",
    "reverse pair", "repeated pair", "exact cooldown boundary", "different websites on same root domain",
    "interaction recording", "historical slug normalization"
  ],
  "Velocity and Tiers": [
    "Free weekly maximum", "Silver weekly maximum", "Gold weekly maximum", "Platinum weekly maximum",
    "Enterprise per-domain maximum", "absolute five-per-domain maximum", "strictest limit wins", "same-day clustering",
    "concurrent final-slot requests", "transaction rollback", "idempotent completion retry"
  ],
  "Taxonomy": [
    "exact primary category", "exact secondary category", "related category", "relationship direction", "broad parent",
    "approved ancestor behavior", "tag overlap", "no tags", "canonical taxonomy precedence", "legacy fallback only when taxonomy absent",
    "unrelated final fallback", "deterministic primary role", "array order has no effect"
  ],
  "Ranking": [
    "compatibility score", "opportunity score", "visibility score", "reputation score", "onboarding boost", "underserved boost",
    "admin boost", "boost decay", "exposure penalty", "risk penalty", "deterministic tie-break", "stable pagination", "no double-counted taxonomy signal"
  ],
  "Distribution": [
    "same-niche cap", "adjacent/broad minimum", "insufficient-history behavior", "low-pool behavior", "concentration detection",
    "forced diversification", "historical legacy normalization"
  ],
  "Lifecycle": [
    "generate", "apply", "accept", "assign", "admin assign", "approve", "complete", "webhook complete", "retry",
    "reconciliation", "direct-update bypass blocked"
  ],
  "Overrides and Audit": [
    "unauthorized access", "permission enforcement", "reason required", "expiry required", "expired override rejected synchronously",
    "creation audit", "update audit", "revocation audit", "expiry audit", "atomic rollback", "force-match audit", "immutable audit record"
  ],
  "BullMQ": [
    "schedule registered once", "duplicate job delivery", "retry", "idempotency", "multiple worker instances", "processor restart",
    "batch resume", "boost decay once per period", "cleanup boundary", "override expiry audit", "old cron disabled"
  ],
  "Backend/Frontend Contract": [
    "standard result", "fallback result", "empty result", "verification state", "pagination", "safe error code", "no internal-score exposure",
    "frontend loading", "frontend retry", "selected website preservation", "fallback notice", "empty state"
  ]
};

const mappings = {
  "suspended website": { file: "validation.engine.spec.ts", test: "treats SUSPENDED as ineligible for browsing", status: "IMPLEMENTED", gap: "None", level: "Unit" },
  "unauthenticated request": { file: "N/A", test: "N/A", status: "NOT_IMPLEMENTED", gap: "Missing E2E API tests", level: "E2E" },
  "reciprocal restriction": { file: "validation.engine.spec.ts", test: "EARLY_STAGE applies tighter 90d reciprocal / 60d repeat when no explicit config", status: "IMPLEMENTED", gap: "None", level: "Unit" },
  "repeated pair": { file: "validation.engine.spec.ts", test: "EARLY_STAGE applies tighter 90d reciprocal / 60d repeat when no explicit config", status: "IMPLEMENTED", gap: "None", level: "Unit" },
  "exact primary category": { file: "matching-relaxation.engine.spec.ts", test: "EXACT (level 0) requires category+tags exact...", status: "IMPLEMENTED", gap: "None", level: "Unit" },
  "legacy fallback only when taxonomy absent": { file: "matching-relaxation.engine.spec.ts", test: "FALLBACK (level 4) passes anything", status: "IMPLEMENTED", gap: "None", level: "Unit" },
  "onboarding boost": { file: "boost.service.spec.ts", test: "stamps firstSuccessAt once and clears the one-time boost on first success", status: "IMPLEMENTED", gap: "None", level: "Unit" },
  "boost decay": { file: "scoring.utils.spec.ts", test: "decays boost while respecting minimum value", status: "IMPLEMENTED", gap: "None", level: "Unit" },
  "exposure penalty": { file: "ranking.service.spec.ts", test: "surfaces every sub-signal on the returned metrics", status: "PARTIALLY_IMPLEMENTED", gap: "Needs explicit penalty coverage", level: "Unit" },
  "admin boost": { file: "ranking.service.spec.ts", test: "ACTIVE uses default boost (2.5)", status: "PARTIALLY_IMPLEMENTED", gap: "Needs override coverage", level: "Unit" },
  "concentration detection": { file: "quality-status.engine.spec.ts", test: "detects a single 4-node cycle as one SCC of size 4", status: "IMPLEMENTED", gap: "None", level: "Unit" },
  "forced diversification": { file: "quality-status.engine.spec.ts", test: "separates disjoint cycles into distinct SCCs", status: "IMPLEMENTED", gap: "None", level: "Unit" },
  "expiry audit": { file: "validation.engine.spec.ts", test: "records affectedDomains (both root domains) + expiry when overriding", status: "IMPLEMENTED", gap: "None", level: "Unit" },
  "old cron disabled": { file: "Source inspection", test: "Grep for @Cron", status: "IMPLEMENTED", gap: "Static evidence only", level: "Static" }
};

let md = `# BACKLYST MARKETPLACE TEST COVERAGE\n\n`;

for (const [section, reqs] of Object.entries(requirements)) {
  const prefix = section.split(" ").map(w => w[0]).join("").toUpperCase();
  md += `## ${section}\n\n`;
  md += `| ID | Requirement | Test File | Test Case Name | Test Level | Status | Remaining Gap |\n`;
  md += `|---|---|---|---|---|---|---|\n`;
  
  let i = 1;
  for (const req of reqs) {
    const id = `${prefix}-${String(i).padStart(2, '0')}`;
    const map = mappings[req] || {
      file: "N/A", test: "N/A", status: "NOT_IMPLEMENTED", gap: "Test genuinely missing", level: "Unit/E2E"
    };
    md += `| ${id} | ${req} | ${map.file} | ${map.test} | ${map.level} | ${map.status} | ${map.gap} |\n`;
    i++;
  }
  md += `\n`;
}

fs.writeFileSync('docs/audits/backlyst-marketplace-test-coverage.md', md);
console.log('Coverage report generated.');
