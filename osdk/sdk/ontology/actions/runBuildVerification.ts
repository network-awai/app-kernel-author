import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runBuildVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationSeconds: {
      displayName: 'DurationSeconds';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isJvmFree: {
      displayName: 'IsJvmFree';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    isPassed: {
      displayName: 'IsPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    outputDigest: {
      displayName: 'OutputDigest';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    toolchain: {
      displayName: 'Toolchain';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    trancheId: {
      displayName: 'TrancheId';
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
    verificationId: {
      displayName: 'VerificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Executes a build verification (kotoba check/compile/rad-build or amu --jvm-free) and records the result.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationSeconds?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isJvmFree: ActionParam.PrimitiveType<'boolean'>;

    readonly isPassed: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly outputDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly toolchain: ActionParam.PrimitiveType<'string'>;

    readonly trancheId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationId: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a build verification (kotoba check/compile/rad-build or amu --jvm-free) and records the result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runBuildVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runBuildVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a build verification (kotoba check/compile/rad-build or amu --jvm-free) and records the result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [durationSeconds]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isJvmFree
 * @param {ActionParam.PrimitiveType<"boolean">} isPassed
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [outputDigest]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} toolchain
 * @param {ActionParam.PrimitiveType<"string">} [trancheId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface runBuildVerification extends ActionDefinition<runBuildVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runBuildVerification';
    description: 'Executes a build verification (kotoba check/compile/rad-build or amu --jvm-free) and records the result.';
    displayName: 'Run Build Verification';
    modifiedEntities: {
      BuildVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: runBuildVerification.ParamsDefinition;
    rid: 'ri.action.run-build-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-build-verification';

    signatures: runBuildVerification.Signatures;
  };
  apiName: 'runBuildVerification';
  type: 'action';
  unsanitizedApiName: 'run-build-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const runBuildVerification: runBuildVerification = {
  apiName: 'runBuildVerification',
  type: 'action',
  unsanitizedApiName: 'run-build-verification',
  osdkMetadata: $osdkMetadata,
};
