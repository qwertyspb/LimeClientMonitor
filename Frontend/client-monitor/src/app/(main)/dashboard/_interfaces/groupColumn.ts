import { ReactNode } from "react";
import { GridColumn } from "./gridColumn";

export interface GroupColumn extends GridColumn {
  render: (item: any) => ReactNode;
}
