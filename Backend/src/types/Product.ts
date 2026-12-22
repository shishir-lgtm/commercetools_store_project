
export interface CreateProductRequest {
  name: string;
  slug: string;
  key?: string;
  productTypeId: string;
  description?: string;

  sku: string;
  size: string;
  color: string;
  fabric?: string;

  prices: {
    currencyCode: string;
    centAmount: number;
    country?: string;
  }[];
}
