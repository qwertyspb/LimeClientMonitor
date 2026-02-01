"use client";

import { Box } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { DoubleSendPaymentsApiResponse } from "./_interfaces/DoubleSendPaymentsApiResponse";
import { httpClient } from "@/httpClients/httpClient";
import {
  ApiPaymentsEndpoint,
  GetDoubleSendPaymentEndpoint,
} from "@/constants/endpoint-constants";

export default function PaymentsPage() {
  const [doubleSendPayments, setDoubleSendPayments] = useState<
    DoubleSendPaymentsApiResponse[]
  >([]);

  const fetchedRef = useRef(false);

  useEffect(() => {
    const fetchDoubleSendPayments = async () => {
      if (fetchedRef.current) return;
      fetchedRef.current = true;

      try {
        const response = await httpClient.get<DoubleSendPaymentsApiResponse[]>(
          ApiPaymentsEndpoint + GetDoubleSendPaymentEndpoint,
          {
            params: {
              AllTimeQuery: true,
            },
          },
        );
        setDoubleSendPayments(response.data);
      } catch (error) {
        console.error("Failed to fetch double send payments:", error);
      }
    };

    fetchDoubleSendPayments();
  }, []);

  return (
    <Box>
      {doubleSendPayments.some((x) => x)
        ? doubleSendPayments.map((x) => <Box>{x.contractNumber}</Box>)
        : "Нет задвоенных платежей выдачи."}
    </Box>
  );
}
