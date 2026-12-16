import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTradeGood = defineObject({
  apiName: "TradeGood",
  displayName: "Trade Good",
  pluralDisplayName: "Trade Goods",
  description: "A physical or digital good subject to international tariff classification under the Harmonized System.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gtin: str(),
    cpcCode: str(),
    isicCode: str(),
    description: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTariffHeading = defineObject({
  apiName: "TariffHeading",
  displayName: "Tariff Heading",
  pluralDisplayName: "Tariff Headings",
  description: "A node in the HS hierarchical classification tree (section / chapter / heading / subheading).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    headingCode: str(),
    level: str(),
    parentCode: str(),
    description: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClassificationPlan = defineObject({
  apiName: "ClassificationPlan",
  displayName: "Classification Plan",
  pluralDisplayName: "Classification Plans",
  description: "A registered plan describing how a set of trade goods should be classified, including scope and execution constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planName: str(),
    statusLabel: str(),
    domainRef: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryOverlay = defineObject({
  apiName: "RegulatoryOverlay",
  displayName: "Regulatory Overlay",
  pluralDisplayName: "Regulatory Overlays",
  description: "A country-specific or jurisdiction-specific regulatory layer that modifies or constrains tariff classification outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    overlayType: str(),
    effectiveFrom: ts(),
    effectiveTo: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEffectDescription = defineObject({
  apiName: "EffectDescription",
  displayName: "Effect Description",
  pluralDisplayName: "Effect Descriptions",
  description: "A pure-function output record describing a classification effect without executing it, per the attested-plan boundary.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    effectType: str(),
    resultSummary: str(),
    confidence: dbl(),
    isExecuted: bool(),
    emittedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "A JSON-LD manifest declaring actor identity, governance posture, and pipeline boundaries for the HS classification actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    constitutionalStatus: str(),
    actorBoundary: str(),
    isScaffold: bool(),
    validatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTradeGoodClassifiedByPlan = defineLink({
  apiName: "tradeGoodClassifiedByPlan",
  one: {
    object: objTradeGood,
    metadata: {
      apiName: "classifiedGoods",
      displayName: "classifiedGoods",
      pluralDisplayName: "classifiedGoods",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClassificationPlan,
    metadata: {
      apiName: "classificationPlan",
      displayName: "classificationPlan",
      pluralDisplayName: "classificationPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTradeGoodMappedToHeading = defineLink({
  apiName: "tradeGoodMappedToHeading",
  one: {
    object: objTradeGood,
    metadata: {
      apiName: "mappedGoods",
      displayName: "mappedGoods",
      pluralDisplayName: "mappedGoods",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTariffHeading,
    metadata: {
      apiName: "tariffHeading",
      displayName: "tariffHeading",
      pluralDisplayName: "tariffHeading",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClassificationPlanSubjectToOverlay = defineLink({
  apiName: "classificationPlanSubjectToOverlay",
  one: {
    object: objClassificationPlan,
    metadata: {
      apiName: "subjectGoods",
      displayName: "subjectGoods",
      pluralDisplayName: "subjectGoods",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryOverlay,
    metadata: {
      apiName: "regulatoryOverlay",
      displayName: "regulatoryOverlay",
      pluralDisplayName: "regulatoryOverlay",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClassificationPlanEmitsEffect = defineLink({
  apiName: "classificationPlanEmitsEffect",
  one: {
    object: objClassificationPlan,
    metadata: {
      apiName: "emittingPlan",
      displayName: "emittingPlan",
      pluralDisplayName: "emittingPlan",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEffectDescription,
    metadata: {
      apiName: "effectDescriptions",
      displayName: "effectDescriptions",
      pluralDisplayName: "effectDescriptions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorManifestGovernsPlan = defineLink({
  apiName: "actorManifestGovernsPlan",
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
      apiName: "actorManifest",
      displayName: "actorManifest",
      pluralDisplayName: "actorManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hsClassificationActorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hsClassificationActorGovernedRecords",
      displayName: "hsClassificationActorGovernedRecords",
      pluralDisplayName: "hsClassificationActorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeGood,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "hsClassificationActorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hsClassificationActorDomainItems",
      displayName: "hsClassificationActorDomainItems",
      pluralDisplayName: "hsClassificationActorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeGood,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterClassificationPlan = defineCreateObjectAction({
  objectType: objClassificationPlan,
  apiName: "register-classification-plan",
  displayName: "Register Classification Plan",
  description: "Registers a new classification plan with execution mode, validation digest, and egress posture constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planName: reqStr(),
    statusLabel: reqStr(),
    domainRef: reqStr(),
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
  displayName: "Link Trade Good to Tariff Heading",
  description: "Creates a link between a trade good and its assigned tariff heading in the HS hierarchy.",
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

export const actionEmitEffectDescription = defineCreateObjectAction({
  objectType: objEffectDescription,
  apiName: "emit-effect-description",
  displayName: "Emit Effect Description",
  description: "Emits a pure-function effect description record from a classification plan without executing it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    effectType: reqStr(),
    resultSummary: reqStr(),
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
  description: "Applies a jurisdiction-specific regulatory overlay to a classification plan, constraining classification outcomes.",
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
  description: "Validates the actor manifest against governance and identity constraints, updating the validatedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    constitutionalStatus: reqStr(),
    actorBoundary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
