export interface ProductsNotAppliedToApprovalsApiResponse {
  count: number;
  products: ProductNotAppliedToApprovalApiDto[];
}

export interface ProductNotAppliedToApprovalApiDto {
  productId: number;
  productCreatedOn: string;
  applicationId: number;
  approvalId: number;
}

export class ProductsNotAppliedToApprovalsConverter {
  count: number;
  products: ProductNotAppliedToApprovalApiDto[];

  constructor(data: ProductsNotAppliedToApprovalsApiResponse) {
    this.count = data.count;
    this.products = data.products;
  }

  map(): ProductsNotAppliedToApprovalsDataDto {
    return {
      count: this.count,
      products: this.products.map((dto) => ({
        applicationId: dto.applicationId,
        approvalId: dto.approvalId,
        productCreatedOn: new Date(dto.productCreatedOn),
        productId: dto.productId,
      })),
    };
  }
}

export interface ProductsNotAppliedToApprovalsDataDto {
  count: number;
  products: ProductNotAppliedToApprovalDto[];
}

export interface ProductNotAppliedToApprovalDto {
  productId: number;
  productCreatedOn: Date;
  applicationId: number;
  approvalId: number | null;
}
