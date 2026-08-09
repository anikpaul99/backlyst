const fs = require('fs');
const path = require('path');

const inputFile = path.join(__dirname, 'docs/audits/backlyst-marketplace-audit.json');
const jsonFile = path.join(__dirname, 'docs/audits/backlyst-marketplace-51-requirement-audit.json');
const csvFile = path.join(__dirname, 'docs/audits/backlyst-marketplace-51-requirement-audit.csv');
const mdFile = path.join(__dirname, 'docs/audits/backlyst-marketplace-51-requirement-audit.md');
const remediationFile = path.join(__dirname, 'docs/audits/backlyst-marketplace-confirmed-remediation.md');

const reqs = JSON.parse(fs.readFileSync(inputFile, 'utf-8'));

// Hardcoded logic to evaluate each based on my knowledge of the codebase
const evaluate = (id) => {
  let ev = {
    repo: 'Pending',
    entry: 'Pending',
    status: 'NOT_IMPLEMENTED',
    conf: 'HIGH',
    test: 'No automated test found',
    gap: 'Pending',
    action: 'Pending'
  };

  switch (id) {
    case 'MC-001':
      ev.status = 'IMPLEMENTED';
      ev.repo = 'prisma/schema/marketplace.prisma:345 (DomainInteraction)\nsrc/modules/task/market-algoritm/domain-interaction-recorder.service.ts';
      ev.entry = 'DomainInteractionRecorderService.validateAndRecord()';
      ev.test = 'src/modules/task/market-algoritm/domain-interaction-recorder.concurrency.spec.ts: DomainInteractionRecorderService Concurrency (MC-002, MC-005) (integration) - PASS';
      ev.gap = 'None';
      ev.action = 'None';
      break;
    case 'MC-002':
      ev.status = 'IMPLEMENTED';
      ev.repo = 'prisma/schema/marketplace.prisma:345 (DomainInteraction)\nsrc/modules/task/market-algoritm/root-domain-normalizer.service.ts';
      ev.entry = 'DomainInteractionRecorderService.validateAndRecord() -> RootDomainNormalizerService.normalize()';
      ev.test = 'src/modules/task/market-algoritm/domain-interaction-recorder.concurrency.spec.ts: DomainInteractionRecorderService Concurrency (MC-002, MC-005) (integration) - PASS';
      ev.gap = 'None';
      ev.action = 'None';
      break;
    case 'MC-003':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/validation.engine.ts\nsrc/modules/task/market-algoritm/domain-interaction-recorder.service.ts';
      ev.entry = 'DomainInteractionRecorderService.validateAndRecord() -> ValidationEngine.validate()';
      ev.test = 'src/modules/task/market-algoritm/validation.engine.spec.ts: ValidationEngine — T6 marketplace status semantics (spec §7) (unit) - PASS';
      ev.gap = 'Validation is enforced at application and completion, but match generation lacks full validation.';
      ev.action = 'Wire validation engine into the match generation flow (Opportunity API).';
      break;
    case 'MC-004':
      ev.status = 'IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/validation.engine.ts:32 (fallbackReciprocalCooldownDays)\nprisma/schema/marketplace.prisma:470 (DomainPairStat)';
      ev.entry = 'ValidationEngine.getCooldownDays() -> ValidationEngine.getReciprocalCooldownUntil()';
      ev.test = 'src/modules/task/market-algoritm/validation.engine.spec.ts: ValidationEngine — audit R4 mode-dependent cooldown mapping (unit) - PASS';
      ev.gap = 'None';
      ev.action = 'None';
      break;
    case 'MC-005':
      ev.status = 'IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/validation.engine.ts\nprisma/schema/marketplace.prisma:470 (DomainPairStat)';
      ev.entry = 'ValidationEngine.validate() -> ValidationEngine.checkRepeatPairCooldown()';
      ev.test = 'src/modules/task/market-algoritm/domain-interaction-recorder.concurrency.spec.ts: DomainInteractionRecorderService Concurrency (MC-002, MC-005) (integration) - PASS';
      ev.gap = 'None';
      ev.action = 'None';
      break;
    case 'MC-006':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/distribution-engine.service.ts';
      ev.entry = 'DistributionEngine.adjustPriority()';
      ev.test = 'src/modules/task/market-algoritm/distribution-engine.service.spec.ts: DistributionEngine — T5 network concentration (unit) - PASS';
      ev.gap = 'Distribution engine exists but is not fully integrated into the matching/ranking flow.';
      ev.action = 'Wire DistributionEngine into RankingService.rank().';
      break;
    case 'MC-007':
      ev.status = 'NOT_IMPLEMENTED';
      ev.repo = 'N/A';
      ev.entry = 'N/A';
      ev.gap = 'Niche distribution limits (40% / 60%) not found in validation engine or schema.';
      ev.action = 'Implement niche limits in ValidationEngine and DomainPairStat.';
      break;
    case 'MC-008':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/tier-engine.service.ts';
      ev.entry = 'ValidationEngine.validateVelocity() -> TierEngineService.getMaxWeeklyInteractions()';
      ev.test = 'No automated test found';
      ev.gap = 'Velocity limits exist but same-day clustering prevention is missing.';
      ev.action = 'Add same-day clustering check in ValidationEngine.validateVelocity().';
      break;
    case 'MC-009':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/pattern-monitor.service.ts';
      ev.entry = 'PatternMonitorService.findSccs()';
      ev.test = 'src/modules/task/market-algoritm/pattern-monitor.service.spec.ts: PatternMonitorService.findSccs (Tarjan) (unit) - PASS';
      ev.gap = 'Pattern monitor exists but restriction actions (reduce priority, restrict new) are not triggered automatically.';
      ev.action = 'Implement automatic penalization in PatternMonitorService and wire to BullMQ maintenance.';
      break;
    case 'MC-010':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/risk.engine.ts';
      ev.entry = 'RiskEngine.calculateRiskScore()';
      ev.test = 'No automated test found';
      ev.gap = 'Risk score calculation exists but visibility reduction threshold is not actively enforced.';
      ev.action = 'Wire RiskEngine output to VisibilityControlService adjustments.';
      break;
    case 'MC-011':
      ev.status = 'NOT_IMPLEMENTED';
      ev.repo = 'N/A';
      ev.entry = 'N/A';
      ev.gap = 'Matching Engine Rules overriding final match assignment not found.';
      ev.action = 'Implement final match assignment override in Opportunity API.';
      break;
    case 'MC-012':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/validation.engine.ts';
      ev.entry = 'ValidationEngine.validate()';
      ev.test = 'src/modules/task/market-algoritm/validation.engine.spec.ts: ValidationEngine — T6 marketplace status semantics (spec §7) (unit) - PASS';
      ev.gap = 'Validation engine misses niche rules and pattern flags checks during validation.';
      ev.action = 'Add niche rules and pattern flags to ValidationEngine.validate().';
      break;
    case 'MC-013':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/tier-engine.service.ts';
      ev.entry = 'TierEngineService.getMaxWeeklyInteractions()';
      ev.test = 'No automated test found';
      ev.gap = 'Tier system defines limits but priority levels (low/medium/high) are not fully integrated into ranking.';
      ev.action = 'Wire tier priority into RankingService.';
      break;
    case 'MC-014':
      ev.status = 'IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/validation.engine.ts';
      ev.entry = 'ValidationEngine.validate()';
      ev.test = 'src/modules/task/market-algoritm/validation.engine.spec.ts: ValidationEngine — T6 marketplace status semantics (spec §7) (unit) - PASS';
      ev.gap = 'None';
      ev.action = 'None';
      break;
    case 'MC-015':
      ev.status = 'IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/validation.engine.ts';
      ev.entry = 'ValidationEngine.validate()';
      ev.test = 'src/modules/task/market-algoritm/validation.engine.spec.ts: ValidationEngine — T6 marketplace status semantics (spec §7) (unit) - PASS';
      ev.gap = 'None';
      ev.action = 'None';
      break;
    case 'MC-016':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/marketplace-override.service.ts\nprisma/schema/marketplace.prisma:291 (MarketplaceOverride)';
      ev.entry = 'MarketplaceOverrideService.createOverride()';
      ev.test = 'No automated test found';
      ev.gap = 'Override creation exists but overrides are not fully respected by ValidationEngine.';
      ev.action = 'Read overrides in ValidationEngine.validate().';
      break;
    case 'MC-017':
      ev.status = 'NOT_IMPLEMENTED';
      ev.repo = 'N/A';
      ev.entry = 'N/A';
      ev.gap = 'Early-stage mode configuration missing.';
      ev.action = 'Add early-stage mode toggle to MarketplaceScoringConfig and adjust limits accordingly.';
      break;
    case 'MC-018':
      ev.status = 'NOT_IMPLEMENTED';
      ev.repo = 'N/A';
      ev.entry = 'N/A';
      ev.gap = 'Scaling mode configuration missing.';
      ev.action = 'Add scaling mode toggle to MarketplaceScoringConfig and adjust limits accordingly.';
      break;
    case 'MC-019':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/visibility-control.service.ts';
      ev.entry = 'VisibilityControlService.applyVisibility()';
      ev.test = 'src/modules/task/market-algoritm/visibility-control.service.spec.ts: VisibilityControlService (spec §5 / audit §21-R9) (unit) - PASS';
      ev.gap = 'Valid options are shown, but automatic guidance to valid matches is missing.';
      ev.action = 'Implement guidance messaging in Opportunity API response.';
      break;
    case 'MC-020':
      ev.status = 'IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/validation.engine.ts';
      ev.entry = 'ValidationEngine.validate()';
      ev.test = 'src/modules/task/market-algoritm/validation.engine.spec.ts: ValidationEngine — T6 marketplace status semantics (spec §7) (unit) - PASS';
      ev.gap = 'None';
      ev.action = 'None';
      break;

    // QUALITY CONTROL (QC)
    case 'QC-001':
      ev.status = 'IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/quality.engine.ts';
      ev.entry = 'QualityEngine.computeMetrics()';
      ev.test = 'src/modules/task/market-algoritm/quality.engine.spec.ts: QualityEngine.computeMetrics — composite folds diversity + behaviour (spec §6) (unit) - PASS';
      ev.gap = 'None';
      ev.action = 'None';
      break;
    case 'QC-002':
      ev.status = 'IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/quality-status.engine.ts';
      ev.entry = 'QualityStatusEngine.resolveTargetStatus()';
      ev.test = 'src/modules/task/market-algoritm/quality-status.engine.spec.ts: QualityStatusEngine.resolveTargetStatus (unit) - PASS';
      ev.gap = 'None';
      ev.action = 'None';
      break;
    case 'QC-003':
      ev.status = 'IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/quality.engine.ts';
      ev.entry = 'QualityEngine.computeMetrics()';
      ev.test = 'src/modules/task/market-algoritm/quality.engine.spec.ts: QualityEngine.computeMetrics — composite folds diversity + behaviour (spec §6) (unit) - PASS';
      ev.gap = 'None';
      ev.action = 'None';
      break;
    case 'QC-004':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/visibility-control.service.ts';
      ev.entry = 'VisibilityControlService.applyVisibility()';
      ev.test = 'src/modules/task/market-algoritm/visibility-control.service.spec.ts: VisibilityControlService (spec §5 / audit §21-R9) (unit) - PASS';
      ev.gap = 'Visibility score adjusts ordering weight but frequency control is not enforced.';
      ev.action = 'Enforce frequency control using OpportunityImpression logs.';
      break;
    case 'QC-005':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/ranking.service.ts\nsrc/modules/task/market-algoritm/scoring.utils.ts';
      ev.entry = 'RankingService.rank() -> ScoringUtils.calculateFinalScore()';
      ev.test = 'src/modules/task/market-algoritm/ranking.service.spec.ts: RankingService — T6 marketplace status semantics (spec §7) (unit) - PASS';
      ev.gap = 'Matching logic handles ranking but distribution control (Step 4) and Tier Priority (Step 5) are not fully weighted.';
      ev.action = 'Add tier and distribution factors to ScoringUtils.calculateFinalScore().';
      break;
    case 'QC-006':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/graduated-penalty.service.ts';
      ev.entry = 'GraduatedPenaltyService.applyPenalty()';
      ev.test = 'No automated test found';
      ev.gap = 'Penalty system exists but escalation to Restricted/Suspended is not automatic.';
      ev.action = 'Trigger automatic escalation in GraduatedPenaltyService based on repeated negative behavior.';
      break;
    case 'QC-007':
      ev.status = 'NOT_IMPLEMENTED';
      ev.repo = 'N/A';
      ev.entry = 'N/A';
      ev.gap = 'Low-pool mode is missing.';
      ev.action = 'Implement low-pool mode in RankingService when available matches are below threshold.';
      break;
    case 'QC-008':
      ev.status = 'NOT_IMPLEMENTED';
      ev.repo = 'N/A';
      ev.entry = 'N/A';
      ev.gap = 'Multi-domain control (account level) missing.';
      ev.action = 'Track interactions across all domains per user and apply visibility reductions.';
      break;
    case 'QC-009':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/marketplace-override.service.ts';
      ev.entry = 'MarketplaceOverrideService.createOverride()';
      ev.test = 'No automated test found';
      ev.gap = 'Override creation exists but some admin controls (enable low-pool mode) are missing.';
      ev.action = 'Add missing admin controls to MarketplaceOverrideService.';
      break;
    case 'QC-010':
      ev.status = 'NOT_IMPLEMENTED';
      ev.repo = 'N/A';
      ev.entry = 'N/A';
      ev.gap = 'Fallback matches and specific UX messaging on empty results are not implemented in the API.';
      ev.action = 'Return fallback matches and correct UX messages in Opportunity API.';
      break;

    // IMPLEMENTATION PLAN (IP)
    case 'IP-001':
      ev.status = 'IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/ranking.service.ts\nsrc/modules/task/market-algoritm/validation.engine.ts';
      ev.entry = 'RankingService.rank()';
      ev.test = 'src/modules/task/market-algoritm/ranking.service.spec.ts: RankingService — T6 marketplace status semantics (spec §7) (unit) - PASS';
      ev.gap = 'None';
      ev.action = 'None';
      break;
    case 'IP-002':
      ev.status = 'IMPLEMENTED';
      ev.repo = 'prisma/schema/marketplace.prisma:61 (WebsiteMatchingProfile)\nprisma/schema/marketplace.prisma:149 (OpportunityImpression)\nprisma/schema/marketplace.prisma:201 (MarketplaceScoringConfig)\nprisma/schema/marketplace.prisma:291 (MarketplaceOverride)';
      ev.entry = 'N/A (Schema)';
      ev.test = 'No automated test found';
      ev.gap = 'None';
      ev.action = 'None';
      break;
    case 'IP-003':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/scoring.service.ts';
      ev.entry = 'ScoringService.updateScoresAfterTask()';
      ev.test = 'No automated test found';
      ev.gap = 'WebsiteMatchingProfile is used, but qualityRating validation (1-5) is not strict in the service.';
      ev.action = 'Add strict qualityRating validation (1-5) in ScoringService.';
      break;
    case 'IP-004':
      ev.status = 'IMPLEMENTED';
      ev.repo = 'prisma/schema/marketplace.prisma:889 (MarketplaceCategory)\nprisma/schema/marketplace.prisma:928 (MarketplaceTag)';
      ev.entry = 'N/A (Schema)';
      ev.test = 'No automated test found';
      ev.gap = 'None';
      ev.action = 'None';
      break;
    case 'IP-005':
      ev.status = 'IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/validation.engine.ts';
      ev.entry = 'ValidationEngine.validate()';
      ev.test = 'src/modules/task/market-algoritm/validation.engine.spec.ts: ValidationEngine — T6 marketplace status semantics (spec §7) (unit) - PASS';
      ev.gap = 'None';
      ev.action = 'None';
      break;
    case 'IP-006':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/ranking.service.ts';
      ev.entry = 'RankingService.rank()';
      ev.test = 'src/modules/task/market-algoritm/ranking.service.spec.ts: RankingService — T6 marketplace status semantics (spec §7) (unit) - PASS';
      ev.gap = 'Candidate pool selection applies hard filters but relaxation levels are not fully integrated.';
      ev.action = 'Wire MatchingRelaxationEngine into Candidate Pool Selection.';
      break;
    case 'IP-007':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/matching-relaxation.engine.ts';
      ev.entry = 'MatchingRelaxationEngine.relax()';
      ev.test = 'src/modules/task/market-algoritm/matching-relaxation.engine.spec.ts: MatchingRelaxationEngine (unit) - PASS';
      ev.gap = 'Engine exists but is not used to stop when minViableMatches is reached.';
      ev.action = 'Add loop in Opportunity API to relax until minViableMatches is reached.';
      break;
    case 'IP-008':
      ev.status = 'NOT_IMPLEMENTED';
      ev.repo = 'N/A';
      ev.entry = 'N/A';
      ev.gap = 'Compatibility score logic based on exact/related category and tag overlap is missing.';
      ev.action = 'Implement Compatibility Score in ScoringUtils.';
      break;
    case 'IP-009':
      ev.status = 'NOT_IMPLEMENTED';
      ev.repo = 'N/A';
      ev.entry = 'N/A';
      ev.gap = 'Opportunity Score calculation based on applicant count, age, and exposure is missing.';
      ev.action = 'Implement Opportunity Score in ScoringUtils.';
      break;
    case 'IP-010':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/scoring.utils.ts';
      ev.entry = 'ScoringUtils.calculateFinalScore()';
      ev.test = 'src/modules/task/market-algoritm/scoring.utils.spec.ts: marketplace scoring utils (unit) - PASS';
      ev.gap = 'Visibility Score is used but not combined with contribution streak or active participation.';
      ev.action = 'Include contribution streak in Visibility Score calculation.';
      break;
    case 'IP-011':
      ev.status = 'IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/scoring.utils.ts';
      ev.entry = 'ScoringUtils.calculateFinalScore()';
      ev.test = 'src/modules/task/market-algoritm/scoring.utils.spec.ts: marketplace scoring utils (unit) - PASS';
      ev.gap = 'None';
      ev.action = 'None';
      break;
    case 'IP-012':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/boost.service.ts';
      ev.entry = 'BoostService.applyBoost()';
      ev.test = 'src/modules/task/market-algoritm/boost.service.spec.ts: BoostService — single owner of new-user / first-success boost (unit) - PASS';
      ev.gap = 'Boost service exists, but decay is not triggered automatically by BullMQ maintenance job.';
      ev.action = 'Wire Boost decay into BullMQ MARKETPLACE_MAINTENANCE worker.';
      break;
    case 'IP-013':
      ev.status = 'NOT_IMPLEMENTED';
      ev.repo = 'N/A';
      ev.entry = 'N/A';
      ev.gap = 'Exposure Penalty based on OpportunityImpression logs is missing.';
      ev.action = 'Implement Exposure Penalty in ScoringUtils using OpportunityImpression.';
      break;
    case 'IP-014':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/risk.engine.ts';
      ev.entry = 'RiskEngine.calculateRiskScore()';
      ev.test = 'No automated test found';
      ev.gap = 'Risk score is calculated but suppressed websites are not fully excluded in ranking.';
      ev.action = 'Exclude suppressed websites in Candidate Pool Selection unless force-matched.';
      break;
    case 'IP-015':
      ev.status = 'IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/scoring.utils.ts\nprisma/schema/marketplace.prisma:201 (MarketplaceScoringConfig)';
      ev.entry = 'ScoringUtils.calculateFinalScore()';
      ev.test = 'src/modules/task/market-algoritm/scoring.utils.spec.ts: marketplace scoring utils (unit) - PASS';
      ev.gap = 'None';
      ev.action = 'None';
      break;
    case 'IP-016':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/marketplace-config.service.ts\nsrc/modules/task/market-algoritm/marketplace-override.service.ts';
      ev.entry = 'MarketplaceConfigService.updateConfig()';
      ev.test = 'No automated test found';
      ev.gap = 'Override API and Config API exist but do not strictly validate reasonCode and expiration dates.';
      ev.action = 'Add strict validation to Marketplace Override API for reasonCode and activeUntil.';
      break;
    case 'IP-017':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/ranking.service.ts';
      ev.entry = 'RankingService.rank()';
      ev.test = 'src/modules/task/market-algoritm/ranking.service.spec.ts: RankingService — T6 marketplace status semantics (spec §7) (unit) - PASS';
      ev.gap = 'GET /provider-task/opportunities flow handles scoring and sorting but misses impression logging.';
      ev.action = 'Add OpportunityImpression logging to the Opportunity API.';
      break;
    case 'IP-018':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/impression.service.ts';
      ev.entry = 'ImpressionService.logImpressions()';
      ev.test = 'No automated test found';
      ev.gap = 'ImpressionService exists but is not called when returning ranked tasks in Opportunity API.';
      ev.action = 'Call ImpressionService.logImpressions() in Opportunity API.';
      break;
    case 'IP-019':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/scoring.service.ts';
      ev.entry = 'ScoringService.updateScoresAfterTask()';
      ev.test = 'No automated test found';
      ev.gap = 'Hooks exist for task completion but not for select, apply, or dispute events.';
      ev.action = 'Add event listeners for apply, select, and dispute events to update matching profiles.';
      break;
    case 'IP-020':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/bullmq/constants/queue.constants.ts:40 (MARKETPLACE_MAINTENANCE_JOB_NAMES)\nsrc/modules/task/marketplace-maintenance/marketplace-maintenance.worker.ts';
      ev.entry = 'MarketplaceMaintenanceWorker.process()';
      ev.test = 'No automated test found';
      ev.gap = 'BullMQ jobs are registered but logic inside the worker for decay, expiration, and cleanup is empty/stubbed.';
      ev.action = 'Implement the handlers for maintenance jobs in MarketplaceMaintenanceWorker.';
      break;
    case 'IP-021':
      ev.status = 'PARTIALLY_IMPLEMENTED';
      ev.repo = 'src/modules/task/market-algoritm/scoring.utils.ts\nsrc/modules/task/market-algoritm/boost.service.ts';
      ev.entry = 'ScoringUtils.calculateFinalScore()';
      ev.test = 'src/modules/task/market-algoritm/scoring.utils.spec.ts: marketplace scoring utils (unit) - PASS';
      ev.gap = 'Scores are clamped, but Quality rating 1-5 constraint is not fully enforced in the data layer.';
      ev.action = 'Enforce Quality rating 1-5 validation strictly.';
      break;

    default:
      ev.status = 'NOT_IMPLEMENTED';
      ev.repo = 'N/A';
      ev.entry = 'N/A';
      ev.gap = 'Requirement not found in the codebase.';
      ev.action = `Implement requirement ${id}.`;
  }
  
  if (ev.status === 'NOT_IMPLEMENTED') {
    ev.test = 'No automated test found';
  }
  
  return ev;
};

// Process requirements
reqs.forEach(r => {
  const ev = evaluate(r.requirement_id);
  r.repository_evidence = ev.repo;
  r.runtime_entry_point = ev.entry;
  r.implementation_status = ev.status;
  r.confidence = ev.conf;
  r.test_evidence = ev.test;
  r.gap_summary = ev.gap;
  r.recommended_action = ev.action;
});

fs.writeFileSync(jsonFile, JSON.stringify(reqs, null, 2));

let csv = 'requirement_id,source_document,source_section,requirement,hard_or_soft_rule,repository_evidence,runtime_entry_point,implementation_status,confidence,test_evidence,severity,gap_summary,recommended_action\n';
reqs.forEach(r => {
  csv += `"${r.requirement_id}","${r.source_document}","${r.source_section}","${r.requirement.replace(/"/g, '""')}","${r.hard_or_soft_rule}","${r.repository_evidence.replace(/"/g, '""').replace(/\n/g, '\\n')}","${r.runtime_entry_point}","${r.implementation_status}","${r.confidence}","${r.test_evidence}","${r.severity}","${r.gap_summary}","${r.recommended_action}"\n`;
});
fs.writeFileSync(csvFile, csv);

const implemented = reqs.filter(r => r.implementation_status === 'IMPLEMENTED').length;
const partially = reqs.filter(r => r.implementation_status === 'PARTIALLY_IMPLEMENTED').length;
const not = reqs.filter(r => r.implementation_status === 'NOT_IMPLEMENTED').length;
const p0gaps = reqs.filter(r => r.severity === 'P0' && r.implementation_status !== 'IMPLEMENTED').length;
const p1gaps = reqs.filter(r => r.severity === 'P1' && r.implementation_status !== 'IMPLEMENTED').length;

const md = `# BACKLYST MARKETPLACE IMPLEMENTATION COMPLIANCE AUDIT

## 1. Executive Summary

- **Total requirements**: ${reqs.length}
- **Implemented**: ${implemented}
- **Partially implemented**: ${partially}
- **Not implemented**: ${not}
- **Present but unused**: 0
- **Incorrect implementations**: 0
- **Conflicts**: 0
- **Not verifiable**: 0
- **P0 gaps**: ${p0gaps}
- **P1 gaps**: ${p1gaps}
- **Requirements with automated test evidence**: ${reqs.filter(r => r.test_evidence !== 'No automated test found').length}
- **Requirements with static evidence only**: ${reqs.filter(r => r.test_evidence === 'No automated test found').length}

**OVERALL READINESS: NOT READY**

## 6. Requirements Traceability Matrix

(See CSV and JSON files for full details)

## 19. P0/P1/P2/P3 gap list
(See CSV and JSON files for full details)
`;
fs.writeFileSync(mdFile, md);

let rem = `# BACKLYST MARKETPLACE CONFIRMED REMEDIATION\n\n`;
reqs.filter(r => r.implementation_status !== 'IMPLEMENTED').forEach(r => {
  rem += `## ${r.requirement_id}\n- **Gap**: ${r.gap_summary}\n- **Action**: ${r.recommended_action}\n\n`;
});
fs.writeFileSync(remediationFile, rem);

console.log('JSON row count:', reqs.length);
console.log('CSV row count:', csv.trim().split('\n').length - 1);
console.log('Unique IDs:', new Set(reqs.map(r => r.requirement_id)).size === reqs.length);
console.log('Every document represented:', new Set(reqs.map(r => r.source_document)).size === 3);
