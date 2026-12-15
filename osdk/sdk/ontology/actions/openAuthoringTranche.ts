import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openAuthoringTranche {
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
    kernelUnitName: {
      displayName: 'KernelUnitName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statusLabel: {
      displayName: 'StatusLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    trancheId: {
      displayName: 'TrancheId';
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
   * Create a new authoring tranche for a kernel decision-core unit, setting status to pending.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kernelUnitName: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly statusLabel: ActionParam.PrimitiveType<'string'>;

    readonly trancheId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new authoring tranche for a kernel decision-core unit, setting status to pending.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openAuthoringTranche.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openAuthoringTranche.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new authoring tranche for a kernel decision-core unit, setting status to pending.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} kernelUnitName
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} statusLabel
 * @param {ActionParam.PrimitiveType<"string">} trancheId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openAuthoringTranche extends ActionDefinition<openAuthoringTranche.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openAuthoringTranche';
    description: 'Create a new authoring tranche for a kernel decision-core unit, setting status to pending.';
    displayName: 'Open Authoring Tranche';
    modifiedEntities: {
      CharterTranche: {
        created: true;
        modified: false;
      };
    };
    parameters: openAuthoringTranche.ParamsDefinition;
    rid: 'ri.action.open-authoring-tranche';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-authoring-tranche';

    signatures: openAuthoringTranche.Signatures;
  };
  apiName: 'openAuthoringTranche';
  type: 'action';
  unsanitizedApiName: 'open-authoring-tranche';
  osdkMetadata: typeof $osdkMetadata;
}

export const openAuthoringTranche: openAuthoringTranche = {
  apiName: 'openAuthoringTranche',
  type: 'action',
  unsanitizedApiName: 'open-authoring-tranche',
  osdkMetadata: $osdkMetadata,
};
