/**
 * This file was generated from Steps.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { DynamicValue, ListExpressionValue, ListValue } from "mendix";
import { Big } from "big.js";
import { CSSProperties } from "react";

export type StepStatusChoiceEnum = "auto" | "expression";

export type SizeEnum = "default" | "small";

export interface StepsContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    data: ListValue;
    stepTitle?: ListExpressionValue<string>;
    stepSubtitle?: ListExpressionValue<string>;
    stepDescription?: ListExpressionValue<string>;
    stepStatusChoice: StepStatusChoiceEnum;
    stepStatus?: ListExpressionValue<string>;
    current?: DynamicValue<Big>;
    size: SizeEnum;
    finishText?: DynamicValue<string>;
    errorText?: DynamicValue<string>;
}

export interface StepsPreviewProps {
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
    stepTitle: string;
    stepSubtitle: string;
    stepDescription: string;
    stepStatusChoice: StepStatusChoiceEnum;
    stepStatus: string;
    current: string;
    size: SizeEnum;
    finishText: string;
    errorText: string;
}
