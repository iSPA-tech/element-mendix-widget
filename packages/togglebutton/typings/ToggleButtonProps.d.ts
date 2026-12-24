/**
 * This file was generated from ToggleButton.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { DynamicValue, EditableValue } from "mendix";
import { Big } from "big.js";
import { CSSProperties } from "react";

export type IconEnum = "heart" | "bookmark" | "star";

export type SizeEnum = "xs" | "sm" | "base";

export interface ToggleButtonContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    value: EditableValue<boolean>;
    label?: DynamicValue<string>;
    icon: IconEnum;
    count?: DynamicValue<Big>;
    size: SizeEnum;
}

export interface ToggleButtonPreviewProps {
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
    label: string;
    icon: IconEnum;
    count: string;
    size: SizeEnum;
    onChange: {} | null;
}
