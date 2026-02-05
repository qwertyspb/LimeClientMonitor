import { GroupColumn } from "./groupColumn";

export interface GroupedCellsProps<T> {
  items: T[];
  columns: GroupColumn[];
  rowHeight: number;
  maxVisibleRows: number;
  columnGap: string;
}
