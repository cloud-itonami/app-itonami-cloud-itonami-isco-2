import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncGovernanceProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cronSchedule: {
      displayName: 'CronSchedule';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    profileId: {
      displayName: 'ProfileId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    profileName: {
      displayName: 'ProfileName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roboticsEnabled: {
      displayName: 'RoboticsEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    soulDirective: {
      displayName: 'SoulDirective';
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
   * Synchronize the Hermes bot governance profile with the latest SOUL directive and cron configuration.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cronSchedule: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly profileId: ActionParam.PrimitiveType<'string'>;

    readonly profileName: ActionParam.PrimitiveType<'string'>;

    readonly roboticsEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly soulDirective: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Synchronize the Hermes bot governance profile with the latest SOUL directive and cron configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncGovernanceProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncGovernanceProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Synchronize the Hermes bot governance profile with the latest SOUL directive and cron configuration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cronSchedule
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} profileId
 * @param {ActionParam.PrimitiveType<"string">} profileName
 * @param {ActionParam.PrimitiveType<"boolean">} [roboticsEnabled]
 * @param {ActionParam.PrimitiveType<"string">} soulDirective
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncGovernanceProfile extends ActionDefinition<syncGovernanceProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncGovernanceProfile';
    description: 'Synchronize the Hermes bot governance profile with the latest SOUL directive and cron configuration.';
    displayName: 'Sync Governance Profile';
    modifiedEntities: {
      GovernanceProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: syncGovernanceProfile.ParamsDefinition;
    rid: 'ri.action.sync-governance-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-governance-profile';

    signatures: syncGovernanceProfile.Signatures;
  };
  apiName: 'syncGovernanceProfile';
  type: 'action';
  unsanitizedApiName: 'sync-governance-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncGovernanceProfile: syncGovernanceProfile = {
  apiName: 'syncGovernanceProfile',
  type: 'action',
  unsanitizedApiName: 'sync-governance-profile',
  osdkMetadata: $osdkMetadata,
};
