/**
 * This file was generated from Result.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ComponentType, CSSProperties, ReactNode } from "react";
import { DynamicValue } from "mendix";

export type StatusChoiceEnum = "success" | "info" | "warning" | "error" | "expression";

export interface ResultContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    statusChoice: StatusChoiceEnum;
    status?: DynamicValue<string>;
    title?: DynamicValue<string>;
    subtitle?: DynamicValue<string>;
    buttons?: ReactNode;
    content?: ReactNode;
}

export interface ResultPreviewProps {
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
    statusChoice: StatusChoiceEnum;
    status: string;
    title: string;
    subtitle: string;
    buttons: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    content: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
}
