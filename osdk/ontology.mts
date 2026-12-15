import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIscooccupation = defineObject({
  apiName: "Iscooccupation",
  displayName: "ISCO Occupation",
  pluralDisplayName: "ISCO Occupations",
  description: "An ISCO-08 occupational classification entry within major group 2 (Professionals).",
  primaryKeyPropertyApiName: "iscoId",
  titlePropertyApiName: "iscoId",
  implementsInterfaces: interfaceMapping,
  properties: {
    iscoId: str(),
    occupationTitle: str(),
    occupationTitleJa: str(),
    majorGroup: int(),
    unitGroup: int(),
    subMajorGroup: int(),
    isActive: bool(),
    assessmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPersonnelRecord = defineObject({
  apiName: "PersonnelRecord",
  displayName: "Personnel Record",
  pluralDisplayName: "Personnel Records",
  description: "A personnel file or career record associated with a professional worker.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    workerName: str(),
    workerNameJa: str(),
    hiredAt: ts(),
    yearsOfService: int(),
    skillsAssessed: bool(),
    lastUpdated: ts(),
    iscoId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOnboardingKit = defineObject({
  apiName: "OnboardingKit",
  displayName: "Onboarding Kit",
  pluralDisplayName: "Onboarding Kits",
  description: "A delivery kit or package for new professional worker onboarding.",
  primaryKeyPropertyApiName: "kitId",
  titlePropertyApiName: "kitId",
  implementsInterfaces: interfaceMapping,
  properties: {
    kitId: str(),
    kitContents: str(),
    deliveryStatus: str(),
    dispatchedAt: ts(),
    deliveredAt: ts(),
    isTracked: bool(),
    recordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceTrail = defineObject({
  apiName: "EvidenceTrail",
  displayName: "Evidence Trail",
  pluralDisplayName: "Evidence Trails",
  description: "An auditable evidence record produced by ISCO-08 compliance or governance processes.",
  primaryKeyPropertyApiName: "evidenceId",
  titlePropertyApiName: "evidenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evidenceId: str(),
    evidenceType: str(),
    sourceSystem: str(),
    capturedAt: ts(),
    checksum: str(),
    isVerified: bool(),
    profileId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceProfile = defineObject({
  apiName: "GovernanceProfile",
  displayName: "Governance Profile",
  pluralDisplayName: "Governance Profiles",
  description: "A Hermes bot governance profile governing ISCO-08 major group 2 operations.",
  primaryKeyPropertyApiName: "profileId",
  titlePropertyApiName: "profileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    profileId: str(),
    profileName: str(),
    soulDirective: str(),
    cronSchedule: str(),
    roboticsEnabled: bool(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSkillsAssessment = defineObject({
  apiName: "SkillsAssessment",
  displayName: "Skills Assessment",
  pluralDisplayName: "Skills Assessments",
  description: "A skills mobility assessment record for a professional worker.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    assessmentDate: ts(),
    competencyScore: dbl(),
    mobilityReadiness: bool(),
    targetOccupationId: str(),
    notes: str(),
    recordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOccupationHasPersonnelRecords = defineLink({
  apiName: "occupationHasPersonnelRecords",
  one: {
    object: objIscooccupation,
    metadata: {
      apiName: "personnelRecords",
      displayName: "personnelRecords",
      pluralDisplayName: "personnelRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPersonnelRecord,
    metadata: {
      apiName: "occupation",
      displayName: "occupation",
      pluralDisplayName: "occupation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "iscoId",
});

export const linkPersonnelRecordHasOnboardingKit = defineLink({
  apiName: "personnelRecordHasOnboardingKit",
  one: {
    object: objPersonnelRecord,
    metadata: {
      apiName: "onboardingKits",
      displayName: "onboardingKits",
      pluralDisplayName: "onboardingKits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOnboardingKit,
    metadata: {
      apiName: "personnelRecord",
      displayName: "personnelRecord",
      pluralDisplayName: "personnelRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recordId",
});

export const linkPersonnelRecordHasSkillsAssessment = defineLink({
  apiName: "personnelRecordHasSkillsAssessment",
  one: {
    object: objPersonnelRecord,
    metadata: {
      apiName: "skillsAssessments",
      displayName: "skillsAssessments",
      pluralDisplayName: "skillsAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSkillsAssessment,
    metadata: {
      apiName: "personnelRecord",
      displayName: "personnelRecord",
      pluralDisplayName: "personnelRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recordId",
});

export const linkGovernanceProfileProducesEvidence = defineLink({
  apiName: "governanceProfileProducesEvidence",
  one: {
    object: objGovernanceProfile,
    metadata: {
      apiName: "evidenceTrails",
      displayName: "evidenceTrails",
      pluralDisplayName: "evidenceTrails",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceTrail,
    metadata: {
      apiName: "governanceProfile",
      displayName: "governanceProfile",
      pluralDisplayName: "governanceProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "profileId",
});

export const linkSkillsAssessmentTargetsOccupation = defineLink({
  apiName: "skillsAssessmentTargetsOccupation",
  one: {
    object: objSkillsAssessment,
    metadata: {
      apiName: "targetedAssessments",
      displayName: "targetedAssessments",
      pluralDisplayName: "targetedAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIscooccupation,
    metadata: {
      apiName: "occupation",
      displayName: "occupation",
      pluralDisplayName: "occupation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assessmentId",
});

export const actionRegisterIscoOccupation = defineCreateObjectAction({
  objectType: objIscooccupation,
  apiName: "register-isco-occupation",
  displayName: "Register ISCO Occupation",
  description: "Register a new ISCO-08 occupation entry into the major group 2 taxonomy.",
  status: "active",
  parameterConfiguration: {
    iscoId: reqStr(),
    occupationTitle: reqStr(),
    occupationTitleJa: reqStr(),
    majorGroup: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchOnboardingKit = defineCreateObjectAction({
  objectType: objOnboardingKit,
  apiName: "dispatch-onboarding-kit",
  displayName: "Dispatch Onboarding Kit",
  description: "Dispatch an onboarding kit to a newly hired professional worker and set delivery status to in-transit.",
  status: "active",
  parameterConfiguration: {
    kitId: reqStr(),
    kitContents: reqStr(),
    deliveryStatus: reqStr(),
    dispatchedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureEvidenceTrail = defineCreateObjectAction({
  objectType: objEvidenceTrail,
  apiName: "capture-evidence-trail",
  displayName: "Capture Evidence Trail",
  description: "Record a new auditable evidence artifact with checksum and source system metadata.",
  status: "active",
  parameterConfiguration: {
    evidenceId: reqStr(),
    evidenceType: reqStr(),
    sourceSystem: reqStr(),
    capturedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductSkillsAssessment = defineCreateObjectAction({
  objectType: objSkillsAssessment,
  apiName: "conduct-skills-assessment",
  displayName: "Conduct Skills Assessment",
  description: "Create a new skills mobility assessment for a professional worker against a target ISCO occupation.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    assessmentDate: reqTs(),
    competencyScore: reqDbl(),
    mobilityReadiness: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncGovernanceProfile = defineCreateObjectAction({
  objectType: objGovernanceProfile,
  apiName: "sync-governance-profile",
  displayName: "Sync Governance Profile",
  description: "Synchronize the Hermes bot governance profile with the latest SOUL directive and cron configuration.",
  status: "active",
  parameterConfiguration: {
    profileId: reqStr(),
    profileName: reqStr(),
    soulDirective: reqStr(),
    cronSchedule: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
