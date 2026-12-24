
export interface CreateProductRequest {
  name: string;
  slug: string;
  key?: string;
  productTypeId: string;
  description?: string;

  // Product-level attributes
  brand: string;

  // Variant-level attributes
  sku: string;
  size: string;
  color: string;
  fabric?: string;
  clothing_fit: "regular" | "slim" | "oversized";

  prices: {
    currencyCode: string;
    centAmount: number;
    country?: string;
  }[];
}