export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hs" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hs-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hsclassificationactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHs" as const;
export const ONTOLOGY_DISPLAY_NAME = "HS Classification Actor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the HS (Harmonized System) tariff classification actor boundary, modelling trade goods, classification plans, regulatory overlays, effect descriptions, and actor manifests as att" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hsClassificationActorToRepositoryAnchor",
    "fromObject": "TradeGood",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hsClassificationActorToCanonicalParent",
    "fromObject": "TradeGood",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/hs-classification-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TradeGood": "entityId",
  "TariffHeading": "entityId",
  "ClassificationPlan": "entityId",
  "RegulatoryOverlay": "entityId",
  "EffectDescription": "entityId",
  "ActorManifest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-classification-plan": {
    "objectType": "ClassificationPlan",
    "primaryKey": "entityId"
  },
  "link-trade-good-to-heading": {
    "objectType": "TradeGood",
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
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
