import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessProcurementEligibility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    eligibilityStatus: {
      displayName: 'EligibilityStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    gppaReference: {
      displayName: 'GppaReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    procurementCategory: {
      displayName: 'ProcurementCategory';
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
   * Evaluates a bidder or supplier against GPPA Procurement Act 2022 requirements and records the eligibility determination.
   */
  export interface Params {
    readonly assessmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eligibilityStatus: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gppaReference: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly procurementCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates a bidder or supplier against GPPA Procurement Act 2022 requirements and records the eligibility determination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessProcurementEligibility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessProcurementEligibility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates a bidder or supplier against GPPA Procurement Act 2022 requirements and records the eligibility determination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eligibilityStatus
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} gppaReference
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"string">} procurementCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessProcurementEligibility extends ActionDefinition<assessProcurementEligibility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessProcurementEligibility';
    description: 'Evaluates a bidder or supplier against GPPA Procurement Act 2022 requirements and records the eligibility determination.';
    displayName: 'Assess Procurement Eligibility';
    modifiedEntities: {
      ProcurementEligibility: {
        created: true;
        modified: false;
      };
    };
    parameters: assessProcurementEligibility.ParamsDefinition;
    rid: 'ri.action.assess-procurement-eligibility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-procurement-eligibility';

    signatures: assessProcurementEligibility.Signatures;
  };
  apiName: 'assessProcurementEligibility';
  type: 'action';
  unsanitizedApiName: 'assess-procurement-eligibility';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessProcurementEligibility: assessProcurementEligibility = {
  apiName: 'assessProcurementEligibility',
  type: 'action',
  unsanitizedApiName: 'assess-procurement-eligibility',
  osdkMetadata: $osdkMetadata,
};
