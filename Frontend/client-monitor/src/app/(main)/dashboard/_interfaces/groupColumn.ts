import { ReactNode } from "react";

export interface GroupColumn {
  key: string;
  title: string;
  width: string;
  render: (item: any) => ReactNode;
}