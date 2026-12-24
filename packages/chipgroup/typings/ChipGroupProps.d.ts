/**
 * This file was generated from ChipGroup.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { DynamicValue, ListExpressionValue, ListValue, SelectionMultiValue, SelectionSingleValue } from "mendix";
import { CSSProperties } from "react";

export type SizeEnum = "sm" | "base";

export interface ChipGroupContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    data: ListValue;
    optionText: ListExpressionValue<string>;
    selection: SelectionSingleValue | SelectionMultiValue;
    label?: DynamicValue<string>;
    hideLabel: boolean;
    size: SizeEnum;
    wrap: boolean;
}

export interface ChipGroupPreviewProps {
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
    data: {} | { caption: string } | { type: string } | null;
    optionText: string;
    selection: "Single" | "Multi";
    label: string;
    hideLabel: boolean;
    size: SizeEnum;
    wrap: boolean;
    onChange: {} | null;
}
