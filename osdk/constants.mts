export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-7-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isco7crafttrades" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO Major 7 — Craft and Related Trades Workers" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 major group 7 craft-trades operations covering construction, metal machinery, printing, electrical trades, and food/clothing production with human-adjudicated safety, append-only" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isco7-craft-trades-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CraftTrade": "entityId",
  "WorkOrder": "entityId",
  "TradesPerson": "entityId",
  "InspectionRecord": "entityId",
  "SafetyProtocol": "entityId",
  "QualificationAssessment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-work-order": {
    "objectType": "WorkOrder",
    "primaryKey": "entityId"
  },
  "record-inspection": {
    "objectType": "InspectionRecord",
    "primaryKey": "entityId"
  },
  "update-qualification-state": {
    "objectType": "TradesPerson",
    "primaryKey": "entityId"
  },
  "adjudicate-safety-protocol": {
    "objectType": "SafetyProtocol",
    "primaryKey": "entityId"
  },
  "register-craft-trade": {
    "objectType": "CraftTrade",
    "primaryKey": "entityId"
  },
  "conduct-qualification-assessment": {
    "objectType": "QualificationAssessment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
