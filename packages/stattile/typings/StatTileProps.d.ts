/**
 * This file was generated from StatTile.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue } from "mendix";
import { ComponentType, CSSProperties, ReactNode } from "react";
import { Big } from "big.js";

export type FormatEnum = "number" | "currency" | "percent";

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

export type ColourChoiceEnum = "auto" | "success" | "info" | "warning" | "danger" | "expression";

export interface StatTileContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    label?: DynamicValue<string>;
    value: DynamicValue<Big>;
    format: FormatEnum;
    decimals: number;
    currencyChoice: CurrencyChoiceEnum;
    currency: string;
    compact: boolean;
    unit?: DynamicValue<string>;
    change?: DynamicValue<Big>;
    previous?: DynamicValue<Big>;
    lowerIsBetter: boolean;
    colourChoice: ColourChoiceEnum;
    colour?: DynamicValue<string>;
    status?: DynamicValue<string>;
    meter?: DynamicValue<Big>;
    description?: DynamicValue<string>;
    chart?: ReactNode;
    loading?: DynamicValue<boolean>;
    language?: DynamicValue<string>;
    onClick?: ActionValue;
}

export interface StatTilePreviewProps {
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
    label: string;
    value: string;
    format: FormatEnum;
    decimals: number | null;
    currencyChoice: CurrencyChoiceEnum;
    currency: string;
    compact: boolean;
    unit: string;
    change: string;
    previous: string;
    lowerIsBetter: boolean;
    colourChoice: ColourChoiceEnum;
    colour: string;
    status: string;
    meter: string;
    description: string;
    chart: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    loading: string;
    language: string;
    onClick: {} | null;
}
