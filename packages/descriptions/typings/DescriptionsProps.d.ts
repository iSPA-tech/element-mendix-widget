/**
 * This file was generated from Descriptions.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ComponentType, CSSProperties, ReactNode } from "react";
import { DynamicValue } from "mendix";

export interface ItemsType {
    label?: DynamicValue<string>;
    text?: DynamicValue<string>;
    content?: ReactNode;
    span: number;
    visible?: DynamicValue<boolean>;
}

export type SizeEnum = "default" | "middle" | "small";

export interface ItemsPreviewType {
    label: string;
    text: string;
    content: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    span: number | null;
    visible: string;
}

export interface DescriptionsContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    items: ItemsType[];
    bordered: boolean;
    size: SizeEnum;
    desktopColumns: number;
    tabletColumns: number;
    phoneColumns: number;
}

export interface DescriptionsPreviewProps {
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
    items: ItemsPreviewType[];
    bordered: boolean;
    size: SizeEnum;
    desktopColumns: number | null;
    tabletColumns: number | null;
    phoneColumns: number | null;
}
