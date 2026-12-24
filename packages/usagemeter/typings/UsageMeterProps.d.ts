/**
 * This file was generated from UsageMeter.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { Big } from "big.js";
import { DynamicValue } from "mendix";
import { CSSProperties } from "react";

export type ColourChoiceEnum =
    | "auto"
    | "neutral"
    | "primary"
    | "success"
    | "info"
    | "warning"
    | "danger"
    | "expression";

export interface PartsType {
    partLabel?: DynamicValue<string>;
    partValue: DynamicValue<Big>;
    colourChoice: ColourChoiceEnum;
    partColour?: DynamicValue<string>;
}

export interface PartsPreviewType {
    partLabel: string;
    partValue: string;
    colourChoice: ColourChoiceEnum;
    partColour: string;
}

export interface UsageMeterContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    parts: PartsType[];
    label?: DynamicValue<string>;
    maximum?: DynamicValue<Big>;
    unit?: DynamicValue<string>;
    warnAt: number;
    usedText?: DynamicValue<string>;
    warningText?: DynamicValue<string>;
    fullText?: DynamicValue<string>;
    language?: DynamicValue<string>;
}

export interface UsageMeterPreviewProps {
    /**
     * @deprecated Deprecated since version 9.18.0. Please use class property instead.
     */
    className: string;
    class: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    parts: PartsPreviewType[];
    label: string;
    maximum: string;
    unit: string;
    warnAt: number | null;
    usedText: string;
    warningText: string;
    fullText: string;
    language: string;
}
