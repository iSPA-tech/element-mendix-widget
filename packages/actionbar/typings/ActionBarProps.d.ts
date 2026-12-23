/**
 * This file was generated from ActionBar.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ComponentType, CSSProperties, ReactNode } from "react";
import { DynamicValue } from "mendix";

export interface ActionBarContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    open: DynamicValue<boolean>;
    message?: DynamicValue<string>;
    actions?: ReactNode;
}

export interface ActionBarPreviewProps {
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
    open: string;
    message: string;
    actions: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
}
