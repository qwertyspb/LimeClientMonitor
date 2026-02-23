"use client";

import { Box } from "@chakra-ui/react";
import { PageHeader } from "../_components/page-header";

export default function ApplicationsPage() {
  return (
    <Box display="flex" flexDirection="column" gap={3}>
      <PageHeader>Заявки и одобрения</PageHeader>
    </Box>
  );
}
