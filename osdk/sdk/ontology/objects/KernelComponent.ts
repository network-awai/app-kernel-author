import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CharterTranche } from './CharterTranche.js';
import type { DispositionRecord } from './DispositionRecord.js';
import type { CharterRule } from './CharterRule.js';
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

export namespace KernelComponent {
  export type PropertyKeys =
    | 'componentId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isMigrated'
    | 'layer'
    | 'publicSurfaceCount'
    | 'ruleId'
    | 'sourceLanguage'
    | 'trancheId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authoringTranche: $SingleLinkAccessor<CharterTranche>;
    readonly dispositionRecords: DispositionRecord.ObjectSet;
    readonly governingRule: $SingleLinkAccessor<CharterRule>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComponentId'
     */
    readonly componentId: $PropType['string'];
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
     *   display name: 'IsMigrated'
     */
    readonly isMigrated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Layer'
     */
    readonly layer: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicSurfaceCount'
     */
    readonly publicSurfaceCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleId'
     */
    readonly ruleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceLanguage'
     */
    readonly sourceLanguage: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KernelComponent, KernelComponent.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KernelComponent.Props = keyof KernelComponent.Props,
  > = $Osdk.Instance<KernelComponent, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KernelComponent.Props = keyof KernelComponent.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KernelComponent extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KernelComponent';
  primaryKeyApiName: 'componentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KernelComponent.ObjectSet;
    props: KernelComponent.Props;
    linksType: KernelComponent.Links;
    strictProps: KernelComponent.StrictProps;
    requiredProps: 'componentId';
    apiName: 'KernelComponent';
    description: 'A kernel component that exists in either the decision layer (Kotoba/CLJK) or the mechanism layer (C/asm), tracked for migration status.';
    displayName: 'Kernel Component';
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
      dispositionRecords: $ObjectMetadata.Link<DispositionRecord, true>;
      governingRule: $ObjectMetadata.Link<CharterRule, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'componentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComponentId'
       */
      componentId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsMigrated'
       */
      isMigrated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Layer'
       */
      layer: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicSurfaceCount'
       */
      publicSurfaceCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleId'
       */
      ruleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceLanguage'
       */
      sourceLanguage: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.KernelComponent';
    status: 'ACTIVE';
    titleProperty: 'componentId';
    type: 'object';
    visibility: undefined;
  };
}

export const KernelComponent = {
  type: 'object',
  apiName: 'KernelComponent',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'componentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KernelComponent',
  },
} satisfies KernelComponent & { internalDoNotUseMetadata: { rid: string } } as KernelComponent;
