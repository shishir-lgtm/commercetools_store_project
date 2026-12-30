import type {
  ShoppingListDraft,
  ShoppingListUpdateAction,
} from "@commercetools/platform-sdk";

export type CreateShoppingListRequest = ShoppingListDraft;

export interface UpdateShoppingListRequest {
  version: number;
  actions: ShoppingListUpdateAction[];
}

export interface DeleteShoppingListRequest {
  version: number;
}