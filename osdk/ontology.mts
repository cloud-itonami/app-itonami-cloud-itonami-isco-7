import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCraftTrade = defineObject({
  apiName: "CraftTrade",
  displayName: "Craft Trade",
  pluralDisplayName: "Craft Trades",
  description: "A craft-trade occupation within ISCO-08 major group 7 (subgroups 71–75), representing a specific trade such as carpentry, metal machining, or garment production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iscoCode: str(),
    tradeName: str(),
    tradeNameJa: str(),
    majorGroup: int(),
    subGroup: int(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkOrder = defineObject({
  apiName: "WorkOrder",
  displayName: "Work Order",
  pluralDisplayName: "Work Orders",
  description: "An append-only work order record tracking a specific craft-trades job, including assignment, inspection, and correction history.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    description: str(),
    status: str(),
    hazardLevel: str(),
    humanAdjudicated: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTradesPerson = defineObject({
  apiName: "TradesPerson",
  displayName: "Trades Person",
  pluralDisplayName: "Trades Persons",
  description: "An individual worker or tradesperson associated with craft-trade occupations, carrying qualification state and assignment history.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    qualificationState: str(),
    yearsOfExperience: int(),
    primaryTradeCode: str(),
    safetyCertified: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionRecord = defineObject({
  apiName: "InspectionRecord",
  displayName: "Inspection Record",
  pluralDisplayName: "Inspection Records",
  description: "An append-only inspection record documenting quality, safety, or compliance checks performed on a work order.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionType: str(),
    result: str(),
    findings: str(),
    severityScore: dbl(),
    inspectedAt: ts(),
    appendOnly: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyProtocol = defineObject({
  apiName: "SafetyProtocol",
  displayName: "Safety Protocol",
  pluralDisplayName: "Safety Protocols",
  description: "A safety protocol governing dangerous-work decisions within a craft-trade context, ensuring human adjudication and robot-assist-only constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    protocolName: str(),
    applicableTrades: str(),
    humanApprovalRequired: bool(),
    automationAssistAllowed: bool(),
    riskThreshold: dbl(),
    effectiveFrom: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualificationAssessment = defineObject({
  apiName: "QualificationAssessment",
  displayName: "Qualification Assessment",
  pluralDisplayName: "Qualification Assessments",
  description: "An assessment record evaluating a trades person's qualification state against craft-trade requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentType: str(),
    previousState: str(),
    newState: str(),
    evidenceScore: dbl(),
    assessedAt: ts(),
    neverAssertedQualified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTradeOrderAssignment = defineLink({
  apiName: "tradeOrderAssignment",
  one: {
    object: objCraftTrade,
    metadata: {
      apiName: "workOrders",
      displayName: "workOrders",
      pluralDisplayName: "workOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkOrder,
    metadata: {
      apiName: "craftTrade",
      displayName: "craftTrade",
      pluralDisplayName: "craftTrade",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPersonWorkOrder = defineLink({
  apiName: "personWorkOrder",
  one: {
    object: objTradesPerson,
    metadata: {
      apiName: "assignedWorkOrders",
      displayName: "assignedWorkOrders",
      pluralDisplayName: "assignedWorkOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkOrder,
    metadata: {
      apiName: "tradesPerson",
      displayName: "tradesPerson",
      pluralDisplayName: "tradesPerson",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderInspection = defineLink({
  apiName: "orderInspection",
  one: {
    object: objWorkOrder,
    metadata: {
      apiName: "inspectionRecords",
      displayName: "inspectionRecords",
      pluralDisplayName: "inspectionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionRecord,
    metadata: {
      apiName: "workOrder",
      displayName: "workOrder",
      pluralDisplayName: "workOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTradeSafetyProtocol = defineLink({
  apiName: "tradeSafetyProtocol",
  one: {
    object: objCraftTrade,
    metadata: {
      apiName: "safetyProtocols",
      displayName: "safetyProtocols",
      pluralDisplayName: "safetyProtocols",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyProtocol,
    metadata: {
      apiName: "craftTrade",
      displayName: "craftTrade",
      pluralDisplayName: "craftTrade",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPersonQualification = defineLink({
  apiName: "personQualification",
  one: {
    object: objTradesPerson,
    metadata: {
      apiName: "qualificationAssessments",
      displayName: "qualificationAssessments",
      pluralDisplayName: "qualificationAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualificationAssessment,
    metadata: {
      apiName: "tradesPerson",
      displayName: "tradesPerson",
      pluralDisplayName: "tradesPerson",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateWorkOrder = defineCreateObjectAction({
  objectType: objWorkOrder,
  apiName: "create-work-order",
  displayName: "Create Work Order",
  description: "Creates a new append-only work order for a craft-trade job, enforcing human-adjudication flag and hazard-level classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    description: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordInspection = defineCreateObjectAction({
  objectType: objInspectionRecord,
  apiName: "record-inspection",
  displayName: "Record Inspection",
  description: "Appends a new inspection record to a work order, capturing quality, safety, or compliance findings with severity scoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionType: reqStr(),
    result: reqStr(),
    findings: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateQualificationState = defineCreateObjectAction({
  objectType: objTradesPerson,
  apiName: "update-qualification-state",
  displayName: "Update Qualification State",
  description: "Transitions a trades person's qualification state among unverified, applying, valid, or not-required — never asserting blanket 'qualified'.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    qualificationState: reqStr(),
    yearsOfExperience: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdjudicateSafetyProtocol = defineCreateObjectAction({
  objectType: objSafetyProtocol,
  apiName: "adjudicate-safety-protocol",
  displayName: "Adjudicate Safety Protocol",
  description: "Records a human adjudication decision for a safety protocol, confirming that dangerous-work decisions are made by humans and automation assists only.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    protocolName: reqStr(),
    applicableTrades: reqStr(),
    humanApprovalRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCraftTrade = defineCreateObjectAction({
  objectType: objCraftTrade,
  apiName: "register-craft-trade",
  displayName: "Register Craft Trade",
  description: "Registers a new craft-trade occupation within ISCO-08 major group 7 (subgroups 71–75) into the taxonomy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iscoCode: reqStr(),
    tradeName: reqStr(),
    tradeNameJa: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductQualificationAssessment = defineCreateObjectAction({
  objectType: objQualificationAssessment,
  apiName: "conduct-qualification-assessment",
  displayName: "Conduct Qualification Assessment",
  description: "Initiates a qualification assessment for a trades person, evaluating evidence and transitioning between the four permitted states.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentType: reqStr(),
    previousState: reqStr(),
    newState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
