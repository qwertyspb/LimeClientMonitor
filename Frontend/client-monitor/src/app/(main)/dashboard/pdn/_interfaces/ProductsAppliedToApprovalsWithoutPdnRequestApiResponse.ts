export interface ProductsAppliedToApprovalsWithoutPdnRequestApiResponse {
  productId: number;
  productCreatedOn: string;
  applicationId: number;
  pdnRequestId: number | null;
}

export class ProductsAppliedToApprovalsWithoutPdnRequestConverter {
  productId: number;
  productCreatedOn: string;
  applicationId: number;
  pdnRequestId: number | null;

  constructor(data: ProductsAppliedToApprovalsWithoutPdnRequestApiResponse) {
    this.productId = data.productId;
    this.productCreatedOn = data.productCreatedOn;
    this.applicationId = data.applicationId;
    this.pdnRequestId = data.pdnRequestId;
  }

  map(): ProductsAppliedToApprovalsWithoutPdnDataDto {
    return {
      productId: this.productId,
      productCreatedOn: new Date(this.productCreatedOn),
      applicationId: this.applicationId,
      pdnRequestId: this.pdnRequestId,
    };
  }
}

export interface ProductsAppliedToApprovalsWithoutPdnDataDto {
  productId: number;
  productCreatedOn: Date;
  applicationId: number;
  pdnRequestId: number | null;
}
