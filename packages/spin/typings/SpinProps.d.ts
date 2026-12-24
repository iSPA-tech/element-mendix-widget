/**
 * This file was generated from Spin.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ComponentType, CSSProperties, ReactNode } from "react";
import { DynamicValue } from "mendix";

export type SizeEnum = "small" | "default" | "large";

export interface SpinContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    loading?: DynamicValue<boolean>;
    content?: ReactNode;
    tip?: DynamicValue<string>;
    size: SizeEnum;
    loadingText?: DynamicValue<string>;
}

export interface SpinPreviewProps {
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
    loading: string;
    content: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    tip: string;
    size: SizeEnum;
    loadingText: string;
}
