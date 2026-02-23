export interface ProductsAppliedToApprovalsWithoutPdnApiResponse {
  count: number;
  products: ProductAppliedToApprovalWithoutPdnApiDto[];
}

export interface ProductAppliedToApprovalWithoutPdnApiDto {
  productId: number;
  productCreatedOn: string;
  applicationId: number;
  pdnRequestId: number | null;
}

export class ProductsAppliedToApprovalsWithoutPdnConverter {
  count: number;
  products: ProductAppliedToApprovalWithoutPdnApiDto[];

  constructor(data: ProductsAppliedToApprovalsWithoutPdnApiResponse) {
    this.count = data.count;
    this.products = data.products;
  }

  map(): ProductsAppliedToApprovalsWithoutPdnDataDto {
    return {
      count: this.count,
      products: this.products.map((product) => ({
        productId: product.productId,
        productCreatedOn: new Date(product.productCreatedOn),
        applicationId: product.applicationId,
        pdnRequestId: product.pdnRequestId,
      })),
    };
  }
}

export interface ProductsAppliedToApprovalsWithoutPdnDataDto {
  count: number;
  products: ProductAppliedToApprovalWithoutPdnDto[];
}

export interface ProductAppliedToApprovalWithoutPdnDto {
  productId: number;
  productCreatedOn: Date;
  applicationId: number;
  pdnRequestId: number | null;
}
