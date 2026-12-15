import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EvidenceTrail } from './EvidenceTrail.js';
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

export namespace GovernanceProfile {
  export type PropertyKeys =
    | 'createdAt'
    | 'cronSchedule'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastSyncedAt'
    | 'profileId'
    | 'profileName'
    | 'roboticsEnabled'
    | 'soulDirective'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly evidenceTrails: EvidenceTrail.ObjectSet;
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
     *   display name: 'CronSchedule'
     */
    readonly cronSchedule: $PropType['string'] | undefined;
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
     *   display name: 'LastSyncedAt'
     */
    readonly lastSyncedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProfileId'
     */
    readonly profileId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProfileName'
     */
    readonly profileName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoboticsEnabled'
     */
    readonly roboticsEnabled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SoulDirective'
     */
    readonly soulDirective: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GovernanceProfile, GovernanceProfile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernanceProfile.Props = keyof GovernanceProfile.Props,
  > = $Osdk.Instance<GovernanceProfile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernanceProfile.Props = keyof GovernanceProfile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GovernanceProfile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GovernanceProfile';
  primaryKeyApiName: 'profileId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GovernanceProfile.ObjectSet;
    props: GovernanceProfile.Props;
    linksType: GovernanceProfile.Links;
    strictProps: GovernanceProfile.StrictProps;
    requiredProps: 'profileId';
    apiName: 'GovernanceProfile';
    description: 'A Hermes bot governance profile governing ISCO-08 major group 2 operations.';
    displayName: 'Governance Profile';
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
      evidenceTrails: $ObjectMetadata.Link<EvidenceTrail, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'profileId';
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
       *   display name: 'CronSchedule'
       */
      cronSchedule: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LastSyncedAt'
       */
      lastSyncedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProfileId'
       */
      profileId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProfileName'
       */
      profileName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoboticsEnabled'
       */
      roboticsEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SoulDirective'
       */
      soulDirective: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.GovernanceProfile';
    status: 'ACTIVE';
    titleProperty: 'profileId';
    type: 'object';
    visibility: undefined;
  };
}

export const GovernanceProfile = {
  type: 'object',
  apiName: 'GovernanceProfile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'profileId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GovernanceProfile',
  },
} satisfies GovernanceProfile & { internalDoNotUseMetadata: { rid: string } } as GovernanceProfile;
