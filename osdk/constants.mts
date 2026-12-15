export const REPO_FULL_NAME = "network-awai/app-kernel-author" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-kernel-author-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.kernelcharterauthoring" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppKernelAuthor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kernel Charter Authoring Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the app-kernel-author charter that governs the boundary between decision logic (Kotoba/CLJK) and decision-free mechanism (C/asm), tracking authoring tranches, dispositions, and build-acce" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kernel-charter-authoring-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CharterTranche": "trancheId",
  "DispositionRecord": "dispositionId",
  "KernelComponent": "componentId",
  "BuildVerification": "verificationId",
  "OracleRecord": "oracleId",
  "CharterRule": "ruleId"
} as const;
export const ACTION_BINDINGS = {
  "open-authoring-tranche": {
    "objectType": "CharterTranche",
    "primaryKey": "trancheId"
  },
  "record-disposition": {
    "objectType": "DispositionRecord",
    "primaryKey": "dispositionId"
  },
  "run-build-verification": {
    "objectType": "BuildVerification",
    "primaryKey": "verificationId"
  },
  "register-oracle": {
    "objectType": "OracleRecord",
    "primaryKey": "oracleId"
  },
  "accept-tranche": {
    "objectType": "CharterTranche",
    "primaryKey": "trancheId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
