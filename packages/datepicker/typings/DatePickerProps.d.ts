/**
 * This file was generated from DatePicker.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { DynamicValue, EditableValue } from "mendix";

export type PickerEnum = "date" | "week" | "month" | "quarter" | "year";

export type FormatChoiceEnum = "ymd" | "dmySlash" | "dmyDash" | "dmyDot" | "mdySlash" | "custom";

export type SizeEnum = "sm" | "base" | "lg";

export interface DatePickerContainerProps {
    name: string;
    tabIndex?: number;
    id: string;
    value: EditableValue<Date>;
    picker: PickerEnum;
    showTime: boolean;
    formatChoice: FormatChoiceEnum;
    format: string;
    placeholder?: DynamicValue<string>;
    minDate?: DynamicValue<Date>;
    maxDate?: DynamicValue<Date>;
    size: SizeEnum;
    clearable: boolean;
    todayText?: DynamicValue<string>;
    nowText?: DynamicValue<string>;
    okText?: DynamicValue<string>;
    clearText?: DynamicValue<string>;
    calendarText?: DynamicValue<string>;
    language?: DynamicValue<string>;
}

export interface DatePickerPreviewProps {
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    value: string;
    picker: PickerEnum;
    showTime: boolean;
    formatChoice: FormatChoiceEnum;
    format: string;
    placeholder: string;
    minDate: string;
    maxDate: string;
    size: SizeEnum;
    clearable: boolean;
    todayText: string;
    nowText: string;
    okText: string;
    clearText: string;
    calendarText: string;
    language: string;
    onChange: {} | null;
}
