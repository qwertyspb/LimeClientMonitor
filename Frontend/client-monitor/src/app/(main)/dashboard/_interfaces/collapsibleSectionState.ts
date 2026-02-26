import { TimeStep } from "@/helpers/timeSeriesAggregator";
import { DateRangePickerState } from "./dateRangePickerState";

export type SectionViewMode = "table" | "chart";

export interface CollapsibleSectionState {
  isOpen: boolean;
  dateRangePickerState: DateRangePickerState | null;
  viewMode?: SectionViewMode;
  timeStep?: TimeStep;
}
