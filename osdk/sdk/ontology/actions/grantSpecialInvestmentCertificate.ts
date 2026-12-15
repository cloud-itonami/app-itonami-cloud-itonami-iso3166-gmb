import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantSpecialInvestmentCertificate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualInvestment: {
      displayName: 'ActualInvestment';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    certificateNumber: {
      displayName: 'CertificateNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issueDate: {
      displayName: 'IssueDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    meetsMinimum: {
      displayName: 'MeetsMinimum';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    minimumInvestmentRequired: {
      displayName: 'MinimumInvestmentRequired';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Issues a GIEPA Special Investment Certificate under the Act 2015, validating that actual investment meets the minimum-investment eligibility gate.
   */
  export interface Params {
    readonly actualInvestment: ActionParam.PrimitiveType<'double'>;

    readonly certificateNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issueDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly meetsMinimum?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly minimumInvestmentRequired: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a GIEPA Special Investment Certificate under the Act 2015, validating that actual investment meets the minimum-investment eligibility gate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantSpecialInvestmentCertificate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantSpecialInvestmentCertificate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a GIEPA Special Investment Certificate under the Act 2015, validating that actual investment meets the minimum-investment eligibility gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} actualInvestment
 * @param {ActionParam.PrimitiveType<"string">} certificateNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issueDate]
 * @param {ActionParam.PrimitiveType<"boolean">} [meetsMinimum]
 * @param {ActionParam.PrimitiveType<"double">} minimumInvestmentRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface grantSpecialInvestmentCertificate extends ActionDefinition<grantSpecialInvestmentCertificate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantSpecialInvestmentCertificate';
    description: 'Issues a GIEPA Special Investment Certificate under the Act 2015, validating that actual investment meets the minimum-investment eligibility gate.';
    displayName: 'Grant Special Investment Certificate';
    modifiedEntities: {
      SpecialInvestmentCertificate: {
        created: true;
        modified: false;
      };
    };
    parameters: grantSpecialInvestmentCertificate.ParamsDefinition;
    rid: 'ri.action.grant-special-investment-certificate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-special-investment-certificate';

    signatures: grantSpecialInvestmentCertificate.Signatures;
  };
  apiName: 'grantSpecialInvestmentCertificate';
  type: 'action';
  unsanitizedApiName: 'grant-special-investment-certificate';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantSpecialInvestmentCertificate: grantSpecialInvestmentCertificate = {
  apiName: 'grantSpecialInvestmentCertificate',
  type: 'action',
  unsanitizedApiName: 'grant-special-investment-certificate',
  osdkMetadata: $osdkMetadata,
};
