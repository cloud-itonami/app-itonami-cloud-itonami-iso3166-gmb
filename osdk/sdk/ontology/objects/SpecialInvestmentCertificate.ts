import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BusinessRegistration } from './BusinessRegistration.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SpecialInvestmentCertificate {
  export type PropertyKeys =
    | 'actualInvestment'
    | 'certificateNumber'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'expiryDate'
    | 'governanceStatus'
    | 'issueDate'
    | 'meetsMinimum'
    | 'minimumInvestmentRequired'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly businessRegistration: $SingleLinkAccessor<BusinessRegistration>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActualInvestment'
     */
    readonly actualInvestment: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CertificateNumber'
     */
    readonly certificateNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpiryDate'
     */
    readonly expiryDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssueDate'
     */
    readonly issueDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeetsMinimum'
     */
    readonly meetsMinimum: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MinimumInvestmentRequired'
     */
    readonly minimumInvestmentRequired: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SpecialInvestmentCertificate, SpecialInvestmentCertificate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SpecialInvestmentCertificate.Props = keyof SpecialInvestmentCertificate.Props,
  > = $Osdk.Instance<SpecialInvestmentCertificate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SpecialInvestmentCertificate.Props = keyof SpecialInvestmentCertificate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SpecialInvestmentCertificate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SpecialInvestmentCertificate';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SpecialInvestmentCertificate.ObjectSet;
    props: SpecialInvestmentCertificate.Props;
    linksType: SpecialInvestmentCertificate.Links;
    strictProps: SpecialInvestmentCertificate.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SpecialInvestmentCertificate';
    description: 'A Special Investment Certificate (SIC) issued by GIEPA under the Gambia Investment & Export Promotion Agency Act 2015, gating minimum-investment eligibility.';
    displayName: 'GIEPA Special Investment Certificate';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      businessRegistration: $ObjectMetadata.Link<BusinessRegistration, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActualInvestment'
       */
      actualInvestment: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CertificateNumber'
       */
      certificateNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpiryDate'
       */
      expiryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssueDate'
       */
      issueDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeetsMinimum'
       */
      meetsMinimum: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MinimumInvestmentRequired'
       */
      minimumInvestmentRequired: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SpecialInvestmentCertificate';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SpecialInvestmentCertificate = {
  type: 'object',
  apiName: 'SpecialInvestmentCertificate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SpecialInvestmentCertificate',
  },
} satisfies SpecialInvestmentCertificate & {
  internalDoNotUseMetadata: { rid: string };
} as SpecialInvestmentCertificate;
