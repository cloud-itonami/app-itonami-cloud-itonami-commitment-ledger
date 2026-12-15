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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-commitment-ledger under ADR-2608130100 and ADR-0093.",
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

export const objCommitmentRecord = defineObject({
  apiName: "CommitmentRecord",
  displayName: "Commitment Record",
  pluralDisplayName: "Commitment Records",
  description: "A loan-based commitment between a self-registered business and a lender, tracked through its lifecycle phases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commitmentAmount: dbl(),
    currentPhase: str(),
    isic6492Reference: str(),
    governorStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBusinessEntity = defineObject({
  apiName: "BusinessEntity",
  displayName: "Business Entity",
  pluralDisplayName: "Business Entitys",
  description: "A self-registered young entrepreneur's business, identified via ISIC-6492 and the cloud-itonami self-registration flow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isic6492Code: str(),
    registrationTimestamp: ts(),
    socialImpactCategory: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLenderProfile = defineObject({
  apiName: "LenderProfile",
  displayName: "Lender Profile",
  pluralDisplayName: "Lender Profiles",
  description: "A lender entity (bank, licensed institution, or individual) eligible to provide loan-based commitments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lenderType: str(),
    isIndividual: bool(),
    verificationStatus: str(),
    registryLookupHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrancheRelease = defineObject({
  apiName: "TrancheRelease",
  displayName: "Tranche Release",
  pluralDisplayName: "Tranche Releases",
  description: "A partial disbursement event within an approved commitment, releasing funds in stages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    releaseAmount: dbl(),
    releaseSequence: int(),
    releasedAt: ts(),
    isFinalTranche: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorViolation = defineObject({
  apiName: "GovernorViolation",
  displayName: "Governor Violation",
  pluralDisplayName: "Governor Violations",
  description: "A recorded governance violation, including hard un-overridable equity-language detections.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    violationCode: str(),
    detectedAt: ts(),
    isOverridable: bool(),
    severity: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCacaoMintRecord = defineObject({
  apiName: "CacaoMintRecord",
  displayName: "Cacao Mint Record",
  pluralDisplayName: "Cacao Mint Records",
  description: "A CA-CACAO (Commitment Attestation and Cacao) mint event providing cryptographic attestation of commitment state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mintHash: str(),
    mintedAt: ts(),
    roundtripVerified: bool(),
    providerIdentity: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBusinessCommitments = defineLink({
  apiName: "businessCommitments",
  one: {
    object: objBusinessEntity,
    metadata: {
      apiName: "commitments",
      displayName: "commitments",
      pluralDisplayName: "commitments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommitmentRecord,
    metadata: {
      apiName: "businessEntity",
      displayName: "businessEntity",
      pluralDisplayName: "businessEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLenderCommitments = defineLink({
  apiName: "lenderCommitments",
  one: {
    object: objLenderProfile,
    metadata: {
      apiName: "commitments",
      displayName: "commitments",
      pluralDisplayName: "commitments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommitmentRecord,
    metadata: {
      apiName: "lenderProfile",
      displayName: "lenderProfile",
      pluralDisplayName: "lenderProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommitmentTranches = defineLink({
  apiName: "commitmentTranches",
  one: {
    object: objCommitmentRecord,
    metadata: {
      apiName: "tranches",
      displayName: "tranches",
      pluralDisplayName: "tranches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrancheRelease,
    metadata: {
      apiName: "commitmentRecord",
      displayName: "commitmentRecord",
      pluralDisplayName: "commitmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommitmentViolations = defineLink({
  apiName: "commitmentViolations",
  one: {
    object: objCommitmentRecord,
    metadata: {
      apiName: "violations",
      displayName: "violations",
      pluralDisplayName: "violations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorViolation,
    metadata: {
      apiName: "commitmentRecord",
      displayName: "commitmentRecord",
      pluralDisplayName: "commitmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCommitmentMints = defineLink({
  apiName: "commitmentMints",
  one: {
    object: objCommitmentRecord,
    metadata: {
      apiName: "mintRecords",
      displayName: "mintRecords",
      pluralDisplayName: "mintRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCacaoMintRecord,
    metadata: {
      apiName: "commitmentRecord",
      displayName: "commitmentRecord",
      pluralDisplayName: "commitmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakeCommitment = defineCreateObjectAction({
  objectType: objCommitmentRecord,
  apiName: "intake-commitment",
  displayName: "Intake Commitment",
  description: "Create a new commitment record from a self-registered business entity, validating ISIC-6492 reference and initiating the governor compliance check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commitmentAmount: reqDbl(),
    currentPhase: reqStr(),
    isic6492Reference: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveCommitment = defineCreateObjectAction({
  objectType: objCommitmentRecord,
  apiName: "approve-commitment",
  displayName: "Approve Commitment",
  description: "Advance a commitment record from review phase to approved, requiring governor compliance and lender verification to pass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commitmentAmount: reqDbl(),
    currentPhase: reqStr(),
    isic6492Reference: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReleaseTranche = defineCreateObjectAction({
  objectType: objTrancheRelease,
  apiName: "release-tranche",
  displayName: "Release Tranche",
  description: "Create and execute a partial disbursement tranche within an approved commitment, enforcing sequence ordering and cumulative amount caps.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseAmount: reqDbl(),
    releaseSequence: reqInt(),
    releasedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMintCacaoAttestation = defineCreateObjectAction({
  objectType: objCacaoMintRecord,
  apiName: "mint-cacao-attestation",
  displayName: "Mint Cacao Attestation",
  description: "Generate a CA-CACAO cryptographic attestation for a commitment record, performing base58 encoding and roundtrip verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mintHash: reqStr(),
    mintedAt: reqTs(),
    roundtripVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagGovernorViolation = defineCreateObjectAction({
  objectType: objGovernorViolation,
  apiName: "flag-governor-violation",
  displayName: "Flag Governor Violation",
  description: "Record a governance violation against a commitment, with equity-language violations being hard and un-overridable.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    violationCode: reqStr(),
    detectedAt: reqTs(),
    isOverridable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
