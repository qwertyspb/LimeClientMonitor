"use client";

import { Box, Text } from "@chakra-ui/react";
import ProductsAppliedToApprovalsNoPdn from "./_components/ProductsAppliedToApprovalsNoPdn";
import ProductsNotAppliedToApprovals from "./_components/ProductsNotAppliedToApprovals";
import ProductsWithoutPdn from "./_components/ProductsWithoutPdn";
import { PageHeader } from "../_components/page-header";

export default function PdnPage() {
  return (
    <Box display="flex" flexDirection="column" gap={3}>
      <PageHeader>Расчет ПДН</PageHeader>
      <ProductsWithoutPdn />
      <ProductsAppliedToApprovalsNoPdn />
      <ProductsNotAppliedToApprovals />
    </Box>
  );
}
