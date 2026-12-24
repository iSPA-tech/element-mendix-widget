/**
 * This file was generated from Tag.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue } from "mendix";
import { CSSProperties } from "react";

export interface TagContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    text?: DynamicValue<string>;
    colour?: DynamicValue<string>;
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
    colour: string;
    bordered: boolean;
    removeText: string;
    onRemove: {} | null;
}
