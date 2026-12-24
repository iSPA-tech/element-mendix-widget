/**
 * This file was generated from Timeline.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { DynamicValue, ListExpressionValue, ListValue, ListWidgetValue } from "mendix";
import { ComponentType, CSSProperties, ReactNode } from "react";

export type ColourChoiceEnum =
    | "blue"
    | "green"
    | "red"
    | "gray"
    | "processing"
    | "success"
    | "warning"
    | "error"
    | "value"
    | "expression";

export interface TimelineContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    data: ListValue;
    eventTitle?: ListExpressionValue<string>;
    eventTime?: ListExpressionValue<string>;
    eventText?: ListExpressionValue<string>;
    colourChoice: ColourChoiceEnum;
    eventColor?: ListExpressionValue<string>;
    colourValue: string;
    content?: ListWidgetValue;
    progress: boolean;
    listLabel?: DynamicValue<string>;
    emptyText?: DynamicValue<string>;
}

export interface TimelinePreviewProps {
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
    eventTitle: string;
    eventTime: string;
    eventText: string;
    colourChoice: ColourChoiceEnum;
    eventColor: string;
    colourValue: string;
    content: { widgetCount: number; renderer: ComponentType<{ children: ReactNode; caption?: string }> };
    progress: boolean;
    listLabel: string;
    emptyText: string;
}
