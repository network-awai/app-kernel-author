import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BuildVerification } from './BuildVerification.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace OracleRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isAcceptance'
    | 'oracleId'
    | 'oracleType'
    | 'parityScore'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationId';

  export interface Links {
    readonly buildVerification: $SingleLinkAccessor<BuildVerification>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAcceptance'
     */
    readonly isAcceptance: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OracleId'
     */
    readonly oracleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OracleType'
     */
    readonly oracleType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParityScore'
     */
    readonly parityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationId'
     */
    readonly verificationId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<OracleRecord, OracleRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OracleRecord.Props = keyof OracleRecord.Props,
  > = $Osdk.Instance<OracleRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OracleRecord.Props = keyof OracleRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OracleRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OracleRecord';
  primaryKeyApiName: 'oracleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OracleRecord.ObjectSet;
    props: OracleRecord.Props;
    linksType: OracleRecord.Links;
    strictProps: OracleRecord.StrictProps;
    requiredProps: 'oracleId';
    apiName: 'OracleRecord';
    description: 'An oracle used to verify parity between decision-layer and mechanism-layer implementations.';
    displayName: 'Oracle Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      buildVerification: $ObjectMetadata.Link<BuildVerification, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'oracleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAcceptance'
       */
      isAcceptance: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OracleId'
       */
      oracleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OracleType'
       */
      oracleType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParityScore'
       */
      parityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationId'
       */
      verificationId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.OracleRecord';
    status: 'ACTIVE';
    titleProperty: 'oracleId';
    type: 'object';
    visibility: undefined;
  };
}

export const OracleRecord = {
  type: 'object',
  apiName: 'OracleRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'oracleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OracleRecord',
  },
} satisfies OracleRecord & { internalDoNotUseMetadata: { rid: string } } as OracleRecord;
