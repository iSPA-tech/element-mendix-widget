/**
 * This file was generated from Collapse.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ComponentType, CSSProperties, ReactNode } from "react";
import { DynamicValue } from "mendix";

export interface PanelsType {
    header?: DynamicValue<string>;
    extra?: DynamicValue<string>;
    content?: ReactNode;
    openAtStart?: DynamicValue<boolean>;
    visible?: DynamicValue<boolean>;
}

export type LookEnum = "bordered" | "borderless" | "ghost";

export type SizeEnum = "xs" | "base" | "lg";

export interface PanelsPreviewType {
    header: string;
    extra: string;
    content: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    openAtStart: string;
    visible: string;
}

export interface CollapseContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    panels: PanelsType[];
    accordion: boolean;
    look: LookEnum;
    size: SizeEnum;
}

export interface CollapsePreviewProps {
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
    panels: PanelsPreviewType[];
    accordion: boolean;
    look: LookEnum;
    size: SizeEnum;
}
