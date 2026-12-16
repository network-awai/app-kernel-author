<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-kernel-author — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-kernel-author-v1`
- **Display Name**: Kernel Authoring Charter
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kernelAuthorCharterToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kernelAuthorCharterToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CharterTranche` (PK: `trancheId`) — A single authoring tranche representing one kernel decision-core unit to be migrated from C/asm into .kotoba/.cljk.
- `KernelComponent` (PK: `componentId`) — A kernel component (decision or mechanism layer) tracked in the charter, with its layer classification and migration state.
- `CharterRule` (PK: `ruleId`) — An individual rule or constraint within the authoring charter, such as the JVM-free build requirement or the no-new-admission-path rule.
- `BuildVerification` (PK: `verificationId`) — A record of a build verification run, capturing JVM-free compliance and kotoba toolchain results.
- `OracleRecord` (PK: `oracleId`) — An oracle registration for validating kernel component behavior via .cljc oracle files using nbb/CLJS/nati runtimes.
- `DispositionRecord` (PK: `dispositionId`) — A classification record explaining why a kernel component cannot be migrated, per the authoring procedure step 1.
