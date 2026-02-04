import { CounterpartyType } from "@/enums/CounterpartyType";
import { PaymentWayType } from "@/enums/PaymentWayType";

export interface DoubleSendPaymentsApiResponse {
  contractNumber: string;
  payments: DoubleSendPaymentApiDto[];
}

export interface DoubleSendPaymentApiDto {
  counterpartyType: number;
  paymentWayType: number;
  paymentId: number;
  processedOn: string | null;
}

export class DoubleSendPaymentsConverter {
  contractNumber: string;
  payments: DoubleSendPaymentApiDto[];

  constructor(data: DoubleSendPaymentsApiResponse) {
    this.contractNumber = data.contractNumber;
    this.payments = data.payments;
  }

  map(): DoubleSendPaymentsDataDto {
    return {
      contractNumber: this.contractNumber,
      payments: this.payments.map((dto) => ({
        counterpartyType: dto.counterpartyType as CounterpartyType,
        paymentWayType: dto.paymentWayType as PaymentWayType,
        paymentId: dto.paymentId,
        processedOn: dto.processedOn ? new Date(dto.processedOn) : null,
      })),
    };
  }
}

export interface DoubleSendPaymentsDataDto {
  contractNumber: string;
  payments: DoubleSendPaymentDto[];
}

export interface DoubleSendPaymentDto {
  counterpartyType: CounterpartyType;
  paymentWayType: PaymentWayType;
  paymentId: number;
  processedOn: Date | null;
}
