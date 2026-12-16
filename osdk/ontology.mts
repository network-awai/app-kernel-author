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

export const objCharterTranche = defineObject({
  apiName: "CharterTranche",
  displayName: "Charter Tranche",
  pluralDisplayName: "Charter Tranches",
  description: "A single authoring tranche representing one kernel decision-core unit to be migrated from C/asm into .kotoba/.cljk.",
  primaryKeyPropertyApiName: "trancheId",
  titlePropertyApiName: "trancheId",
  implementsInterfaces: interfaceMapping,
  properties: {
    trancheId: str(),
    trancheTitle: str(),
    status: str(),
    openedAt: ts(),
    closedAt: ts(),
    isWholeComponent: bool(),
    admissionDigest: str(),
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

export const objKernelComponent = defineObject({
  apiName: "KernelComponent",
  displayName: "Kernel Component",
  pluralDisplayName: "Kernel Components",
  description: "A kernel component (decision or mechanism layer) tracked in the charter, with its layer classification and migration state.",
  primaryKeyPropertyApiName: "componentId",
  titlePropertyApiName: "componentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    componentId: str(),
    componentName: str(),
    layer: str(),
    sourceLanguage: str(),
    isMigrated: bool(),
    migrationProgress: dbl(),
    lastVerifiedAt: ts(),
    trancheId: str(),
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

export const objCharterRule = defineObject({
  apiName: "CharterRule",
  displayName: "Charter Rule",
  pluralDisplayName: "Charter Rules",
  description: "An individual rule or constraint within the authoring charter, such as the JVM-free build requirement or the no-new-admission-path rule.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleText: str(),
    adrReference: str(),
    isEnforced: bool(),
    severity: str(),
    trancheId: str(),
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

export const objBuildVerification = defineObject({
  apiName: "BuildVerification",
  displayName: "Build Verification",
  pluralDisplayName: "Build Verifications",
  description: "A record of a build verification run, capturing JVM-free compliance and kotoba toolchain results.",
  primaryKeyPropertyApiName: "verificationId",
  titlePropertyApiName: "verificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verificationId: str(),
    toolchain: str(),
    isJvmFree: bool(),
    isPassed: bool(),
    durationSeconds: dbl(),
    verifiedAt: ts(),
    outputDigest: str(),
    trancheId: str(),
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

export const objOracleRecord = defineObject({
  apiName: "OracleRecord",
  displayName: "Oracle Record",
  pluralDisplayName: "Oracle Records",
  description: "An oracle registration for validating kernel component behavior via .cljc oracle files using nbb/CLJS/nati runtimes.",
  primaryKeyPropertyApiName: "oracleId",
  titlePropertyApiName: "oracleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    oracleId: str(),
    oracleName: str(),
    runtime: str(),
    isRegistered: bool(),
    registeredAt: ts(),
    coverageRatio: dbl(),
    componentId: str(),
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

export const objDispositionRecord = defineObject({
  apiName: "DispositionRecord",
  displayName: "Disposition Record",
  pluralDisplayName: "Disposition Records",
  description: "A classification record explaining why a kernel component cannot be migrated, per the authoring procedure step 1.",
  primaryKeyPropertyApiName: "dispositionId",
  titlePropertyApiName: "dispositionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dispositionId: str(),
    dispositionType: str(),
    rationale: str(),
    isResolved: bool(),
    resolvedAt: ts(),
    componentId: str(),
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

export const linkTrancheContainsComponent = defineLink({
  apiName: "trancheContainsComponent",
  one: {
    object: objCharterTranche,
    metadata: {
      apiName: "kernelComponents",
      displayName: "kernelComponents",
      pluralDisplayName: "kernelComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKernelComponent,
    metadata: {
      apiName: "containingTranche",
      displayName: "containingTranche",
      pluralDisplayName: "containingTranche",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "trancheId",
});

export const linkTrancheHasVerification = defineLink({
  apiName: "trancheHasVerification",
  one: {
    object: objCharterTranche,
    metadata: {
      apiName: "buildVerifications",
      displayName: "buildVerifications",
      pluralDisplayName: "buildVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildVerification,
    metadata: {
      apiName: "verifyingTranche",
      displayName: "verifyingTranche",
      pluralDisplayName: "verifyingTranche",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "trancheId",
});

export const linkComponentHasDisposition = defineLink({
  apiName: "componentHasDisposition",
  one: {
    object: objKernelComponent,
    metadata: {
      apiName: "dispositionRecords",
      displayName: "dispositionRecords",
      pluralDisplayName: "dispositionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispositionRecord,
    metadata: {
      apiName: "subjectComponent",
      displayName: "subjectComponent",
      pluralDisplayName: "subjectComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "componentId",
});

export const linkComponentCoveredByOracle = defineLink({
  apiName: "componentCoveredByOracle",
  one: {
    object: objKernelComponent,
    metadata: {
      apiName: "oracleRecords",
      displayName: "oracleRecords",
      pluralDisplayName: "oracleRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOracleRecord,
    metadata: {
      apiName: "coveringComponent",
      displayName: "coveringComponent",
      pluralDisplayName: "coveringComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "componentId",
});

export const linkTrancheEnforcesRule = defineLink({
  apiName: "trancheEnforcesRule",
  one: {
    object: objCharterTranche,
    metadata: {
      apiName: "charterRules",
      displayName: "charterRules",
      pluralDisplayName: "charterRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCharterRule,
    metadata: {
      apiName: "enforcingTranche",
      displayName: "enforcingTranche",
      pluralDisplayName: "enforcingTranche",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "trancheId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kernelAuthorCharterToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kernelAuthorCharterGovernedRecords",
      displayName: "kernelAuthorCharterGovernedRecords",
      pluralDisplayName: "kernelAuthorCharterGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCharterTranche,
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
  apiName: "kernelAuthorCharterToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kernelAuthorCharterDomainItems",
      displayName: "kernelAuthorCharterDomainItems",
      pluralDisplayName: "kernelAuthorCharterDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCharterTranche,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionOpenAuthoringTranche = defineCreateObjectAction({
  objectType: objCharterTranche,
  apiName: "open-authoring-tranche",
  displayName: "Open Authoring Tranche",
  description: "Opens a new authoring tranche for a kernel decision-core unit, setting status to open and recording the openedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    trancheId: reqStr(),
    trancheTitle: reqStr(),
    status: reqStr(),
    openedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDisposition = defineCreateObjectAction({
  objectType: objDispositionRecord,
  apiName: "record-disposition",
  displayName: "Record Disposition",
  description: "Records a disposition classification for a kernel component that cannot be migrated, requiring a dispositionType and rationale.",
  status: "active",
  parameterConfiguration: {
    dispositionId: reqStr(),
    dispositionType: reqStr(),
    rationale: reqStr(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOracle = defineCreateObjectAction({
  objectType: objOracleRecord,
  apiName: "register-oracle",
  displayName: "Register Oracle",
  description: "Registers a .cljc oracle file for validating kernel component behavior, specifying the runtime and coverage scope.",
  status: "active",
  parameterConfiguration: {
    oracleId: reqStr(),
    oracleName: reqStr(),
    runtime: reqStr(),
    isRegistered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunBuildVerification = defineCreateObjectAction({
  objectType: objBuildVerification,
  apiName: "run-build-verification",
  displayName: "Run Build Verification",
  description: "Executes a build verification (kotoba check/compile/rad-build or amu --jvm-free) and records the result.",
  status: "active",
  parameterConfiguration: {
    verificationId: reqStr(),
    toolchain: reqStr(),
    isJvmFree: reqBool(),
    isPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcceptTranche = defineCreateObjectAction({
  objectType: objCharterTranche,
  apiName: "accept-tranche",
  displayName: "Accept Tranche",
  description: "Accepts a completed tranche, verifying that all linked build verifications passed and all kernel components are migrated.",
  status: "active",
  parameterConfiguration: {
    trancheId: reqStr(),
    trancheTitle: reqStr(),
    status: reqStr(),
    openedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
