export interface ProductsWithoutPdnApiResponse {
  productIds: number[];
  count: number;
}

export class ProductsWithoutPdnConverter {
  productIds: number[];
  count: number;

  constructor(data: ProductsWithoutPdnApiResponse) {
    this.productIds = data.productIds;
    this.count = data.count;
  }

  map(): ProductsWithoutPdnDto {
    return {
      productIds: this.productIds,
      count: this.count,
    };
  }
}

export interface ProductsWithoutPdnDto {
  productIds: number[];
  count: number;
}