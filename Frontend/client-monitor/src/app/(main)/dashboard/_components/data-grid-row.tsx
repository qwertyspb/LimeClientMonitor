import { Box } from "@chakra-ui/react";
import { GroupedCells } from "./grouped-cells";
import { DataGridRowProps } from "../_interfaces/dataGridRowProps";

export function DataGridRow<TGroup>({
  loneValue,
  groupItems,
  groupColumns,
  outerGrid,
  columnGap,
  rowHeight,
  maxVisibleRows,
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

      {groupItems?.length > 0 && <GroupedCells
        items={groupItems}
        columns={groupColumns}
        rowHeight={rowHeight}
        maxVisibleRows={maxVisibleRows}
        columnGap={columnGap}
      />}
    </Box>
  );
}
