import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace intakeCommitment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commitmentAmount: {
      displayName: 'CommitmentAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governorStatus: {
      displayName: 'GovernorStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isic6492Reference: {
      displayName: 'Isic6492Reference';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Create a new commitment record from a self-registered business entity, validating ISIC-6492 reference and initiating the governor compliance check.
   */
  export interface Params {
    readonly commitmentAmount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly isic6492Reference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new commitment record from a self-registered business entity, validating ISIC-6492 reference and initiating the governor compliance check.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: intakeCommitment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<intakeCommitment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new commitment record from a self-registered business entity, validating ISIC-6492 reference and initiating the governor compliance check.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} commitmentAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentPhase
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorStatus]
 * @param {ActionParam.PrimitiveType<"string">} isic6492Reference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface intakeCommitment extends ActionDefinition<intakeCommitment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'intakeCommitment';
    description: 'Create a new commitment record from a self-registered business entity, validating ISIC-6492 reference and initiating the governor compliance check.';
    displayName: 'Intake Commitment';
    modifiedEntities: {
      CommitmentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: intakeCommitment.ParamsDefinition;
    rid: 'ri.action.intake-commitment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'intake-commitment';

    signatures: intakeCommitment.Signatures;
  };
  apiName: 'intakeCommitment';
  type: 'action';
  unsanitizedApiName: 'intake-commitment';
  osdkMetadata: typeof $osdkMetadata;
}

export const intakeCommitment: intakeCommitment = {
  apiName: 'intakeCommitment',
  type: 'action',
  unsanitizedApiName: 'intake-commitment',
  osdkMetadata: $osdkMetadata,
};
