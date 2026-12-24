/**
 * This file was generated from AttentionStrip.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue } from "mendix";
import { Big } from "big.js";
import { CSSProperties } from "react";

export type ColourChoiceEnum = "warning" | "danger" | "expression";

export interface ItemsType {
    itemLabel?: DynamicValue<string>;
    count: DynamicValue<Big>;
    itemText?: DynamicValue<string>;
    colourChoice: ColourChoiceEnum;
    colour?: DynamicValue<string>;
    buttonText?: DynamicValue<string>;
    primary: boolean;
    onOpen?: ActionValue;
}

export interface ItemsPreviewType {
    itemLabel: string;
    count: string;
    itemText: string;
    colourChoice: ColourChoiceEnum;
    colour: string;
    buttonText: string;
    primary: boolean;
    onOpen: {} | null;
}

export interface AttentionStripContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    items: ItemsType[];
    maximum: number;
    title?: DynamicValue<string>;
    openText?: DynamicValue<string>;
}

export interface AttentionStripPreviewProps {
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
    items: ItemsPreviewType[];
    maximum: number | null;
    title: string;
    openText: string;
}
