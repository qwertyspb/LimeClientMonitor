"use client";

import { Box } from "@chakra-ui/react";
import { PageHeader } from "../_components/page-header";
import PaymentsWoPrimaryReceipts from "./_components/PaymentsWoPrimaryReceipts";
import ProductsWoPrimaryReceipts from "./_components/ProductsWoPrimaryReceipts";

export default function ReceiptsPage() {
  return (
    <Box display="flex" flexDirection="column" gap={3}>
      <PageHeader>Чеки</PageHeader>
      <PaymentsWoPrimaryReceipts />
      <ProductsWoPrimaryReceipts />
    </Box>
  );
}
