
export interface LocalizedString {
  [locale: string]: string;
}

export interface ProductPrice {
  id: string;
  value: {
    currencyCode: string;
    centAmount: number;
  };
  country?: string;
  discounted?: {
    value: {
      currencyCode: string;
      centAmount: number;
    };
  };
}

export interface ProductImage {
  url: string;
  dimensions?: {
    w: number;
    h: number;
  };
}

export interface ProductVariant {
  id: number;
  sku?: string;
  prices?: ProductPrice[];
  images?: ProductImage[];
}

export interface StoreProduct {
  id: string;
  key?: string;
  masterData?: {
    current?: {
      name: LocalizedString;
      description?: LocalizedString;
      masterVariant?: ProductVariant;
    };
  };
}

export interface StoreProductsResponse {
  success: boolean;
  total: number;
  count: number;
  products: StoreProduct[];
}
