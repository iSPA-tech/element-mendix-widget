/**
 * This file was generated from Popover.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ComponentType, CSSProperties, ReactNode } from "react";
import { DynamicValue } from "mendix";

export type OpenOnEnum = "click" | "hover";

export type PlacementEnum = "top" | "topStart" | "topEnd" | "bottom" | "bottomStart" | "bottomEnd" | "left" | "right";

export interface PopoverContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    trigger?: ReactNode;
    title?: DynamicValue<string>;
    content?: ReactNode;
    openOn: OpenOnEnum;
    placement: PlacementEnum;
}

export interface PopoverPreviewProps {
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
    trigger: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    title: string;
    content: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    openOn: OpenOnEnum;
    placement: PlacementEnum;
}
