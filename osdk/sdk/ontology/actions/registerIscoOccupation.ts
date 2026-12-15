import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerIscoOccupation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentId: {
      displayName: 'AssessmentId';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iscoId: {
      displayName: 'IscoId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    majorGroup: {
      displayName: 'MajorGroup';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    occupationTitle: {
      displayName: 'OccupationTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    occupationTitleJa: {
      displayName: 'OccupationTitleJa';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    subMajorGroup: {
      displayName: 'SubMajorGroup';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    unitGroup: {
      displayName: 'UnitGroup';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Register a new ISCO-08 occupation entry into the major group 2 taxonomy.
   */
  export interface Params {
    readonly assessmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iscoId: ActionParam.PrimitiveType<'string'>;

    readonly majorGroup: ActionParam.PrimitiveType<'integer'>;

    readonly occupationTitle: ActionParam.PrimitiveType<'string'>;

    readonly occupationTitleJa: ActionParam.PrimitiveType<'string'>;

    readonly subMajorGroup?: ActionParam.PrimitiveType<'integer'> | null;

    readonly unitGroup?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new ISCO-08 occupation entry into the major group 2 taxonomy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerIscoOccupation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerIscoOccupation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new ISCO-08 occupation entry into the major group 2 taxonomy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assessmentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} iscoId
 * @param {ActionParam.PrimitiveType<"integer">} majorGroup
 * @param {ActionParam.PrimitiveType<"string">} occupationTitle
 * @param {ActionParam.PrimitiveType<"string">} occupationTitleJa
 * @param {ActionParam.PrimitiveType<"integer">} [subMajorGroup]
 * @param {ActionParam.PrimitiveType<"integer">} [unitGroup]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerIscoOccupation extends ActionDefinition<registerIscoOccupation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerIscoOccupation';
    description: 'Register a new ISCO-08 occupation entry into the major group 2 taxonomy.';
    displayName: 'Register ISCO Occupation';
    modifiedEntities: {
      Iscooccupation: {
        created: true;
        modified: false;
      };
    };
    parameters: registerIscoOccupation.ParamsDefinition;
    rid: 'ri.action.register-isco-occupation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-isco-occupation';

    signatures: registerIscoOccupation.Signatures;
  };
  apiName: 'registerIscoOccupation';
  type: 'action';
  unsanitizedApiName: 'register-isco-occupation';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerIscoOccupation: registerIscoOccupation = {
  apiName: 'registerIscoOccupation',
  type: 'action',
  unsanitizedApiName: 'register-isco-occupation',
  osdkMetadata: $osdkMetadata,
};
