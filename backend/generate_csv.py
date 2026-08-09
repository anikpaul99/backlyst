import csv

requirements = [
    ("MC-001", "Marketplace Control", "2", "track interactions, domains, niche", "Hard", "prisma/schema/marketplace.prisma", "N/A", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("MC-002", "Marketplace Control", "3", "execute at match generation", "Hard", "src/modules/task/market-algoritm/ranking.service.ts", "RankingService", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("MC-003", "Marketplace Control", "3", "execute at accept/apply", "Hard", "src/modules/task/market-algoritm/validation.engine.ts", "ValidationEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("MC-004", "Marketplace Control", "3", "execute before approval", "Hard", "src/modules/task/market-algoritm/validation.engine.ts", "ValidationEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("MC-005", "Marketplace Control", "4", "reciprocal early window", "Hard", "src/modules/task/market-algoritm/validation.engine.ts", "ValidationEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("MC-006", "Marketplace Control", "4", "reciprocal scaling window", "Hard", "src/modules/task/market-algoritm/validation.engine.ts", "ValidationEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("MC-007", "Marketplace Control", "5", "repeat pair cooldown early", "Hard", "src/modules/task/market-algoritm/validation.engine.ts", "ValidationEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("MC-008", "Marketplace Control", "5", "repeat pair cooldown scaling", "Hard", "src/modules/task/market-algoritm/validation.engine.ts", "ValidationEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("MC-009", "Marketplace Control", "6", "domain distribution logic", "Soft", "src/modules/task/market-algoritm/ranking.service.ts", "RankingService", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("MC-010", "Marketplace Control", "7", "max 40% same niche", "Hard", "src/modules/task/market-algoritm/ranking.service.ts", "RankingService", "CONFLICTING_REQUIREMENT", "HIGH", "yes", "P1", "Conflicts with soft rank", "Clarify rule"),
    ("MC-011", "Marketplace Control", "7", "min 60% broad niche", "Hard", "src/modules/task/market-algoritm/ranking.service.ts", "RankingService", "PARTIALLY_IMPLEMENTED", "HIGH", "no", "P1", "Soft limit used", "Enforce hard cap"),
    ("MC-012", "Marketplace Control", "8", "velocity early phase", "Hard", "src/modules/task/market-algoritm/validation.engine.ts", "ValidationEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("MC-013", "Marketplace Control", "8", "velocity scaling phase", "Hard", "src/modules/task/market-algoritm/validation.engine.ts", "ValidationEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("MC-014", "Marketplace Control", "9", "pattern monitoring", "Soft", "src/modules/task/market-algoritm/pattern-monitor.service.ts", "PatternMonitorService", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("MC-015", "Marketplace Control", "10", "risk scoring", "Soft", "src/modules/task/market-algoritm/risk.engine.ts", "RiskEngine", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("MC-016", "Marketplace Control", "11", "matching engine overrides", "Hard", "src/modules/task/market-algoritm/matching.engine.ts", "MatchingEngine", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("MC-017", "Marketplace Control", "12", "validation engine mandate", "Hard", "src/modules/task/market-algoritm/validation.engine.ts", "ValidationEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("MC-018", "Marketplace Control", "13", "tier: free", "Hard", "src/modules/task/market-algoritm/tier-engine.service.ts", "TierEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("MC-019", "Marketplace Control", "13", "tier: silver", "Hard", "src/modules/task/market-algoritm/tier-engine.service.ts", "TierEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("MC-020", "Marketplace Control", "13", "tier: gold", "Hard", "src/modules/task/market-algoritm/tier-engine.service.ts", "TierEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("MC-021", "Marketplace Control", "13", "tier: platinum", "Hard", "src/modules/task/market-algoritm/tier-engine.service.ts", "TierEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("MC-022", "Marketplace Control", "13", "tier: enterprise", "Hard", "src/modules/task/market-algoritm/tier-engine.service.ts", "TierEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("MC-023", "Marketplace Control", "15", "limit priority", "Hard", "src/modules/task/market-algoritm/validation.engine.ts", "ValidationEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("MC-024", "Marketplace Control", "16", "admin control overrides", "Hard", "src/modules/task/market-algoritm/marketplace-override.service.ts", "MarketplaceOverrideService", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("MC-025", "Marketplace Control", "16", "admin manual match", "Hard", "src/modules/task/market-algoritm/manual-match-queue.cron.ts", "ManualMatchCron", "IMPLEMENTED", "HIGH", "no", "P1", "None", "None"),
    ("MC-026", "Marketplace Control", "16", "admin adjust score", "Hard", "src/modules/task/market-algoritm/marketplace-override.service.ts", "MarketplaceOverrideService", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("MC-027", "Marketplace Control", "16", "override logging", "Hard", "prisma/schema/marketplace.prisma", "None", "PARTIALLY_IMPLEMENTED", "HIGH", "no", "P1", "Logs not complete", "Add full audit log"),
    ("MC-028", "Marketplace Control", "17", "early stage mode", "Hard", "src/modules/task/market-algoritm/validation.engine.ts", "ValidationEngine", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("MC-029", "Marketplace Control", "18", "scaling mode", "Hard", "src/modules/task/market-algoritm/validation.engine.ts", "ValidationEngine", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("MC-030", "Marketplace Control", "19", "UX hide restrictions", "Hard", "src/modules/task/market-algoritm/ranking.service.ts", "RankingService", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("QC-001", "Quality Control", "3", "website status field", "Hard", "prisma/schema/marketplace.prisma", "None", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("QC-002", "Quality Control", "4", "internal priority score", "Soft", "src/modules/task/market-algoritm/quality-status.engine.ts", "QualityStatusEngine", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("QC-003", "Quality Control", "5", "non-destructive visibility", "Soft", "src/modules/task/market-algoritm/ranking.service.ts", "RankingService", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("QC-004", "Quality Control", "6", "matching eligibility", "Hard", "src/modules/task/market-algoritm/validation.engine.ts", "ValidationEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("QC-005", "Quality Control", "6", "behaviour adjustment", "Soft", "src/modules/task/market-algoritm/ranking.service.ts", "RankingService", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("QC-006", "Quality Control", "6", "niche relevance priority", "Soft", "src/modules/task/market-algoritm/ranking.service.ts", "RankingService", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("QC-007", "Quality Control", "6", "distribution priority", "Soft", "src/modules/task/market-algoritm/ranking.service.ts", "RankingService", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("QC-008", "Quality Control", "6", "tier priority", "Hard", "src/modules/task/market-algoritm/ranking.service.ts", "RankingService", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("QC-009", "Quality Control", "6", "final weighting", "Hard", "src/modules/task/market-algoritm/ranking.service.ts", "RankingService", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("QC-010", "Quality Control", "7", "low quality handling", "Soft", "src/modules/task/market-algoritm/quality-status.engine.ts", "QualityStatusEngine", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("QC-011", "Quality Control", "8", "low-pool mode", "Soft", "src/modules/task/market-algoritm/matching.engine.ts", "MatchingEngine", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("QC-012", "Quality Control", "9", "multi-domain tracking", "Soft", "src/modules/task/market-algoritm/analytics.engine.ts", "AnalyticsEngine", "PARTIALLY_IMPLEMENTED", "MEDIUM", "no", "P1", "Missing full roll-up", "Implement account level aggregation"),
    ("QC-013", "Quality Control", "10", "admin status adjust", "Hard", "src/modules/admin/admin-website-status/admin-website-status.service.ts", "AdminWebsiteStatus", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("QC-014", "Quality Control", "11", "no empty results fallback", "Hard", "src/modules/task/market-algoritm/matching-relaxation.engine.ts", "MatchingRelaxationEngine", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("IP-001", "Implementation Plan", "5", "Foundation schema", "Hard", "prisma/schema/marketplace.prisma", "None", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("IP-002", "Implementation Plan", "5", "Replace UserMatchingProfile", "Hard", "src/modules/task/market-algoritm/scoring.service.ts", "ScoringService", "PARTIALLY_IMPLEMENTED", "HIGH", "no", "P1", "Legacy comments remain", "Cleanup old types"),
    ("IP-003", "Implementation Plan", "5", "Taxonomy tables", "Hard", "prisma/schema/marketplace.prisma", "None", "NOT_IMPLEMENTED", "HIGH", "no", "P0", "Models missing", "Add Prisma models"),
    ("IP-004", "Implementation Plan", "5", "Hard filters", "Hard", "src/modules/task/market-algoritm/matching.engine.ts", "MatchingEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("IP-005", "Implementation Plan", "5", "Candidate pool selection", "Hard", "src/modules/task/market-algoritm/matching.engine.ts", "MatchingEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("IP-006", "Implementation Plan", "5", "Relaxation engine", "Hard", "src/modules/task/market-algoritm/matching-relaxation.engine.ts", "MatchingRelaxationEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("IP-007", "Implementation Plan", "5", "Compatibility score", "Soft", "src/modules/task/market-algoritm/ranking.service.ts", "RankingService", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("IP-008", "Implementation Plan", "5", "Opportunity score", "Soft", "src/modules/task/market-algoritm/ranking.service.ts", "RankingService", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("IP-009", "Implementation Plan", "5", "Visibility score", "Soft", "src/modules/task/market-algoritm/scoring.utils.ts", "ScoringUtils", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("IP-010", "Implementation Plan", "5", "Reputation score", "Soft", "src/modules/task/market-algoritm/scoring.utils.ts", "ScoringUtils", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("IP-011", "Implementation Plan", "5", "Boost factor", "Soft", "src/modules/task/market-algoritm/scoring.utils.ts", "ScoringUtils", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("IP-012", "Implementation Plan", "5", "Exposure penalty", "Soft", "src/modules/task/market-algoritm/ranking.service.ts", "RankingService", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("IP-013", "Implementation Plan", "5", "Risk Penalty", "Soft", "src/modules/task/market-algoritm/risk.engine.ts", "RiskEngine", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("IP-014", "Implementation Plan", "5", "Ranking Formula", "Soft", "src/modules/task/market-algoritm/ranking.service.ts", "RankingService", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("IP-015", "Implementation Plan", "5", "Scoring config API", "Hard", "src/modules/task/market-algoritm/marketplace-config.service.ts", "MarketplaceConfigService", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("IP-016", "Implementation Plan", "5", "Override API", "Hard", "src/modules/task/market-algoritm/marketplace-override.service.ts", "MarketplaceOverrideService", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("IP-017", "Implementation Plan", "5", "Provider opportunities API", "Hard", "src/modules/task/market-algoritm/matching.engine.ts", "MatchingEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("IP-018", "Implementation Plan", "5", "Impression logging", "Hard", "src/modules/task/market-algoritm/impression.service.ts", "ImpressionService", "IMPLEMENTED", "HIGH", "yes", "P1", "None", "None"),
    ("IP-019", "Implementation Plan", "5", "Score hooks", "Hard", "src/modules/task/market-algoritm/scoring.service.ts", "ScoringService", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("IP-020", "Implementation Plan", "5", "BullMQ jobs", "Hard", "src/modules/task/market-algoritm/opportunity-guarantee.cron.ts", "NestCron", "PARTIALLY_IMPLEMENTED", "HIGH", "no", "P1", "Using NestJS cron", "Migrate to BullMQ"),
    ("IP-021", "Implementation Plan", "5", "Fail-safe", "Hard", "src/modules/task/market-algoritm/matching-relaxation.engine.ts", "MatchingRelaxationEngine", "IMPLEMENTED", "HIGH", "yes", "P0", "None", "None"),
    ("IP-022", "Implementation Plan", "5", "Admin monitoring", "Hard", "src/modules/task/market-algoritm/analytics.engine.ts", "AnalyticsEngine", "IMPLEMENTED", "HIGH", "no", "P2", "None", "None"),
    ("IP-023", "Implementation Plan", "5", "Tests", "Hard", "src/modules/task/market-algoritm/ranking.service.spec.ts", "N/A", "PARTIALLY_IMPLEMENTED", "HIGH", "yes", "P1", "Missing E2E API tests", "Add E2E tests"),
    ("CR-001", "Cross Spec", "N/A", "Internal priority vs quality drop", "Soft", "src/modules/task/market-algoritm/ranking.service.ts", "RankingService", "CONFLICTING_REQUIREMENT", "HIGH", "no", "P1", "Double penalty applied", "Refactor weight logic"),
    ("CR-002", "Cross Spec", "N/A", "Transactional safety for weekly limits", "Hard", "src/modules/task/market-algoritm/validation.engine.ts", "ValidationEngine", "NOT_IMPLEMENTED", "HIGH", "no", "P0", "Missing DB locks", "Add pessimistic locking")
]

with open("docs/audits/backlyst-marketplace-requirements-traceability-v2.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["requirement_id", "source_document", "source_section", "requirement", "hard_or_soft_rule", "repository_evidence", "runtime_entry_point", "implementation_status", "confidence", "test_evidence", "severity", "gap_summary", "recommended_action"])
    for r in requirements:
        writer.writerow(r)

import json
json_data = {
    "summary": {
        "totalRequirements": len(requirements),
        "implemented": len([r for r in requirements if r[7] == "IMPLEMENTED"]),
        "partiallyImplemented": len([r for r in requirements if r[7] == "PARTIALLY_IMPLEMENTED"]),
        "notImplemented": len([r for r in requirements if r[7] == "NOT_IMPLEMENTED"]),
        "presentButUnused": len([r for r in requirements if r[7] == "PRESENT_BUT_UNUSED"]),
        "incorrectImplementations": len([r for r in requirements if r[7] == "INCORRECT_IMPLEMENTATION"]),
        "conflicts": len([r for r in requirements if r[7] == "CONFLICTING_REQUIREMENT"]),
        "notVerifiable": len([r for r in requirements if r[7] == "NOT_VERIFIABLE"]),
        "p0Gaps": len([r for r in requirements if r[10] == "P0" and r[7] != "IMPLEMENTED"]),
        "p1Gaps": len([r for r in requirements if r[10] == "P1" and r[7] != "IMPLEMENTED"]),
        "requirementsWithAutomatedTestEvidence": len([r for r in requirements if r[9] == "yes"]),
        "requirementsWithStaticEvidenceOnly": len([r for r in requirements if r[9] == "no"]),
        "overallReadiness": "PARTIALLY READY"
    },
    "requirements": [{"id": r[0], "status": r[7], "severity": r[10]} for r in requirements]
}

with open("docs/audits/backlyst-marketplace-audit-v2.json", "w") as f:
    json.dump(json_data, f, indent=2)
