import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCraftTrade {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'Active';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    iscoCode: {
      displayName: 'IscoCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    majorGroup: {
      displayName: 'MajorGroup';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    subGroup: {
      displayName: 'SubGroup';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    tradeName: {
      displayName: 'TradeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tradeNameJa: {
      displayName: 'TradeNameJa';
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
   * Registers a new craft-trade occupation within ISCO-08 major group 7 (subgroups 71–75) into the taxonomy.
   */
  export interface Params {
    readonly active?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iscoCode: ActionParam.PrimitiveType<'string'>;

    readonly majorGroup?: ActionParam.PrimitiveType<'integer'> | null;

    readonly subGroup?: ActionParam.PrimitiveType<'integer'> | null;

    readonly tradeName: ActionParam.PrimitiveType<'string'>;

    readonly tradeNameJa: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new craft-trade occupation within ISCO-08 major group 7 (subgroups 71–75) into the taxonomy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCraftTrade.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCraftTrade.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new craft-trade occupation within ISCO-08 major group 7 (subgroups 71–75) into the taxonomy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [active]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iscoCode
 * @param {ActionParam.PrimitiveType<"integer">} [majorGroup]
 * @param {ActionParam.PrimitiveType<"integer">} [subGroup]
 * @param {ActionParam.PrimitiveType<"string">} tradeName
 * @param {ActionParam.PrimitiveType<"string">} tradeNameJa
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCraftTrade extends ActionDefinition<registerCraftTrade.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCraftTrade';
    description: 'Registers a new craft-trade occupation within ISCO-08 major group 7 (subgroups 71–75) into the taxonomy.';
    displayName: 'Register Craft Trade';
    modifiedEntities: {
      CraftTrade: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCraftTrade.ParamsDefinition;
    rid: 'ri.action.register-craft-trade';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-craft-trade';

    signatures: registerCraftTrade.Signatures;
  };
  apiName: 'registerCraftTrade';
  type: 'action';
  unsanitizedApiName: 'register-craft-trade';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCraftTrade: registerCraftTrade = {
  apiName: 'registerCraftTrade',
  type: 'action',
  unsanitizedApiName: 'register-craft-trade',
  osdkMetadata: $osdkMetadata,
};
