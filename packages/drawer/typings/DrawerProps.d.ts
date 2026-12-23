/**
 * This file was generated from Drawer.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue, EditableValue } from "mendix";
import { ComponentType, CSSProperties, ReactNode } from "react";

export type PlacementEnum = "right" | "left" | "top" | "bottom";

export interface DrawerContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    open: EditableValue<boolean>;
    title?: DynamicValue<string>;
    content?: ReactNode;
    footer?: ReactNode;
    placement: PlacementEnum;
    size: number;
    closable: boolean;
    maskClosable: boolean;
    closeLabel?: DynamicValue<string>;
    onClose?: ActionValue;
}

export interface DrawerPreviewProps {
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
    title: string;
    content: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    footer: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    placement: PlacementEnum;
    size: number | null;
    closable: boolean;
    maskClosable: boolean;
    closeLabel: string;
    onClose: {} | null;
}
