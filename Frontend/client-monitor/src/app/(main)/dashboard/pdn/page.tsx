"use client";

import { Box } from "@chakra-ui/react";
import ProductsAppliedToApprovalsNoPdn from "./_components/ProductsAppliedToApprovalsNoPdn";
import ProductsNotAppliedToApprovals from "./_components/ProductsNotAppliedToApprovals";
import ProductsWithoutPdn from "./_components/ProductsWithoutPdn";

export default function PdnPage() {
  return (
    <Box display="flex" flexDirection="column" gap={3}>
      <ProductsWithoutPdn />
      <ProductsAppliedToApprovalsNoPdn />
      <ProductsNotAppliedToApprovals />
    </Box>
  );
}
