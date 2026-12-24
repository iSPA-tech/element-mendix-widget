/**
 * This file was generated from Tag.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue } from "mendix";
import { CSSProperties } from "react";

export type ColourChoiceEnum =
    | "default"
    | "success"
    | "processing"
    | "warning"
    | "error"
    | "red"
    | "volcano"
    | "orange"
    | "yellow"
    | "lime"
    | "green"
    | "cyan"
    | "blue"
    | "geekblue"
    | "purple"
    | "magenta"
    | "pink"
    | "value"
    | "none"
    | "expression";

export interface TagContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    text?: DynamicValue<string>;
    colourChoice: ColourChoiceEnum;
    colour?: DynamicValue<string>;
    colourValue: string;
    colourClass: string;
    bordered: boolean;
    removeText?: DynamicValue<string>;
    onRemove?: ActionValue;
}

export interface TagPreviewProps {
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
    colour: string;
    colourValue: string;
    colourClass: string;
    bordered: boolean;
    removeText: string;
    onRemove: {} | null;
}
