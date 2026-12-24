/**
 * This file was generated from RatingSummary.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { DynamicValue, EditableValue } from "mendix";
import { Big } from "big.js";
import { CSSProperties } from "react";

export interface RatingSummaryContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    average: DynamicValue<Big>;
    reviews: DynamicValue<Big>;
    five?: DynamicValue<Big>;
    four?: DynamicValue<Big>;
    three?: DynamicValue<Big>;
    two?: DynamicValue<Big>;
    one?: DynamicValue<Big>;
    filter?: EditableValue<Big>;
    reviewsText?: DynamicValue<string>;
    starsText?: DynamicValue<string>;
    language?: DynamicValue<string>;
}

export interface RatingSummaryPreviewProps {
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
    average: string;
    reviews: string;
    five: string;
    four: string;
    three: string;
    two: string;
    one: string;
    filter: string;
    reviewsText: string;
    starsText: string;
    language: string;
    onFilter: {} | null;
}
