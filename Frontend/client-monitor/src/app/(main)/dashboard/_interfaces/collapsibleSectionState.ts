import { TimeStep } from "@/enums/TimeStep";
import { DateRangePickerState } from "./dateRangePickerState";
import { SectionViewMode } from "@/enums/SectionViewMode";

export interface CollapsibleSectionState {
  isOpen: boolean;
  dateRangePickerState: DateRangePickerState | null;
  viewMode?: SectionViewMode;
  timeStep?: TimeStep;
}
