export interface ProductsWoPrimaryReceiptsApiResponse {
  id: number;
  reason: string | null;
}

export class ProductsWoPrimaryReceiptsConverter {
  id: number;
  reason: string | null;

  constructor(data: ProductsWoPrimaryReceiptsApiResponse) {
    this.id = data.id;
    this.reason = data.reason;
  }

  map(): ProductsWoPrimaryReceiptsDto {
    return {
      id: this.id,
      reason: this.reason,
    };
  }
}

export interface ProductsWoPrimaryReceiptsDto {
  id: number;
  reason: string | null;
}
