<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hs — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hs-v1`
- **Display Name**: HS Classification Actor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hsClassificationActorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hsClassificationActorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `TradeGood` (PK: `entityId`) — A physical or digital good subject to international tariff classification under the Harmonized System.
- `TariffHeading` (PK: `entityId`) — A node in the HS hierarchical classification tree (section / chapter / heading / subheading).
- `ClassificationPlan` (PK: `entityId`) — A registered plan describing how a set of trade goods should be classified, including scope and execution constraints.
- `RegulatoryOverlay` (PK: `entityId`) — A country-specific or jurisdiction-specific regulatory layer that modifies or constrains tariff classification outcomes.
- `EffectDescription` (PK: `entityId`) — A pure-function output record describing a classification effect without executing it, per the attested-plan boundary.
- `ActorManifest` (PK: `entityId`) — A JSON-LD manifest declaring actor identity, governance posture, and pipeline boundaries for the HS classification actor.
