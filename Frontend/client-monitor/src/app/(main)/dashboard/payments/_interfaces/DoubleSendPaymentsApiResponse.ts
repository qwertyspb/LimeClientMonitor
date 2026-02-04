export interface DoubleSendPaymentsApiResponse {
  contractNumber: string;
  payments: DoubleSendPaymentApiDto[];
}

export interface DoubleSendPaymentApiDto {
  counterpartyType: number;
  paymentWayType: number;
  paymentId: number;
  processedOn: Date | null;
}
