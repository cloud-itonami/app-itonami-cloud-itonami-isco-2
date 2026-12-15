import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PersonnelRecord } from './PersonnelRecord.js';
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

export namespace OnboardingKit {
  export type PropertyKeys =
    | 'createdAt'
    | 'deliveredAt'
    | 'deliveryStatus'
    | 'dispatchedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isTracked'
    | 'kitContents'
    | 'kitId'
    | 'recordId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly personnelRecord: $SingleLinkAccessor<PersonnelRecord>;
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
     *   display name: 'DeliveredAt'
     */
    readonly deliveredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveryStatus'
     */
    readonly deliveryStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchedAt'
     */
    readonly dispatchedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsTracked'
     */
    readonly isTracked: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KitContents'
     */
    readonly kitContents: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KitId'
     */
    readonly kitId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RecordId'
     */
    readonly recordId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<OnboardingKit, OnboardingKit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OnboardingKit.Props = keyof OnboardingKit.Props,
  > = $Osdk.Instance<OnboardingKit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OnboardingKit.Props = keyof OnboardingKit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OnboardingKit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OnboardingKit';
  primaryKeyApiName: 'kitId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OnboardingKit.ObjectSet;
    props: OnboardingKit.Props;
    linksType: OnboardingKit.Links;
    strictProps: OnboardingKit.StrictProps;
    requiredProps: 'kitId';
    apiName: 'OnboardingKit';
    description: 'A delivery kit or package for new professional worker onboarding.';
    displayName: 'Onboarding Kit';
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
      personnelRecord: $ObjectMetadata.Link<PersonnelRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'kitId';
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
       *   display name: 'DeliveredAt'
       */
      deliveredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveryStatus'
       */
      deliveryStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchedAt'
       */
      dispatchedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsTracked'
       */
      isTracked: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KitContents'
       */
      kitContents: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KitId'
       */
      kitId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordId'
       */
      recordId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.OnboardingKit';
    status: 'ACTIVE';
    titleProperty: 'kitId';
    type: 'object';
    visibility: undefined;
  };
}

export const OnboardingKit = {
  type: 'object',
  apiName: 'OnboardingKit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'kitId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OnboardingKit',
  },
} satisfies OnboardingKit & { internalDoNotUseMetadata: { rid: string } } as OnboardingKit;
