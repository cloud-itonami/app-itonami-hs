import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerClassificationPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorBoundary: {
      displayName: 'ActorBoundary';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ceiling: {
      displayName: 'Ceiling';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    constitutionalStatus: {
      displayName: 'ConstitutionalStatus';
      multiplicity: false;
      nullable: false;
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
    entityId: {
      displayName: 'EntityId';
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
    planName: {
      displayName: 'PlanName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scaffoldFlag: {
      displayName: 'ScaffoldFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Registers a new murakumo plan boundary cell as a classification plan with constitutional status and ceiling constraints.
   */
  export interface Params {
    readonly actorBoundary: ActionParam.PrimitiveType<'string'>;

    readonly ceiling?: ActionParam.PrimitiveType<'string'> | null;

    readonly constitutionalStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly planName: ActionParam.PrimitiveType<'string'>;

    readonly scaffoldFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new murakumo plan boundary cell as a classification plan with constitutional status and ceiling constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerClassificationPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerClassificationPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new murakumo plan boundary cell as a classification plan with constitutional status and ceiling constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorBoundary
 * @param {ActionParam.PrimitiveType<"string">} [ceiling]
 * @param {ActionParam.PrimitiveType<"string">} constitutionalStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} planName
 * @param {ActionParam.PrimitiveType<"boolean">} [scaffoldFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerClassificationPlan extends ActionDefinition<registerClassificationPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerClassificationPlan';
    description: 'Registers a new murakumo plan boundary cell as a classification plan with constitutional status and ceiling constraints.';
    displayName: 'Register Classification Plan';
    modifiedEntities: {
      ClassificationPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: registerClassificationPlan.ParamsDefinition;
    rid: 'ri.action.register-classification-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-classification-plan';

    signatures: registerClassificationPlan.Signatures;
  };
  apiName: 'registerClassificationPlan';
  type: 'action';
  unsanitizedApiName: 'register-classification-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerClassificationPlan: registerClassificationPlan = {
  apiName: 'registerClassificationPlan',
  type: 'action',
  unsanitizedApiName: 'register-classification-plan',
  osdkMetadata: $osdkMetadata,
};
