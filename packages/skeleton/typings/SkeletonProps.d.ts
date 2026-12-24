/**
 * This file was generated from Skeleton.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ComponentType, CSSProperties, ReactNode } from "react";
import { DynamicValue } from "mendix";

export interface SkeletonContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    loading?: DynamicValue<boolean>;
    content?: ReactNode;
    lines: number;
    avatar: boolean;
    loadingText?: DynamicValue<string>;
}

export interface SkeletonPreviewProps {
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
    lines: number | null;
    avatar: boolean;
    loadingText: string;
}
