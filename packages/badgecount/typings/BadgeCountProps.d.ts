/**
 * This file was generated from BadgeCount.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ComponentType, CSSProperties, ReactNode } from "react";
import { Big } from "big.js";
import { DynamicValue } from "mendix";

export type LookEnum = "number" | "dot";

export interface BadgeCountContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    content?: ReactNode;
    count: DynamicValue<Big>;
    look: LookEnum;
    maximum: number;
    showZero: boolean;
    moveRight: number;
    moveDown: number;
    label?: DynamicValue<string>;
}

export interface BadgeCountPreviewProps {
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
    content: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    count: string;
    look: LookEnum;
    maximum: number | null;
    showZero: boolean;
    moveRight: number | null;
    moveDown: number | null;
    label: string;
}
