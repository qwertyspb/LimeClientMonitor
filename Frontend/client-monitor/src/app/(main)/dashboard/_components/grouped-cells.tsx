  import { Box } from "@chakra-ui/react";
  import { GroupedCellsProps } from "../_interfaces/groupedCellsProps";

  export function GroupedCells<T>({
    items,
    columns,
    rowHeight,
    maxVisibleRows,
    columnGap,
  }: GroupedCellsProps<T>) {
    const maxHeight = rowHeight * maxVisibleRows + 25;

    return (
      <Box
        border="1px solid"
        borderColor="gray.500"
        borderRadius="md"
        maxH={`${maxHeight}px`}
        overflowY={items.length > maxVisibleRows ? "auto" : "hidden"}
        p={2}
      >
        {items.map((item, index) => (
          <Box
            key={index}
            display="grid"
            gridTemplateColumns={columns.map((c) => c.width).join(" ")}
            columnGap={columnGap}
            alignItems="center"
            textAlign="center"
            height={`${rowHeight}px`}
            borderBottom="1px solid"
            borderColor="gray.600"
            _last={{ borderBottom: "none" }}
          >
            {columns.map((c) => (
              <Box key={c.key}>{c.render(item)}</Box>
            ))}
          </Box>
        ))}
      </Box>
    );
  }
