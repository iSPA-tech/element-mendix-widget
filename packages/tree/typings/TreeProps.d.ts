/**
 * This file was generated from Tree.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import {
    DynamicValue,
    ListActionValue,
    ListExpressionValue,
    ListValue,
    ListWidgetValue,
    SelectionMultiValue,
    SelectionSingleValue
} from "mendix";
import { ComponentType, CSSProperties, ReactNode } from "react";

export interface TreeContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    data: ListValue;
    nodeKey: ListExpressionValue<string>;
    parentKey: ListExpressionValue<string>;
    nodeTitle?: ListExpressionValue<string>;
    nodeContent?: ListWidgetValue;
    selection?: SelectionSingleValue | SelectionMultiValue;
    expandAll: boolean;
    showLines: boolean;
    fullWidth: boolean;
    treeLabel?: DynamicValue<string>;
    emptyText?: DynamicValue<string>;
    onClick?: ListActionValue;
}

export interface TreePreviewProps {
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
    data: {} | { caption: string } | { type: string } | null;
    nodeKey: string;
    parentKey: string;
    nodeTitle: string;
    nodeContent: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    selection: "None" | "Single" | "Multi";
    expandAll: boolean;
    showLines: boolean;
    fullWidth: boolean;
    treeLabel: string;
    emptyText: string;
    onClick: {} | null;
}
