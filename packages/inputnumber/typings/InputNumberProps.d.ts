/**
 * This file was generated from InputNumber.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { DynamicValue, EditableValue } from "mendix";
import { Big } from "big.js";

export type LookEnum = "default" | "stepper";

export type SizeEnum = "sm" | "base" | "lg";

export interface InputNumberContainerProps {
    name: string;
    tabIndex?: number;
    id: string;
    value: EditableValue<Big>;
    minimum?: DynamicValue<Big>;
    maximum?: DynamicValue<Big>;
    step?: DynamicValue<Big>;
    decimals: number;
    placeholder?: DynamicValue<string>;
    look: LookEnum;
    size: SizeEnum;
    before?: DynamicValue<string>;
    after?: DynamicValue<string>;
    increaseText?: DynamicValue<string>;
    decreaseText?: DynamicValue<string>;
}

export interface InputNumberPreviewProps {
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    value: string;
    minimum: string;
    maximum: string;
    step: string;
    decimals: number | null;
    placeholder: string;
    look: LookEnum;
    size: SizeEnum;
    before: string;
    after: string;
    increaseText: string;
    decreaseText: string;
    onChange: {} | null;
}
