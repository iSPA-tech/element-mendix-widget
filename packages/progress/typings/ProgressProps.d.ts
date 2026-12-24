/**
 * This file was generated from Progress.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { Big } from "big.js";
import { DynamicValue } from "mendix";
import { CSSProperties } from "react";

export type ColourChoiceEnum = "auto" | "primary" | "success" | "info" | "warning" | "danger" | "expression";

export type LookEnum = "line" | "circle";

export type SizeEnum = "default" | "small";

export interface ProgressContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    value: DynamicValue<Big>;
    maximum?: DynamicValue<Big>;
    colourChoice: ColourChoiceEnum;
    colour?: DynamicValue<string>;
    look: LookEnum;
    size: SizeEnum;
    showPercentage: boolean;
    label?: DynamicValue<string>;
}

export interface ProgressPreviewProps {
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
    value: string;
    maximum: string;
    colourChoice: ColourChoiceEnum;
    colour: string;
    look: LookEnum;
    size: SizeEnum;
    showPercentage: boolean;
    label: string;
}
