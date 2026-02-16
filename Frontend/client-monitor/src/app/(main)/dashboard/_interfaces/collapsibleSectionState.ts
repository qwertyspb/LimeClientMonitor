import { DateRangePickerState } from "./dateRangePickerState";

export interface CollapsibleSectionState {
  isOpen: boolean;
  dateRangePickerState: DateRangePickerState | null;
}
