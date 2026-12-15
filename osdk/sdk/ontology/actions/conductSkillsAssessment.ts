import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductSkillsAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    assessmentId: {
      displayName: 'AssessmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    competencyScore: {
      displayName: 'CompetencyScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    mobilityReadiness: {
      displayName: 'MobilityReadiness';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetOccupationId: {
      displayName: 'TargetOccupationId';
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
  };

  /**
   * Create a new skills mobility assessment for a professional worker against a target ISCO occupation.
   */
  export interface Params {
    readonly assessmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly competencyScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mobilityReadiness: ActionParam.PrimitiveType<'boolean'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetOccupationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new skills mobility assessment for a professional worker against a target ISCO occupation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductSkillsAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductSkillsAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new skills mobility assessment for a professional worker against a target ISCO occupation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentDate
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"double">} competencyScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} mobilityReadiness
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"string">} [targetOccupationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductSkillsAssessment extends ActionDefinition<conductSkillsAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductSkillsAssessment';
    description: 'Create a new skills mobility assessment for a professional worker against a target ISCO occupation.';
    displayName: 'Conduct Skills Assessment';
    modifiedEntities: {
      SkillsAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: conductSkillsAssessment.ParamsDefinition;
    rid: 'ri.action.conduct-skills-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-skills-assessment';

    signatures: conductSkillsAssessment.Signatures;
  };
  apiName: 'conductSkillsAssessment';
  type: 'action';
  unsanitizedApiName: 'conduct-skills-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductSkillsAssessment: conductSkillsAssessment = {
  apiName: 'conductSkillsAssessment',
  type: 'action',
  unsanitizedApiName: 'conduct-skills-assessment',
  osdkMetadata: $osdkMetadata,
};
