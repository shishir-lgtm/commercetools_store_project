import type {
  CustomerUpdateAction as CTCustomerUpdateAction,
} from "@commercetools/platform-sdk";
export interface CustomerAddress {
  id?: string;
  key?: string;
  streetName?: string;
  streetNumber?: string;
  building?: string;
  apartment?: string;
  postalCode?: string;
  city?: string;
  region?: string;
  state?: string;
  country: string;
  email?: string;
  phone?: string;
  mobile?: string;
}

export interface CreateCustomerRequest {
  email: string;
  password: string;
  firstName?: string;
  middleName?: string;
  lastName?: string;
  key?: string;
  customerNumber?: string;
  locale?: string;
  dateOfBirth?: string;
  addresses?: CustomerAddress[];
  defaultBillingAddress?: number;
  defaultShippingAddress?: number;
}

export interface CustomerUpdateAction {
  action: string;
  [key: string]: unknown;
}

// export interface UpdateCustomerRequest {
//   version: number;
//   actions: CustomerUpdateAction[];
// }
export interface UpdateCustomerRequest {
  version: number;
  actions: CTCustomerUpdateAction[];
}
export interface DeleteCustomerRequest {
  version: number;
}

export interface CustomerResponse {
  id: string;
  version: number;
  createdAt: string;
  lastModifiedAt: string;
  customerNumber?: string;
  email: string;
  firstName?: string;
  middleName?: string;
  lastName?: string;
  locale?: string;
  dateOfBirth?: string;
  addresses: CustomerAddress[];
  defaultBillingAddressId?: string;
  defaultShippingAddressId?: string;
  shippingAddressIds?: string[];
  billingAddressIds?: string[];
  isEmailVerified: boolean;
  customerGroupAssignments: unknown[];
  key?: string;
  stores?: unknown[];
  authenticationMode?: string;
}
