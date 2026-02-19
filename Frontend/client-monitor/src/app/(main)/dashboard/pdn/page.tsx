"use client";

import { Box } from "@chakra-ui/react";
import ProductsAppliedToApprovalsNoPdnRequests from "./_components/ProductsAppliedToApprovalsNoPdnRequests";
import ProductsNotAppliedToApprovals from "./_components/ProductsNotAppliedToApprovals";

export default function PdnPage() {
  return (
    <Box display="flex" flexDirection="column" gap={3}>
      <ProductsAppliedToApprovalsNoPdnRequests />
      <ProductsNotAppliedToApprovals />
    </Box>
  );
}
