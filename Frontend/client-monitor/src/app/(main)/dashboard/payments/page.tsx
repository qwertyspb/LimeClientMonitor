import { Box, Text } from "@chakra-ui/react";
import DoubleSendPayments from "./_components/DoubleSendPayments";
import { PageHeader } from "../_components/page-header";

export default function PaymentsPage() {
  return (
    <Box display="flex" flexDirection="column" gap={3}>
      <PageHeader>Платежи</PageHeader>
      <DoubleSendPayments />
    </Box>
  );
}
