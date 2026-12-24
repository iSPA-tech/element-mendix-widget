/**
 * This file was generated from Empty.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ComponentType, CSSProperties, ReactNode } from "react";
import { DynamicValue } from "mendix";

export interface EmptyContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    title?: DynamicValue<string>;
    description?: DynamicValue<string>;
    buttons?: ReactNode;
    simple: boolean;
}

export interface EmptyPreviewProps {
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
    title: string;
    description: string;
    buttons: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    simple: boolean;
}
