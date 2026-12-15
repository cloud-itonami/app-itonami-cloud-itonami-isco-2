export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-2-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isco2professionals" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO Major 2 — Professionals Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 major group 2 (Professionals) covering occupational classification, personnel records, onboarding workflows, and evidence trails within the cloud-itonami fleet." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isco2-professionals-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Iscooccupation": "iscoId",
  "PersonnelRecord": "recordId",
  "OnboardingKit": "kitId",
  "EvidenceTrail": "evidenceId",
  "GovernanceProfile": "profileId",
  "SkillsAssessment": "assessmentId"
} as const;
export const ACTION_BINDINGS = {
  "register-isco-occupation": {
    "objectType": "Iscooccupation",
    "primaryKey": "iscoId"
  },
  "dispatch-onboarding-kit": {
    "objectType": "OnboardingKit",
    "primaryKey": "kitId"
  },
  "capture-evidence-trail": {
    "objectType": "EvidenceTrail",
    "primaryKey": "evidenceId"
  },
  "conduct-skills-assessment": {
    "objectType": "SkillsAssessment",
    "primaryKey": "assessmentId"
  },
  "sync-governance-profile": {
    "objectType": "GovernanceProfile",
    "primaryKey": "profileId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
