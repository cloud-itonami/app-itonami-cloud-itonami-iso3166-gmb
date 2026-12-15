export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-gmb" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gmbmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Gmb" as const;
export const ONTOLOGY_DISPLAY_NAME = "Gambia Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for The Gambia's public-sector market-entry compliance actor, covering business registration, tax identification, procurement eligibility, and investment certificate gates under the" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gmb-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BusinessRegistration": "entityId",
  "TaxpayerIdentification": "entityId",
  "ProcurementEligibility": "entityId",
  "SpecialInvestmentCertificate": "entityId",
  "MarketEntryPhase": "entityId",
  "ComplianceGovernorCheck": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-business-entity": {
    "objectType": "BusinessRegistration",
    "primaryKey": "entityId"
  },
  "issue-taxpayer-identification": {
    "objectType": "TaxpayerIdentification",
    "primaryKey": "entityId"
  },
  "assess-procurement-eligibility": {
    "objectType": "ProcurementEligibility",
    "primaryKey": "entityId"
  },
  "grant-special-investment-certificate": {
    "objectType": "SpecialInvestmentCertificate",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "run-compliance-governor-check": {
    "objectType": "ComplianceGovernorCheck",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
