/**
 * This file was generated from StatStrip.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue } from "mendix";
import { Big } from "big.js";
import { CSSProperties } from "react";

export type FormatEnum = "number" | "currency" | "percent";

export type ColourChoiceEnum = "auto" | "success" | "info" | "warning" | "danger" | "expression";

export interface TilesType {
    label?: DynamicValue<string>;
    value: DynamicValue<Big>;
    format: FormatEnum;
    decimals: number;
    unit?: DynamicValue<string>;
    change?: DynamicValue<Big>;
    previous?: DynamicValue<Big>;
    lowerIsBetter: boolean;
    colourChoice: ColourChoiceEnum;
    colour?: DynamicValue<string>;
    status?: DynamicValue<string>;
    description?: DynamicValue<string>;
    visible?: DynamicValue<boolean>;
    onClick?: ActionValue;
}

export type CurrencyChoiceEnum =
    | "VND"
    | "USD"
    | "EUR"
    | "GBP"
    | "JPY"
    | "CNY"
    | "KRW"
    | "THB"
    | "SGD"
    | "AUD"
    | "custom";

export interface TilesPreviewType {
    label: string;
    value: string;
    format: FormatEnum;
    decimals: number | null;
    unit: string;
    change: string;
    previous: string;
    lowerIsBetter: boolean;
    colourChoice: ColourChoiceEnum;
    colour: string;
    status: string;
    description: string;
    visible: string;
    onClick: {} | null;
}

export interface StatStripContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    tiles: TilesType[];
    columns: number;
    currencyChoice: CurrencyChoiceEnum;
    currency: string;
    compact: boolean;
    language?: DynamicValue<string>;
}

export interface StatStripPreviewProps {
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
    tiles: TilesPreviewType[];
    columns: number | null;
    currencyChoice: CurrencyChoiceEnum;
    currency: string;
    compact: boolean;
    language: string;
}
