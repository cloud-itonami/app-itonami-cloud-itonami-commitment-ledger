import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagGovernorViolation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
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
    isOverridable: {
      displayName: 'IsOverridable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: true;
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
    violationCode: {
      displayName: 'ViolationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a governance violation against a commitment, with equity-language violations being hard and un-overridable.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOverridable: ActionParam.PrimitiveType<'boolean'>;

    readonly severity?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationCode: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a governance violation against a commitment, with equity-language violations being hard and un-overridable.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagGovernorViolation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagGovernorViolation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a governance violation against a commitment, with equity-language violations being hard and un-overridable.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOverridable
 * @param {ActionParam.PrimitiveType<"string">} [severity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} violationCode
 */
export interface flagGovernorViolation extends ActionDefinition<flagGovernorViolation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagGovernorViolation';
    description: 'Record a governance violation against a commitment, with equity-language violations being hard and un-overridable.';
    displayName: 'Flag Governor Violation';
    modifiedEntities: {
      GovernorViolation: {
        created: true;
        modified: false;
      };
    };
    parameters: flagGovernorViolation.ParamsDefinition;
    rid: 'ri.action.flag-governor-violation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-governor-violation';

    signatures: flagGovernorViolation.Signatures;
  };
  apiName: 'flagGovernorViolation';
  type: 'action';
  unsanitizedApiName: 'flag-governor-violation';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagGovernorViolation: flagGovernorViolation = {
  apiName: 'flagGovernorViolation',
  type: 'action',
  unsanitizedApiName: 'flag-governor-violation',
  osdkMetadata: $osdkMetadata,
};
