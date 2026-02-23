import { ReactNode } from "react";
import { GroupColumn } from "./groupColumn";

export interface DataGridRowProps<TGroup> {
  loneValue: ReactNode;
  groupItems: TGroup[];
  groupColumns: GroupColumn[];
  outerGrid: string;
  columnGap: string;
  rowHeight: number;
  maxVisibleRows: number;
}