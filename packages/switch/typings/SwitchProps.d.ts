/**
 * This file was generated from Switch.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { DynamicValue, EditableValue } from "mendix";

export type SizeEnum = "small" | "default";

export type ColourEnum = "success" | "primary" | "info" | "warning" | "danger";

export interface SwitchContainerProps {
    name: string;
    tabIndex?: number;
    id: string;
    value: EditableValue<boolean>;
    onText?: DynamicValue<string>;
    offText?: DynamicValue<string>;
    size: SizeEnum;
    colour: ColourEnum;
    showIcon: boolean;
}

export interface SwitchPreviewProps {
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    value: string;
    onText: string;
    offText: string;
    size: SizeEnum;
    colour: ColourEnum;
    showIcon: boolean;
    onChange: {} | null;
}
