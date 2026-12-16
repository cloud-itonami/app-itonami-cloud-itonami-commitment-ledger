import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCommitmentRecord = defineObject({
  apiName: "CommitmentRecord",
  displayName: "Commitment Record",
  pluralDisplayName: "Commitment Records",
  description: "A loan-based commitment linking a business entity to a lender profile, governed by the commitment-ledger governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commitmentAmount: dbl(),
    interestRateBasisPoints: int(),
    termMonths: int(),
    status: str(),
    governorApproved: bool(),
    intakeTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBusinessEntity = defineObject({
  apiName: "BusinessEntity",
  displayName: "Business Entity",
  pluralDisplayName: "Business Entitys",
  description: "An individually self-registered young entrepreneur's business registered via the cloud-itonami self-registration flow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    registrationTimestamp: ts(),
    sectorCode: str(),
    isic6492Verified: bool(),
    activeCommitmentCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLenderProfile = defineObject({
  apiName: "LenderProfile",
  displayName: "Lender Profile",
  pluralDisplayName: "Lender Profiles",
  description: "A licensed institution or individual lender eligible to provide loan-based financial support.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lenderType: str(),
    licenseNumber: str(),
    maxCommitmentAmount: dbl(),
    safeguardTier: str(),
    registrationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrancheRelease = defineObject({
  apiName: "TrancheRelease",
  displayName: "Tranche Release",
  pluralDisplayName: "Tranche Releases",
  description: "A partial disbursement event within an approved commitment record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    releaseAmount: dbl(),
    releaseSequence: int(),
    releaseTimestamp: ts(),
    disbursed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCacaoMintRecord = defineObject({
  apiName: "CacaoMintRecord",
  displayName: "Cacao Attestation Record",
  pluralDisplayName: "Cacao Attestation Records",
  description: "A cryptographic attestation minted on-chain or in KV for a commitment event, providing tamper-evident audit trail.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationHash: str(),
    mintTimestamp: ts(),
    actorDid: str(),
    cborPayloadSizeBytes: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorViolation = defineObject({
  apiName: "GovernorViolation",
  displayName: "Governor Violation",
  pluralDisplayName: "Governor Violations",
  description: "A recorded policy violation detected by the commitment-ledger governor, including equity-language detection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    violationCode: str(),
    severity: str(),
    detectedTimestamp: ts(),
    overridable: bool(),
    sourceAction: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBusinessEntityCommitments = defineLink({
  apiName: "businessEntityCommitments",
  one: {
    object: objBusinessEntity,
    metadata: {
      apiName: "commitmentRecords",
      displayName: "commitmentRecords",
      pluralDisplayName: "commitmentRecords",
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

export const linkLenderProfileCommitments = defineLink({
  apiName: "lenderProfileCommitments",
  one: {
    object: objLenderProfile,
    metadata: {
      apiName: "commitmentRecords",
      displayName: "commitmentRecords",
      pluralDisplayName: "commitmentRecords",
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

export const linkCommitmentTrancheReleases = defineLink({
  apiName: "commitmentTrancheReleases",
  one: {
    object: objCommitmentRecord,
    metadata: {
      apiName: "trancheReleases",
      displayName: "trancheReleases",
      pluralDisplayName: "trancheReleases",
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

export const linkCommitmentCacaoAttestations = defineLink({
  apiName: "commitmentCacaoAttestations",
  one: {
    object: objCommitmentRecord,
    metadata: {
      apiName: "cacaoMintRecords",
      displayName: "cacaoMintRecords",
      pluralDisplayName: "cacaoMintRecords",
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

export const linkCommitmentGovernorViolations = defineLink({
  apiName: "commitmentGovernorViolations",
  one: {
    object: objCommitmentRecord,
    metadata: {
      apiName: "governorViolations",
      displayName: "governorViolations",
      pluralDisplayName: "governorViolations",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "commitmentLedgerToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "commitmentLedgerGovernedRecords",
      displayName: "commitmentLedgerGovernedRecords",
      pluralDisplayName: "commitmentLedgerGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommitmentRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "commitmentLedgerToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "commitmentLedgerDomainItems",
      displayName: "commitmentLedgerDomainItems",
      pluralDisplayName: "commitmentLedgerDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommitmentRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIntakeCommitment = defineCreateObjectAction({
  objectType: objCommitmentRecord,
  apiName: "intake-commitment",
  displayName: "Intake Commitment",
  description: "Creates a new commitment record from a self-registered business entity and lender profile, triggering governor policy evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commitmentAmount: reqDbl(),
    interestRateBasisPoints: reqInt(),
    termMonths: reqInt(),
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
  description: "Approves a pending commitment record after governor checks pass, transitioning status to approved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commitmentAmount: reqDbl(),
    interestRateBasisPoints: reqInt(),
    termMonths: reqInt(),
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
  description: "Creates a new tranche release event against an approved commitment record and marks the disbursement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseAmount: reqDbl(),
    releaseSequence: reqInt(),
    releaseTimestamp: reqTs(),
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
  description: "Mints a cryptographic cacao attestation for a commitment event, producing a tamper-evident audit record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationHash: reqStr(),
    mintTimestamp: reqTs(),
    actorDid: reqStr(),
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
  description: "Records a governor policy violation detected during commitment processing, with mandatory non-overridable flagging for equity-language violations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    violationCode: reqStr(),
    severity: reqStr(),
    detectedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
