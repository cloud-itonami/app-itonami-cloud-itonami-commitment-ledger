<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-commitment-ledger — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-commitme-v1`
- **Display Name**: Commitment Ledger
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `commitmentLedgerToRepositoryAnchor` -> `gov.RepositoryAnchor`, `commitmentLedgerToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CommitmentRecord` (PK: `entityId`) — A loan-based commitment linking a business entity to a lender profile, governed by the commitment-ledger governor.
- `BusinessEntity` (PK: `entityId`) — An individually self-registered young entrepreneur's business registered via the cloud-itonami self-registration flow.
- `LenderProfile` (PK: `entityId`) — A licensed institution or individual lender eligible to provide loan-based financial support.
- `TrancheRelease` (PK: `entityId`) — A partial disbursement event within an approved commitment record.
- `CacaoMintRecord` (PK: `entityId`) — A cryptographic attestation minted on-chain or in KV for a commitment event, providing tamper-evident audit trail.
- `GovernorViolation` (PK: `entityId`) — A recorded policy violation detected by the commitment-ledger governor, including equity-language detection.
