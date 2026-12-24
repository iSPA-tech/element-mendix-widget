/**
 * This file was generated from Popconfirm.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue } from "mendix";
import { ComponentType, CSSProperties, ReactNode } from "react";

export type PlacementEnum = "top" | "topStart" | "topEnd" | "bottom" | "bottomStart" | "bottomEnd" | "left" | "right";

export interface PopconfirmContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    trigger?: ReactNode;
    question?: DynamicValue<string>;
    text?: DynamicValue<string>;
    danger: boolean;
    placement: PlacementEnum;
    okText?: DynamicValue<string>;
    cancelText?: DynamicValue<string>;
    onConfirm?: ActionValue;
    onCancel?: ActionValue;
}

export interface PopconfirmPreviewProps {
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
    question: string;
    text: string;
    danger: boolean;
    placement: PlacementEnum;
    okText: string;
    cancelText: string;
    onConfirm: {} | null;
    onCancel: {} | null;
}
