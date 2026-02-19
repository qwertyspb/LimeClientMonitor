export interface ProductsAppliedToApprovalsWithoutPdnApiResponse {
  productId: number;
  productCreatedOn: string;
  applicationId: number;
  pdnRequestId: number | null;
}

export class ProductsAppliedToApprovalsWithoutPdnConverter {
  productId: number;
  productCreatedOn: string;
  applicationId: number;
  pdnRequestId: number | null;

  constructor(data: ProductsAppliedToApprovalsWithoutPdnApiResponse) {
    this.productId = data.productId;
    this.productCreatedOn = data.productCreatedOn;
    this.applicationId = data.applicationId;
    this.pdnRequestId = data.pdnRequestId;
  }

  map(): ProductsAppliedToApprovalsWithoutPdnDto {
    return {
      productId: this.productId,
      productCreatedOn: new Date(this.productCreatedOn),
      applicationId: this.applicationId,
      pdnRequestId: this.pdnRequestId,
    };
  }
}

export interface ProductsAppliedToApprovalsWithoutPdnDto {
  productId: number;
  productCreatedOn: Date;
  applicationId: number;
  pdnRequestId: number | null;
}
