/**
 * This file was generated from Breadcrumb.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue } from "mendix";
import { CSSProperties } from "react";

export interface PagesType {
    pageText?: DynamicValue<string>;
    visible?: DynamicValue<boolean>;
    onOpen?: ActionValue;
}

export type SeparatorEnum = "chevron" | "slash";

export interface PagesPreviewType {
    pageText: string;
    visible: string;
    onOpen: {} | null;
}

export interface BreadcrumbContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    pages: PagesType[];
    separator: SeparatorEnum;
    label?: DynamicValue<string>;
}

export interface BreadcrumbPreviewProps {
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
    pages: PagesPreviewType[];
    separator: SeparatorEnum;
    label: string;
}
