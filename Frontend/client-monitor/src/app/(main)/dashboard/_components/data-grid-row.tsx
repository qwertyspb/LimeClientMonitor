import { Box } from "@chakra-ui/react";
import { DataGridRowProps } from "../_interfaces/dataGridRowProps";
import { GroupedCells } from "./grouped-cells";

export function DataGridRow<TGroup>({
  loneValue,
  groupItems,
  groupColumns,
  outerGrid,
  columnGap,
  rowHeight,
  visibleRows,
}: DataGridRowProps<TGroup>) {
  return (
    <Box
      display="grid"
      gridTemplateColumns={outerGrid}
      columnGap={columnGap}
      alignItems="stretch"
      mb={3}
    >
      <Box display="flex" alignItems="center" justifyContent="center">
        {loneValue}
      </Box>

      <GroupedCells
        items={groupItems}
        columns={groupColumns}
        rowHeight={rowHeight}
        maxVisibleRows={visibleRows}
        columnGap={columnGap}
      />
    </Box>
  );
}
