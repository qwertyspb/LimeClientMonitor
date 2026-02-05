import { Box, Text } from "@chakra-ui/react";
import { DataGridHeaderProps } from "../_interfaces/dataGridHeaderProps";

export const DataGridHeader = ({
  loneHeaders,
  groupHeaders,
  columnGap,
}: DataGridHeaderProps) => {
  return (
    <Box
      display="grid"
      gridTemplateColumns={`${loneHeaders.map((c) => c.width).join(" ")} 1fr`}
      columnGap={columnGap}
      fontWeight="semibold"
      textAlign="center"
      mb={2}
    >
      {loneHeaders.map((c) => (
        <Text key={c.key}>{c.title}</Text>
      ))}

      <Box
        display="grid"
        gridTemplateColumns={groupHeaders.map((c) => c.width).join(" ")}
        columnGap={columnGap}
      >
        {groupHeaders.map((c) => (
          <Text key={c.key}>{c.title}</Text>
        ))}
      </Box>
    </Box>
  );
};
