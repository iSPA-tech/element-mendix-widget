/**
 * This file was generated from TimeRangePicker.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue, EditableValue } from "mendix";

export type FormatChoiceEnum = "hm" | "hms" | "hma" | "custom";

export type SizeEnum = "sm" | "base" | "lg";

export interface TimeRangePickerContainerProps {
    name: string;
    tabIndex?: number;
    id: string;
    start: EditableValue<Date>;
    end: EditableValue<Date>;
    formatChoice: FormatChoiceEnum;
    format: string;
    hourStep: number;
    minuteStep: number;
    secondStep: number;
    size: SizeEnum;
    clearable: boolean;
    startText?: DynamicValue<string>;
    endText?: DynamicValue<string>;
    okText?: DynamicValue<string>;
    clearText?: DynamicValue<string>;
    onChange?: ActionValue;
}

export interface TimeRangePickerPreviewProps {
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    start: string;
    end: string;
    formatChoice: FormatChoiceEnum;
    format: string;
    hourStep: number | null;
    minuteStep: number | null;
    secondStep: number | null;
    size: SizeEnum;
    clearable: boolean;
    startText: string;
    endText: string;
    okText: string;
    clearText: string;
    onChange: {} | null;
}
