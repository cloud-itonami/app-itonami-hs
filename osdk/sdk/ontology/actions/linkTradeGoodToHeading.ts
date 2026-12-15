import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace linkTradeGoodToHeading {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cpcCode: {
      displayName: 'CpcCode';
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
    goodsDescription: {
      displayName: 'GoodsDescription';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gtin: {
      displayName: 'Gtin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    originCountryCode: {
      displayName: 'OriginCountryCode';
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
   * Associates a trade good with a tariff heading via a classification effect, recording GTIN/CPC/ISIC cross-references.
   */
  export interface Params {
    readonly cpcCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly goodsDescription?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gtin: ActionParam.PrimitiveType<'string'>;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly originCountryCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Associates a trade good with a tariff heading via a classification effect, recording GTIN/CPC/ISIC cross-references.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: linkTradeGoodToHeading.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<linkTradeGoodToHeading.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Associates a trade good with a tariff heading via a classification effect, recording GTIN/CPC/ISIC cross-references.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cpcCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [goodsDescription]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} gtin
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"string">} [originCountryCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface linkTradeGoodToHeading extends ActionDefinition<linkTradeGoodToHeading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'linkTradeGoodToHeading';
    description: 'Associates a trade good with a tariff heading via a classification effect, recording GTIN/CPC/ISIC cross-references.';
    displayName: 'Link Trade Good to Heading';
    modifiedEntities: {
      TradeGood: {
        created: true;
        modified: false;
      };
    };
    parameters: linkTradeGoodToHeading.ParamsDefinition;
    rid: 'ri.action.link-trade-good-to-heading';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'link-trade-good-to-heading';

    signatures: linkTradeGoodToHeading.Signatures;
  };
  apiName: 'linkTradeGoodToHeading';
  type: 'action';
  unsanitizedApiName: 'link-trade-good-to-heading';
  osdkMetadata: typeof $osdkMetadata;
}

export const linkTradeGoodToHeading: linkTradeGoodToHeading = {
  apiName: 'linkTradeGoodToHeading',
  type: 'action',
  unsanitizedApiName: 'link-trade-good-to-heading',
  osdkMetadata: $osdkMetadata,
};
