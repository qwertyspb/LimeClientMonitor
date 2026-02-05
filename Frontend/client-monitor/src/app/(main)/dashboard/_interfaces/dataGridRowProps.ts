import { GroupColumn } from "./groupColumn";

export interface DataGridRowProps<TGroup> {
  loneValue: React.ReactNode;
  groupItems: TGroup[];
  groupColumns: GroupColumn[];
  outerGrid: string;
  columnGap: string;
  rowHeight: number;
  visibleRows: number;
}