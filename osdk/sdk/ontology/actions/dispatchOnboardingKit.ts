import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchOnboardingKit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveredAt: {
      displayName: 'DeliveredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    deliveryStatus: {
      displayName: 'DeliveryStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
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
    isTracked: {
      displayName: 'IsTracked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    kitContents: {
      displayName: 'KitContents';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kitId: {
      displayName: 'KitId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordId: {
      displayName: 'RecordId';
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
   * Dispatch an onboarding kit to a newly hired professional worker and set delivery status to in-transit.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly deliveryStatus: ActionParam.PrimitiveType<'string'>;

    readonly dispatchedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTracked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly kitContents: ActionParam.PrimitiveType<'string'>;

    readonly kitId: ActionParam.PrimitiveType<'string'>;

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatch an onboarding kit to a newly hired professional worker and set delivery status to in-transit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchOnboardingKit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchOnboardingKit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatch an onboarding kit to a newly hired professional worker and set delivery status to in-transit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deliveredAt]
 * @param {ActionParam.PrimitiveType<"string">} deliveryStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTracked]
 * @param {ActionParam.PrimitiveType<"string">} kitContents
 * @param {ActionParam.PrimitiveType<"string">} kitId
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchOnboardingKit extends ActionDefinition<dispatchOnboardingKit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchOnboardingKit';
    description: 'Dispatch an onboarding kit to a newly hired professional worker and set delivery status to in-transit.';
    displayName: 'Dispatch Onboarding Kit';
    modifiedEntities: {
      OnboardingKit: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchOnboardingKit.ParamsDefinition;
    rid: 'ri.action.dispatch-onboarding-kit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-onboarding-kit';

    signatures: dispatchOnboardingKit.Signatures;
  };
  apiName: 'dispatchOnboardingKit';
  type: 'action';
  unsanitizedApiName: 'dispatch-onboarding-kit';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchOnboardingKit: dispatchOnboardingKit = {
  apiName: 'dispatchOnboardingKit',
  type: 'action',
  unsanitizedApiName: 'dispatch-onboarding-kit',
  osdkMetadata: $osdkMetadata,
};
