import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace releaseTranche {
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
    isFinalTranche: {
      displayName: 'IsFinalTranche';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    releaseAmount: {
      displayName: 'ReleaseAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    releasedAt: {
      displayName: 'ReleasedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    releaseSequence: {
      displayName: 'ReleaseSequence';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Create and execute a partial disbursement tranche within an approved commitment, enforcing sequence ordering and cumulative amount caps.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalTranche?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly releaseAmount: ActionParam.PrimitiveType<'double'>;

    readonly releasedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly releaseSequence: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create and execute a partial disbursement tranche within an approved commitment, enforcing sequence ordering and cumulative amount caps.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: releaseTranche.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<releaseTranche.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create and execute a partial disbursement tranche within an approved commitment, enforcing sequence ordering and cumulative amount caps.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalTranche]
 * @param {ActionParam.PrimitiveType<"double">} releaseAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} releasedAt
 * @param {ActionParam.PrimitiveType<"integer">} releaseSequence
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface releaseTranche extends ActionDefinition<releaseTranche.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'releaseTranche';
    description: 'Create and execute a partial disbursement tranche within an approved commitment, enforcing sequence ordering and cumulative amount caps.';
    displayName: 'Release Tranche';
    modifiedEntities: {
      TrancheRelease: {
        created: true;
        modified: false;
      };
    };
    parameters: releaseTranche.ParamsDefinition;
    rid: 'ri.action.release-tranche';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'release-tranche';

    signatures: releaseTranche.Signatures;
  };
  apiName: 'releaseTranche';
  type: 'action';
  unsanitizedApiName: 'release-tranche';
  osdkMetadata: typeof $osdkMetadata;
}

export const releaseTranche: releaseTranche = {
  apiName: 'releaseTranche',
  type: 'action',
  unsanitizedApiName: 'release-tranche',
  osdkMetadata: $osdkMetadata,
};
