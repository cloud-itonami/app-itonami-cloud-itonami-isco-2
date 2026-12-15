import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureEvidenceTrail {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    checksum: {
      displayName: 'Checksum';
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
    evidenceId: {
      displayName: 'EvidenceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evidenceType: {
      displayName: 'EvidenceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    profileId: {
      displayName: 'ProfileId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceSystem: {
      displayName: 'SourceSystem';
      multiplicity: false;
      nullable: false;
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
   * Record a new auditable evidence artifact with checksum and source system metadata.
   */
  export interface Params {
    readonly capturedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly checksum?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly profileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceSystem: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new auditable evidence artifact with checksum and source system metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureEvidenceTrail.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureEvidenceTrail.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new auditable evidence artifact with checksum and source system metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} capturedAt
 * @param {ActionParam.PrimitiveType<"string">} [checksum]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} evidenceId
 * @param {ActionParam.PrimitiveType<"string">} evidenceType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [profileId]
 * @param {ActionParam.PrimitiveType<"string">} sourceSystem
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureEvidenceTrail extends ActionDefinition<captureEvidenceTrail.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureEvidenceTrail';
    description: 'Record a new auditable evidence artifact with checksum and source system metadata.';
    displayName: 'Capture Evidence Trail';
    modifiedEntities: {
      EvidenceTrail: {
        created: true;
        modified: false;
      };
    };
    parameters: captureEvidenceTrail.ParamsDefinition;
    rid: 'ri.action.capture-evidence-trail';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-evidence-trail';

    signatures: captureEvidenceTrail.Signatures;
  };
  apiName: 'captureEvidenceTrail';
  type: 'action';
  unsanitizedApiName: 'capture-evidence-trail';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureEvidenceTrail: captureEvidenceTrail = {
  apiName: 'captureEvidenceTrail',
  type: 'action',
  unsanitizedApiName: 'capture-evidence-trail',
  osdkMetadata: $osdkMetadata,
};
