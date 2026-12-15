import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductQualificationAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessedAt: {
      displayName: 'AssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assessmentType: {
      displayName: 'AssessmentType';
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
    evidenceScore: {
      displayName: 'EvidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    neverAssertedQualified: {
      displayName: 'NeverAssertedQualified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    newState: {
      displayName: 'NewState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    previousState: {
      displayName: 'PreviousState';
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
   * Initiates a qualification assessment for a trades person, evaluating evidence and transitioning between the four permitted states.
   */
  export interface Params {
    readonly assessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assessmentType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly neverAssertedQualified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly newState: ActionParam.PrimitiveType<'string'>;

    readonly previousState: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a qualification assessment for a trades person, evaluating evidence and transitioning between the four permitted states.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductQualificationAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductQualificationAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a qualification assessment for a trades person, evaluating evidence and transitioning between the four permitted states.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessedAt]
 * @param {ActionParam.PrimitiveType<"string">} assessmentType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [evidenceScore]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [neverAssertedQualified]
 * @param {ActionParam.PrimitiveType<"string">} newState
 * @param {ActionParam.PrimitiveType<"string">} previousState
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductQualificationAssessment extends ActionDefinition<conductQualificationAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductQualificationAssessment';
    description: 'Initiates a qualification assessment for a trades person, evaluating evidence and transitioning between the four permitted states.';
    displayName: 'Conduct Qualification Assessment';
    modifiedEntities: {
      QualificationAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: conductQualificationAssessment.ParamsDefinition;
    rid: 'ri.action.conduct-qualification-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-qualification-assessment';

    signatures: conductQualificationAssessment.Signatures;
  };
  apiName: 'conductQualificationAssessment';
  type: 'action';
  unsanitizedApiName: 'conduct-qualification-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductQualificationAssessment: conductQualificationAssessment = {
  apiName: 'conductQualificationAssessment',
  type: 'action',
  unsanitizedApiName: 'conduct-qualification-assessment',
  osdkMetadata: $osdkMetadata,
};
