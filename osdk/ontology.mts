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
  description: "Common governed interface for cloud-itonami/app-itonami-hs under ADR-2608130100 and ADR-0093.",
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

export const objClassificationPlan = defineObject({
  apiName: "ClassificationPlan",
  displayName: "Classification Plan",
  pluralDisplayName: "Classification Plans",
  description: "A pure-function plan boundary cell that describes tariff classification effects for a trade good without executing them.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planName: str(),
    constitutionalStatus: str(),
    actorBoundary: str(),
    scaffoldFlag: bool(),
    ceiling: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTariffHeading = defineObject({
  apiName: "TariffHeading",
  displayName: "Tariff Heading",
  pluralDisplayName: "Tariff Headings",
  description: "A node in the HS hierarchical classification tree representing a heading or subheading level.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    headingCode: str(),
    sectionCode: str(),
    chapterCode: str(),
    description: str(),
    depthLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTradeGood = defineObject({
  apiName: "TradeGood",
  displayName: "Trade Good",
  pluralDisplayName: "Trade Goods",
  description: "A physical or digital trade good subject to tariff classification under the Harmonized System.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gtin: str(),
    cpcCode: str(),
    isicCode: str(),
    goodsDescription: str(),
    originCountryCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryOverlay = defineObject({
  apiName: "RegulatoryOverlay",
  displayName: "Regulatory Overlay",
  pluralDisplayName: "Regulatory Overlays",
  description: "A country-specific tariff or regulatory overlay that modifies base HS classification outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    overlayType: str(),
    effectiveFrom: ts(),
    effectiveUntil: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEffectDescription = defineObject({
  apiName: "EffectDescription",
  displayName: "Effect Description",
  pluralDisplayName: "Effect Descriptions",
  description: "A declarative description of a classification effect produced by a murakumo plan cell, without execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    effectKind: str(),
    targetHeadingCode: str(),
    confidence: dbl(),
    requiresExecution: bool(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "The JSON-LD manifest declaring actor identity, governance constraints, and pipeline boundaries for the murakumo actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    manifestVersion: str(),
    governanceConstraints: str(),
    pipelineBoundary: str(),
    lastValidatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducesEffectDescription = defineLink({
  apiName: "producesEffectDescription",
  one: {
    object: objClassificationPlan,
    metadata: {
      apiName: "effectDescriptions",
      displayName: "effectDescriptions",
      pluralDisplayName: "effectDescriptions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEffectDescription,
    metadata: {
      apiName: "producingPlan",
      displayName: "producingPlan",
      pluralDisplayName: "producingPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClassifiesTradeGood = defineLink({
  apiName: "classifiesTradeGood",
  one: {
    object: objEffectDescription,
    metadata: {
      apiName: "classifiedGoods",
      displayName: "classifiedGoods",
      pluralDisplayName: "classifiedGoods",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeGood,
    metadata: {
      apiName: "classifyingEffect",
      displayName: "classifyingEffect",
      pluralDisplayName: "classifyingEffect",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTargetsTariffHeading = defineLink({
  apiName: "targetsTariffHeading",
  one: {
    object: objEffectDescription,
    metadata: {
      apiName: "targetHeadings",
      displayName: "targetHeadings",
      pluralDisplayName: "targetHeadings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTariffHeading,
    metadata: {
      apiName: "targetOfEffect",
      displayName: "targetOfEffect",
      pluralDisplayName: "targetOfEffect",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModifiesClassification = defineLink({
  apiName: "modifiesClassification",
  one: {
    object: objRegulatoryOverlay,
    metadata: {
      apiName: "modifiedHeadings",
      displayName: "modifiedHeadings",
      pluralDisplayName: "modifiedHeadings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTariffHeading,
    metadata: {
      apiName: "modifyingOverlay",
      displayName: "modifyingOverlay",
      pluralDisplayName: "modifyingOverlay",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernsActor = defineLink({
  apiName: "governsActor",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "governedPlans",
      displayName: "governedPlans",
      pluralDisplayName: "governedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClassificationPlan,
    metadata: {
      apiName: "governingManifest",
      displayName: "governingManifest",
      pluralDisplayName: "governingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterClassificationPlan = defineCreateObjectAction({
  objectType: objClassificationPlan,
  apiName: "register-classification-plan",
  displayName: "Register Classification Plan",
  description: "Registers a new murakumo plan boundary cell as a classification plan with constitutional status and ceiling constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planName: reqStr(),
    constitutionalStatus: reqStr(),
    actorBoundary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitEffectDescription = defineCreateObjectAction({
  objectType: objEffectDescription,
  apiName: "emit-effect-description",
  displayName: "Emit Effect Description",
  description: "Records a declarative effect description produced by a classification plan without executing it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    effectKind: reqStr(),
    targetHeadingCode: reqStr(),
    confidence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyRegulatoryOverlay = defineCreateObjectAction({
  objectType: objRegulatoryOverlay,
  apiName: "apply-regulatory-overlay",
  displayName: "Apply Regulatory Overlay",
  description: "Applies a country-specific tariff or regulatory overlay to a tariff heading, marking it active or inactive.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    overlayType: reqStr(),
    effectiveFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateActorManifest = defineCreateObjectAction({
  objectType: objActorManifest,
  apiName: "validate-actor-manifest",
  displayName: "Validate Actor Manifest",
  description: "Validates the actor manifest against governance constraints and updates the last validation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    manifestVersion: reqStr(),
    governanceConstraints: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLinkTradeGoodToHeading = defineCreateObjectAction({
  objectType: objTradeGood,
  apiName: "link-trade-good-to-heading",
  displayName: "Link Trade Good to Heading",
  description: "Associates a trade good with a tariff heading via a classification effect, recording GTIN/CPC/ISIC cross-references.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gtin: reqStr(),
    cpcCode: reqStr(),
    isicCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
