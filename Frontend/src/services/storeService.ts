
import type { StoreProductsResponse } from "../types/storeTypes";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const getStoreProducts = async (
  storeKey: string = "india-store"
): Promise<StoreProductsResponse["products"]> => {
  const response = await fetch(
    `${API_BASE_URL}/stores/${storeKey}/products`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  const data: StoreProductsResponse = await response.json();

  if (!data.success) {
    throw new Error("Unable to fetch Store products");
  }

  return data.products;
};
