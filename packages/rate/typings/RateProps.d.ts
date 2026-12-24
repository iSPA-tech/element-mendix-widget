/**
 * This file was generated from Rate.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { DynamicValue, EditableValue } from "mendix";
import { Big } from "big.js";

export interface RateContainerProps {
    name: string;
    tabIndex?: number;
    id: string;
    value: EditableValue<Big>;
    count: number;
    allowHalf: boolean;
    allowClear: boolean;
    valueText?: DynamicValue<string>;
}

export interface RatePreviewProps {
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    value: string;
    count: number | null;
    allowHalf: boolean;
    allowClear: boolean;
    valueText: string;
    onChange: {} | null;
}
