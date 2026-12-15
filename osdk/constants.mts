export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hs" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hs-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hsmurakumoclassification" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHs" as const;
export const ONTOLOGY_DISPLAY_NAME = "HS Murakumo Classification Boundary" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Harmonized System tariff classification planning boundary, modeling the attested-plan scaffold that describes classification effects without executing them." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hs-murakumo-classification-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ClassificationPlan": "entityId",
  "TariffHeading": "entityId",
  "TradeGood": "entityId",
  "RegulatoryOverlay": "entityId",
  "EffectDescription": "entityId",
  "ActorManifest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-classification-plan": {
    "objectType": "ClassificationPlan",
    "primaryKey": "entityId"
  },
  "emit-effect-description": {
    "objectType": "EffectDescription",
    "primaryKey": "entityId"
  },
  "apply-regulatory-overlay": {
    "objectType": "RegulatoryOverlay",
    "primaryKey": "entityId"
  },
  "validate-actor-manifest": {
    "objectType": "ActorManifest",
    "primaryKey": "entityId"
  },
  "link-trade-good-to-heading": {
    "objectType": "TradeGood",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
