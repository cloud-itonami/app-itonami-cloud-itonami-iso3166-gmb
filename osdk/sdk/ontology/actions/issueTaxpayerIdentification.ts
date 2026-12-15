import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueTaxpayerIdentification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    taxCategory: {
      displayName: 'TaxCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tinNumber: {
      displayName: 'TinNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Registers a new TIN with the Gambia Revenue Authority under Act No. 13 of 2004 as amended by Act No. 10 of 2010.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly taxCategory: ActionParam.PrimitiveType<'string'>;

    readonly tinNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new TIN with the Gambia Revenue Authority under Act No. 13 of 2004 as amended by Act No. 10 of 2010.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueTaxpayerIdentification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueTaxpayerIdentification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new TIN with the Gambia Revenue Authority under Act No. 13 of 2004 as amended by Act No. 10 of 2010.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isValid]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} taxCategory
 * @param {ActionParam.PrimitiveType<"string">} tinNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueTaxpayerIdentification extends ActionDefinition<issueTaxpayerIdentification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueTaxpayerIdentification';
    description: 'Registers a new TIN with the Gambia Revenue Authority under Act No. 13 of 2004 as amended by Act No. 10 of 2010.';
    displayName: 'Issue GRA Taxpayer Identification';
    modifiedEntities: {
      TaxpayerIdentification: {
        created: true;
        modified: false;
      };
    };
    parameters: issueTaxpayerIdentification.ParamsDefinition;
    rid: 'ri.action.issue-taxpayer-identification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-taxpayer-identification';

    signatures: issueTaxpayerIdentification.Signatures;
  };
  apiName: 'issueTaxpayerIdentification';
  type: 'action';
  unsanitizedApiName: 'issue-taxpayer-identification';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueTaxpayerIdentification: issueTaxpayerIdentification = {
  apiName: 'issueTaxpayerIdentification',
  type: 'action',
  unsanitizedApiName: 'issue-taxpayer-identification',
  osdkMetadata: $osdkMetadata,
};
