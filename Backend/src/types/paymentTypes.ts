
import type {
  PaymentDraft,
  PaymentUpdateAction,
} from "@commercetools/platform-sdk";

export type CreatePaymentRequest = PaymentDraft;

export interface UpdatePaymentRequest {
  version: number;
  actions: PaymentUpdateAction[];
}
