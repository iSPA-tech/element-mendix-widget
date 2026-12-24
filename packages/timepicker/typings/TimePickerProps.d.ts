/**
 * This file was generated from TimePicker.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { DynamicValue, EditableValue } from "mendix";

export type FormatChoiceEnum = "hm" | "hms" | "hma" | "custom";

export type SizeEnum = "sm" | "base" | "lg";

export interface TimePickerContainerProps {
    name: string;
    tabIndex?: number;
    id: string;
    value: EditableValue<Date>;
    formatChoice: FormatChoiceEnum;
    format: string;
    placeholder?: DynamicValue<string>;
    hourStep: number;
    minuteStep: number;
    secondStep: number;
    size: SizeEnum;
    clearable: boolean;
    nowText?: DynamicValue<string>;
    okText?: DynamicValue<string>;
    clearText?: DynamicValue<string>;
}

export interface TimePickerPreviewProps {
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    value: string;
    formatChoice: FormatChoiceEnum;
    format: string;
    placeholder: string;
    hourStep: number | null;
    minuteStep: number | null;
    secondStep: number | null;
    size: SizeEnum;
    clearable: boolean;
    nowText: string;
    okText: string;
    clearText: string;
    onChange: {} | null;
}
