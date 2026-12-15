import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace adjudicateSafetyProtocol {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicableTrades: {
      displayName: 'ApplicableTrades';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    automationAssistAllowed: {
      displayName: 'AutomationAssistAllowed';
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
    effectiveFrom: {
      displayName: 'EffectiveFrom';
      multiplicity: false;
      nullable: true;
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
    humanApprovalRequired: {
      displayName: 'HumanApprovalRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    protocolName: {
      displayName: 'ProtocolName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskThreshold: {
      displayName: 'RiskThreshold';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Records a human adjudication decision for a safety protocol, confirming that dangerous-work decisions are made by humans and automation assists only.
   */
  export interface Params {
    readonly applicableTrades: ActionParam.PrimitiveType<'string'>;

    readonly automationAssistAllowed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly humanApprovalRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly protocolName: ActionParam.PrimitiveType<'string'>;

    readonly riskThreshold?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a human adjudication decision for a safety protocol, confirming that dangerous-work decisions are made by humans and automation assists only.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: adjudicateSafetyProtocol.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<adjudicateSafetyProtocol.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a human adjudication decision for a safety protocol, confirming that dangerous-work decisions are made by humans and automation assists only.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicableTrades
 * @param {ActionParam.PrimitiveType<"boolean">} [automationAssistAllowed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveFrom]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} humanApprovalRequired
 * @param {ActionParam.PrimitiveType<"string">} protocolName
 * @param {ActionParam.PrimitiveType<"double">} [riskThreshold]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface adjudicateSafetyProtocol extends ActionDefinition<adjudicateSafetyProtocol.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'adjudicateSafetyProtocol';
    description: 'Records a human adjudication decision for a safety protocol, confirming that dangerous-work decisions are made by humans and automation assists only.';
    displayName: 'Adjudicate Safety Protocol';
    modifiedEntities: {
      SafetyProtocol: {
        created: true;
        modified: false;
      };
    };
    parameters: adjudicateSafetyProtocol.ParamsDefinition;
    rid: 'ri.action.adjudicate-safety-protocol';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'adjudicate-safety-protocol';

    signatures: adjudicateSafetyProtocol.Signatures;
  };
  apiName: 'adjudicateSafetyProtocol';
  type: 'action';
  unsanitizedApiName: 'adjudicate-safety-protocol';
  osdkMetadata: typeof $osdkMetadata;
}

export const adjudicateSafetyProtocol: adjudicateSafetyProtocol = {
  apiName: 'adjudicateSafetyProtocol',
  type: 'action',
  unsanitizedApiName: 'adjudicate-safety-protocol',
  osdkMetadata: $osdkMetadata,
};
