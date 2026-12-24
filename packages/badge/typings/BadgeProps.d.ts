/**
 * This file was generated from Badge.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue } from "mendix";
import { CSSProperties } from "react";

export type ColourChoiceEnum =
    | "default"
    | "secondary"
    | "primary"
    | "success"
    | "info"
    | "warning"
    | "danger"
    | "none"
    | "expression";

export type SizeEnum = "sm" | "md" | "lg";

export interface BadgeContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    text: DynamicValue<string>;
    colourChoice: ColourChoiceEnum;
    variant?: DynamicValue<string>;
    colourClass: string;
    size: SizeEnum;
    dot: boolean;
    onRemove?: ActionValue;
    removeLabel?: DynamicValue<string>;
}

export interface BadgePreviewProps {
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
    text: string;
    colourChoice: ColourChoiceEnum;
    variant: string;
    colourClass: string;
    size: SizeEnum;
    dot: boolean;
    onRemove: {} | null;
    removeLabel: string;
}
