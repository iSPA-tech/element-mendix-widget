/**
 * This file was generated from RangePicker.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue, EditableValue } from "mendix";

export type PickerEnum = "date" | "week" | "month" | "quarter" | "year";

export type FormatChoiceEnum = "ymd" | "dmySlash" | "dmyDash" | "dmyDot" | "mdySlash" | "custom";

export type SizeEnum = "sm" | "base" | "lg";

export interface RangePickerContainerProps {
    name: string;
    tabIndex?: number;
    id: string;
    start: EditableValue<Date>;
    end: EditableValue<Date>;
    picker: PickerEnum;
    showTime: boolean;
    formatChoice: FormatChoiceEnum;
    format: string;
    minDate?: DynamicValue<Date>;
    maxDate?: DynamicValue<Date>;
    size: SizeEnum;
    clearable: boolean;
    startText?: DynamicValue<string>;
    endText?: DynamicValue<string>;
    okText?: DynamicValue<string>;
    clearText?: DynamicValue<string>;
    calendarText?: DynamicValue<string>;
    language?: DynamicValue<string>;
    onChange?: ActionValue;
}

export interface RangePickerPreviewProps {
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    start: string;
    end: string;
    picker: PickerEnum;
    showTime: boolean;
    formatChoice: FormatChoiceEnum;
    format: string;
    minDate: string;
    maxDate: string;
    size: SizeEnum;
    clearable: boolean;
    startText: string;
    endText: string;
    okText: string;
    clearText: string;
    calendarText: string;
    language: string;
    onChange: {} | null;
}
