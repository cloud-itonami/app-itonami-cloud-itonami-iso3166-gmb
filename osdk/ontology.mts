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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-gmb under ADR-2608130100 and ADR-0093.",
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

export const objBusinessRegistration = defineObject({
  apiName: "BusinessRegistration",
  displayName: "Business / Company Registration",
  pluralDisplayName: "Business / Company Registrations",
  description: "A company or business entity registered with the Gambia Companies Department (Ministry of Justice), carrying a fee-schedule tier derived from declared share capital.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    registrationNumber: str(),
    declaredShareCapital: dbl(),
    feeTier: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxpayerIdentification = defineObject({
  apiName: "TaxpayerIdentification",
  displayName: "GRA Taxpayer Identification",
  pluralDisplayName: "GRA Taxpayer Identifications",
  description: "A Taxpayer Identification Number (TIN) registration record issued by the Gambia Revenue Authority under Act No. 13 of 2004 as amended by Act No. 10 of 2010.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tinNumber: str(),
    registrationDate: ts(),
    taxCategory: str(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementEligibility = defineObject({
  apiName: "ProcurementEligibility",
  displayName: "Procurement Eligibility Record",
  pluralDisplayName: "Procurement Eligibility Records",
  description: "An eligibility assessment for a bidder or supplier under the GPPA Procurement Act 2022, tracking whether the entity meets public-procurement compliance requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procurementCategory: str(),
    eligibilityStatus: str(),
    gppaReference: str(),
    assessmentDate: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSpecialInvestmentCertificate = defineObject({
  apiName: "SpecialInvestmentCertificate",
  displayName: "GIEPA Special Investment Certificate",
  pluralDisplayName: "GIEPA Special Investment Certificates",
  description: "A Special Investment Certificate (SIC) issued by GIEPA under the Gambia Investment & Export Promotion Agency Act 2015, gating minimum-investment eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    minimumInvestmentRequired: dbl(),
    actualInvestment: dbl(),
    issueDate: ts(),
    expiryDate: ts(),
    meetsMinimum: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A phase in the market-entry compliance workflow, tracking progression through registration, tax identification, procurement eligibility, and investment certificate gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    startedAt: ts(),
    completedAt: ts(),
    isBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernorCheck = defineObject({
  apiName: "ComplianceGovernorCheck",
  displayName: "Governor Compliance Check",
  pluralDisplayName: "Governor Compliance Checks",
  description: "An independent recomputation by the market-entry compliance governor verifying whether an engagement satisfies all statutory prerequisites for market entry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engagementId: str(),
    checkResult: str(),
    failedGates: str(),
    checkedAt: ts(),
    isFinal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasTaxpayerIdentification = defineLink({
  apiName: "hasTaxpayerIdentification",
  one: {
    object: objBusinessRegistration,
    metadata: {
      apiName: "taxpayerIdentifications",
      displayName: "taxpayerIdentifications",
      pluralDisplayName: "taxpayerIdentifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxpayerIdentification,
    metadata: {
      apiName: "businessRegistration",
      displayName: "businessRegistration",
      pluralDisplayName: "businessRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasProcurementEligibility = defineLink({
  apiName: "hasProcurementEligibility",
  one: {
    object: objBusinessRegistration,
    metadata: {
      apiName: "procurementEligibilities",
      displayName: "procurementEligibilities",
      pluralDisplayName: "procurementEligibilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementEligibility,
    metadata: {
      apiName: "businessRegistration",
      displayName: "businessRegistration",
      pluralDisplayName: "businessRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasSpecialInvestmentCertificate = defineLink({
  apiName: "hasSpecialInvestmentCertificate",
  one: {
    object: objBusinessRegistration,
    metadata: {
      apiName: "specialInvestmentCertificates",
      displayName: "specialInvestmentCertificates",
      pluralDisplayName: "specialInvestmentCertificates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpecialInvestmentCertificate,
    metadata: {
      apiName: "businessRegistration",
      displayName: "businessRegistration",
      pluralDisplayName: "businessRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasMarketEntryPhase = defineLink({
  apiName: "hasMarketEntryPhase",
  one: {
    object: objBusinessRegistration,
    metadata: {
      apiName: "marketEntryPhases",
      displayName: "marketEntryPhases",
      pluralDisplayName: "marketEntryPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "businessRegistration",
      displayName: "businessRegistration",
      pluralDisplayName: "businessRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasGovernorCheck = defineLink({
  apiName: "hasGovernorCheck",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernorCheck,
    metadata: {
      apiName: "marketEntryPhase",
      displayName: "marketEntryPhase",
      pluralDisplayName: "marketEntryPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterBusinessEntity = defineCreateObjectAction({
  objectType: objBusinessRegistration,
  apiName: "register-business-entity",
  displayName: "Register Business Entity",
  description: "Creates a new business or company registration record with the Companies Department, computing the fee-schedule tier from declared share capital.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    registrationNumber: reqStr(),
    declaredShareCapital: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueTaxpayerIdentification = defineCreateObjectAction({
  objectType: objTaxpayerIdentification,
  apiName: "issue-taxpayer-identification",
  displayName: "Issue GRA Taxpayer Identification",
  description: "Registers a new TIN with the Gambia Revenue Authority under Act No. 13 of 2004 as amended by Act No. 10 of 2010.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tinNumber: reqStr(),
    registrationDate: reqTs(),
    taxCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessProcurementEligibility = defineCreateObjectAction({
  objectType: objProcurementEligibility,
  apiName: "assess-procurement-eligibility",
  displayName: "Assess Procurement Eligibility",
  description: "Evaluates a bidder or supplier against GPPA Procurement Act 2022 requirements and records the eligibility determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    procurementCategory: reqStr(),
    eligibilityStatus: reqStr(),
    gppaReference: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantSpecialInvestmentCertificate = defineCreateObjectAction({
  objectType: objSpecialInvestmentCertificate,
  apiName: "grant-special-investment-certificate",
  displayName: "Grant Special Investment Certificate",
  description: "Issues a GIEPA Special Investment Certificate under the Act 2015, validating that actual investment meets the minimum-investment eligibility gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    minimumInvestmentRequired: reqDbl(),
    actualInvestment: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transitions the market-entry workflow to the next phase, verifying that all blocking prerequisites for the current phase are satisfied.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunComplianceGovernorCheck = defineCreateObjectAction({
  objectType: objComplianceGovernorCheck,
  apiName: "run-compliance-governor-check",
  displayName: "Run Compliance Governor Check",
  description: "Independently recomputes whether an engagement satisfies all statutory prerequisites for market entry, producing a pass/fail/conditional result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    engagementId: reqStr(),
    checkResult: reqStr(),
    failedGates: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
