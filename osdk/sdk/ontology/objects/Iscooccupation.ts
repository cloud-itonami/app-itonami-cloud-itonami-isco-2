import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PersonnelRecord } from './PersonnelRecord.js';
import type { SkillsAssessment } from './SkillsAssessment.js';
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

export namespace Iscooccupation {
  export type PropertyKeys =
    | 'assessmentId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'iscoId'
    | 'majorGroup'
    | 'occupationTitle'
    | 'occupationTitleJa'
    | 'subMajorGroup'
    | 'unitGroup'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly occupation: $SingleLinkAccessor<SkillsAssessment>;
    readonly personnelRecords: PersonnelRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessmentId'
     */
    readonly assessmentId: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IscoId'
     */
    readonly iscoId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MajorGroup'
     */
    readonly majorGroup: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OccupationTitle'
     */
    readonly occupationTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OccupationTitleJa'
     */
    readonly occupationTitleJa: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubMajorGroup'
     */
    readonly subMajorGroup: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitGroup'
     */
    readonly unitGroup: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Iscooccupation, Iscooccupation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Iscooccupation.Props = keyof Iscooccupation.Props,
  > = $Osdk.Instance<Iscooccupation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Iscooccupation.Props = keyof Iscooccupation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Iscooccupation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Iscooccupation';
  primaryKeyApiName: 'iscoId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Iscooccupation.ObjectSet;
    props: Iscooccupation.Props;
    linksType: Iscooccupation.Links;
    strictProps: Iscooccupation.StrictProps;
    requiredProps: 'iscoId';
    apiName: 'Iscooccupation';
    description: 'An ISCO-08 occupational classification entry within major group 2 (Professionals).';
    displayName: 'ISCO Occupation';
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
      occupation: $ObjectMetadata.Link<SkillsAssessment, false>;
      personnelRecords: $ObjectMetadata.Link<PersonnelRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'iscoId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessmentId'
       */
      assessmentId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IscoId'
       */
      iscoId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MajorGroup'
       */
      majorGroup: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OccupationTitle'
       */
      occupationTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OccupationTitleJa'
       */
      occupationTitleJa: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubMajorGroup'
       */
      subMajorGroup: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitGroup'
       */
      unitGroup: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.Iscooccupation';
    status: 'ACTIVE';
    titleProperty: 'iscoId';
    type: 'object';
    visibility: undefined;
  };
}

export const Iscooccupation = {
  type: 'object',
  apiName: 'Iscooccupation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'iscoId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Iscooccupation',
  },
} satisfies Iscooccupation & { internalDoNotUseMetadata: { rid: string } } as Iscooccupation;
