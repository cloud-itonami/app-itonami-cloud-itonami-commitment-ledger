export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-commitment-ledger" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-commitme-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.commitmentledger" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiCommitmentLedg" as const;
export const ONTOLOGY_DISPLAY_NAME = "Commitment Ledger" as const;
export const ONTOLOGY_SUMMARY = "A governed loan-based commitment matching layer connecting self-registered young entrepreneurs to licensed and individual lenders with strict safeguards against equity language." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/commitment-ledger-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CommitmentRecord": "entityId",
  "BusinessEntity": "entityId",
  "LenderProfile": "entityId",
  "TrancheRelease": "entityId",
  "GovernorViolation": "entityId",
  "CacaoMintRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-commitment": {
    "objectType": "CommitmentRecord",
    "primaryKey": "entityId"
  },
  "approve-commitment": {
    "objectType": "CommitmentRecord",
    "primaryKey": "entityId"
  },
  "release-tranche": {
    "objectType": "TrancheRelease",
    "primaryKey": "entityId"
  },
  "mint-cacao-attestation": {
    "objectType": "CacaoMintRecord",
    "primaryKey": "entityId"
  },
  "flag-governor-violation": {
    "objectType": "GovernorViolation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
