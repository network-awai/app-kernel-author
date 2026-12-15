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
  description: "Common governed interface for network-awai/app-kernel-author under ADR-2608130100 and ADR-0093.",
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

export const objCharterTranche = defineObject({
  apiName: "CharterTranche",
  displayName: "Authoring Tranche",
  pluralDisplayName: "Authoring Tranches",
  description: "A single authoring tranche representing one kernel decision-core unit to be migrated from mechanism to decision layer.",
  primaryKeyPropertyApiName: "trancheId",
  titlePropertyApiName: "trancheId",
  implementsInterfaces: interfaceMapping,
  properties: {
    trancheId: str(),
    kernelUnitName: str(),
    status: str(),
    statusLabel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispositionRecord = defineObject({
  apiName: "DispositionRecord",
  displayName: "Disposition Record",
  pluralDisplayName: "Disposition Records",
  description: "A formal record of why a kernel component cannot yet be migrated to the decision layer, classified per the charter rules.",
  primaryKeyPropertyApiName: "dispositionId",
  titlePropertyApiName: "dispositionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dispositionId: str(),
    category: str(),
    rationale: str(),
    isResolved: bool(),
    componentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKernelComponent = defineObject({
  apiName: "KernelComponent",
  displayName: "Kernel Component",
  pluralDisplayName: "Kernel Components",
  description: "A kernel component that exists in either the decision layer (Kotoba/CLJK) or the mechanism layer (C/asm), tracked for migration status.",
  primaryKeyPropertyApiName: "componentId",
  titlePropertyApiName: "componentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    componentId: str(),
    layer: str(),
    sourceLanguage: str(),
    publicSurfaceCount: int(),
    isMigrated: bool(),
    trancheId: str(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildVerification = defineObject({
  apiName: "BuildVerification",
  displayName: "Build Verification",
  pluralDisplayName: "Build Verifications",
  description: "A record of build and acceptance verification for a tranche, covering kotoba and jvm-free toolchain checks.",
  primaryKeyPropertyApiName: "verificationId",
  titlePropertyApiName: "verificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verificationId: str(),
    kotobaCheckPassed: bool(),
    kotobaCompilePassed: bool(),
    jvmFreePassed: bool(),
    verifiedAt: ts(),
    trancheId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOracleRecord = defineObject({
  apiName: "OracleRecord",
  displayName: "Oracle Record",
  pluralDisplayName: "Oracle Records",
  description: "An oracle used to verify parity between decision-layer and mechanism-layer implementations.",
  primaryKeyPropertyApiName: "oracleId",
  titlePropertyApiName: "oracleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    oracleId: str(),
    oracleType: str(),
    isAcceptance: bool(),
    parityScore: dbl(),
    verificationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterRule = defineObject({
  apiName: "CharterRule",
  displayName: "Charter Rule",
  pluralDisplayName: "Charter Rules",
  description: "A rule defined in the kernel charter governing what may or may not be written in a given layer.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleText: str(),
    appliesToLayer: str(),
    isEnforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
      apiName: "authoringTranche",
      displayName: "authoringTranche",
      pluralDisplayName: "authoringTranche",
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
      apiName: "kernelComponent",
      displayName: "kernelComponent",
      pluralDisplayName: "kernelComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "componentId",
});

export const linkTrancheVerifiedBy = defineLink({
  apiName: "trancheVerifiedBy",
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
      apiName: "authoringTranche",
      displayName: "authoringTranche",
      pluralDisplayName: "authoringTranche",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "trancheId",
});

export const linkVerificationUsesOracle = defineLink({
  apiName: "verificationUsesOracle",
  one: {
    object: objBuildVerification,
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
      apiName: "buildVerification",
      displayName: "buildVerification",
      pluralDisplayName: "buildVerification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "verificationId",
});

export const linkRuleGovernsLayer = defineLink({
  apiName: "ruleGovernsLayer",
  one: {
    object: objCharterRule,
    metadata: {
      apiName: "governedComponents",
      displayName: "governedComponents",
      pluralDisplayName: "governedComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKernelComponent,
    metadata: {
      apiName: "governingRule",
      displayName: "governingRule",
      pluralDisplayName: "governingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const actionOpenAuthoringTranche = defineCreateObjectAction({
  objectType: objCharterTranche,
  apiName: "open-authoring-tranche",
  displayName: "Open Authoring Tranche",
  description: "Create a new authoring tranche for a kernel decision-core unit, setting status to pending.",
  status: "active",
  parameterConfiguration: {
    trancheId: reqStr(),
    kernelUnitName: reqStr(),
    status: reqStr(),
    statusLabel: reqStr(),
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
  description: "Record a formal disposition explaining why a kernel component cannot be migrated to the decision layer.",
  status: "active",
  parameterConfiguration: {
    dispositionId: reqStr(),
    category: reqStr(),
    rationale: reqStr(),
    isResolved: reqBool(),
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
  description: "Execute kotoba check/compile and amu --jvm-free verification for a tranche.",
  status: "active",
  parameterConfiguration: {
    verificationId: reqStr(),
    kotobaCheckPassed: reqBool(),
    kotobaCompilePassed: reqBool(),
    jvmFreePassed: reqBool(),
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
  description: "Register an oracle for parity verification, classifying it as acceptance or diagnostic.",
  status: "active",
  parameterConfiguration: {
    oracleId: reqStr(),
    oracleType: reqStr(),
    isAcceptance: reqBool(),
    parityScore: reqDbl(),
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
  description: "Mark a tranche as accepted after all build verifications and oracle parity checks pass.",
  status: "active",
  parameterConfiguration: {
    trancheId: reqStr(),
    kernelUnitName: reqStr(),
    status: reqStr(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
