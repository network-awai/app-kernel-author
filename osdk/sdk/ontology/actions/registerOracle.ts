import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerOracle {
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
    isAcceptance: {
      displayName: 'IsAcceptance';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    oracleId: {
      displayName: 'OracleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    oracleType: {
      displayName: 'OracleType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    parityScore: {
      displayName: 'ParityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Register an oracle for parity verification, classifying it as acceptance or diagnostic.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAcceptance: ActionParam.PrimitiveType<'boolean'>;

    readonly oracleId: ActionParam.PrimitiveType<'string'>;

    readonly oracleType: ActionParam.PrimitiveType<'string'>;

    readonly parityScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register an oracle for parity verification, classifying it as acceptance or diagnostic.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerOracle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerOracle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register an oracle for parity verification, classifying it as acceptance or diagnostic.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAcceptance
 * @param {ActionParam.PrimitiveType<"string">} oracleId
 * @param {ActionParam.PrimitiveType<"string">} oracleType
 * @param {ActionParam.PrimitiveType<"double">} parityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationId]
 */
export interface registerOracle extends ActionDefinition<registerOracle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerOracle';
    description: 'Register an oracle for parity verification, classifying it as acceptance or diagnostic.';
    displayName: 'Register Oracle';
    modifiedEntities: {
      OracleRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerOracle.ParamsDefinition;
    rid: 'ri.action.register-oracle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-oracle';

    signatures: registerOracle.Signatures;
  };
  apiName: 'registerOracle';
  type: 'action';
  unsanitizedApiName: 'register-oracle';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerOracle: registerOracle = {
  apiName: 'registerOracle',
  type: 'action',
  unsanitizedApiName: 'register-oracle',
  osdkMetadata: $osdkMetadata,
};
