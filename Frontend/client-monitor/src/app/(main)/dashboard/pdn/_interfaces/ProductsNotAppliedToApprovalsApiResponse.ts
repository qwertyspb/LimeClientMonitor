export interface ProductsNotAppliedToApprovalsApiResponse {
  productId: number;
  productCreatedOn: string;
  applicationId: number;
  approvalId: number;
}

export class ProductsNotAppliedToApprovalsConverter {
  productId: number;
  productCreatedOn: string;
  applicationId: number;
  approvalId: number;

  constructor(data: ProductsNotAppliedToApprovalsApiResponse) {
    this.productId = data.productId;
    this.productCreatedOn = data.productCreatedOn;
    this.applicationId = data.applicationId;
    this.approvalId = data.approvalId;
  }

  map(): ProductsNotAppliedToApprovalsDto {
    return {
      productId: this.productId,
      productCreatedOn: new Date(this.productCreatedOn),
      applicationId: this.applicationId,
      approvalId: this.approvalId,
    };
  }
}

export interface ProductsNotAppliedToApprovalsDto {
  productId: number;
  productCreatedOn: Date;
  applicationId: number;
  approvalId: number | null;
}
