/**
 * This file was generated from Alert.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue } from "mendix";
import { ComponentType, CSSProperties, ReactNode } from "react";

export type ColourChoiceEnum = "default" | "success" | "info" | "warning" | "danger" | "none" | "expression";

export interface AlertContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    colourChoice: ColourChoiceEnum;
    variant?: DynamicValue<string>;
    colourClass: string;
    title?: DynamicValue<string>;
    text?: DynamicValue<string>;
    content?: ReactNode;
    actions?: ReactNode;
    showIcon: boolean;
    accent: boolean;
    dismissible: boolean;
    onDismiss?: ActionValue;
    dismissLabel?: DynamicValue<string>;
}

export interface AlertPreviewProps {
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
    colourChoice: ColourChoiceEnum;
    variant: string;
    colourClass: string;
    title: string;
    text: string;
    content: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    actions: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    showIcon: boolean;
    accent: boolean;
    dismissible: boolean;
    onDismiss: {} | null;
    dismissLabel: string;
}
