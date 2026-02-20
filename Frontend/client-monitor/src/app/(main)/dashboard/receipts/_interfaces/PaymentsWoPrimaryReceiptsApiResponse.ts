export interface PaymentsWoPrimaryReceiptsApiResponse {
  id: number;
  reason: string | null;
}

export class PaymentsWoPrimaryReceiptsConverter {
  id: number;
  reason: string | null;

  constructor(data: PaymentsWoPrimaryReceiptsApiResponse) {
    this.id = data.id;
    this.reason = data.reason;
  }

  map(): PaymentsWoPrimaryReceiptsDto {
    return {
      id: this.id,
      reason: this.reason,
    };
  }
}

export interface PaymentsWoPrimaryReceiptsDto {
  id: number;
  reason: string | null;
}
