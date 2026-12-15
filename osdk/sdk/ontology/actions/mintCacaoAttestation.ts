import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace mintCacaoAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mintedAt: {
      displayName: 'MintedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    mintHash: {
      displayName: 'MintHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    providerIdentity: {
      displayName: 'ProviderIdentity';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    roundtripVerified: {
      displayName: 'RoundtripVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Generate a CA-CACAO cryptographic attestation for a commitment record, performing base58 encoding and roundtrip verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mintedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly mintHash: ActionParam.PrimitiveType<'string'>;

    readonly providerIdentity?: ActionParam.PrimitiveType<'string'> | null;

    readonly roundtripVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a CA-CACAO cryptographic attestation for a commitment record, performing base58 encoding and roundtrip verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: mintCacaoAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<mintCacaoAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a CA-CACAO cryptographic attestation for a commitment record, performing base58 encoding and roundtrip verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} mintedAt
 * @param {ActionParam.PrimitiveType<"string">} mintHash
 * @param {ActionParam.PrimitiveType<"string">} [providerIdentity]
 * @param {ActionParam.PrimitiveType<"boolean">} roundtripVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface mintCacaoAttestation extends ActionDefinition<mintCacaoAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'mintCacaoAttestation';
    description: 'Generate a CA-CACAO cryptographic attestation for a commitment record, performing base58 encoding and roundtrip verification.';
    displayName: 'Mint Cacao Attestation';
    modifiedEntities: {
      CacaoMintRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: mintCacaoAttestation.ParamsDefinition;
    rid: 'ri.action.mint-cacao-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mint-cacao-attestation';

    signatures: mintCacaoAttestation.Signatures;
  };
  apiName: 'mintCacaoAttestation';
  type: 'action';
  unsanitizedApiName: 'mint-cacao-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const mintCacaoAttestation: mintCacaoAttestation = {
  apiName: 'mintCacaoAttestation',
  type: 'action',
  unsanitizedApiName: 'mint-cacao-attestation',
  osdkMetadata: $osdkMetadata,
};
