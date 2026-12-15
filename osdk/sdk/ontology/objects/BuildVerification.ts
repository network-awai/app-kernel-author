import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CharterTranche } from './CharterTranche.js';
import type { OracleRecord } from './OracleRecord.js';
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

export namespace BuildVerification {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'jvmFreePassed'
    | 'kotobaCheckPassed'
    | 'kotobaCompilePassed'
    | 'trancheId'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationId'
    | 'verifiedAt';

  export interface Links {
    readonly authoringTranche: $SingleLinkAccessor<CharterTranche>;
    readonly oracleRecords: OracleRecord.ObjectSet;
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
     *   display name: 'JvmFreePassed'
     */
    readonly jvmFreePassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KotobaCheckPassed'
     */
    readonly kotobaCheckPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KotobaCompilePassed'
     */
    readonly kotobaCompilePassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrancheId'
     */
    readonly trancheId: $PropType['string'] | undefined;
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
    readonly verificationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'VerifiedAt'
     */
    readonly verifiedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BuildVerification, BuildVerification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BuildVerification.Props = keyof BuildVerification.Props,
  > = $Osdk.Instance<BuildVerification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BuildVerification.Props = keyof BuildVerification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BuildVerification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BuildVerification';
  primaryKeyApiName: 'verificationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BuildVerification.ObjectSet;
    props: BuildVerification.Props;
    linksType: BuildVerification.Links;
    strictProps: BuildVerification.StrictProps;
    requiredProps: 'verificationId';
    apiName: 'BuildVerification';
    description: 'A record of build and acceptance verification for a tranche, covering kotoba and jvm-free toolchain checks.';
    displayName: 'Build Verification';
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
      authoringTranche: $ObjectMetadata.Link<CharterTranche, false>;
      oracleRecords: $ObjectMetadata.Link<OracleRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'verificationId';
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
       *   display name: 'JvmFreePassed'
       */
      jvmFreePassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KotobaCheckPassed'
       */
      kotobaCheckPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KotobaCompilePassed'
       */
      kotobaCompilePassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrancheId'
       */
      trancheId: $PropertyDef<'string', 'nullable', 'single'>;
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
      verificationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerifiedAt'
       */
      verifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.BuildVerification';
    status: 'ACTIVE';
    titleProperty: 'verificationId';
    type: 'object';
    visibility: undefined;
  };
}

export const BuildVerification = {
  type: 'object',
  apiName: 'BuildVerification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'verificationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BuildVerification',
  },
} satisfies BuildVerification & { internalDoNotUseMetadata: { rid: string } } as BuildVerification;
