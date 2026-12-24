/**
 * This file was generated from CopyButton.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue } from "mendix";
import { CSSProperties } from "react";

export type SizeEnum = "xs" | "sm" | "base";

export interface CopyButtonContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    value: DynamicValue<string>;
    size: SizeEnum;
    copyText?: DynamicValue<string>;
    copiedText?: DynamicValue<string>;
    failedText?: DynamicValue<string>;
    onCopy?: ActionValue;
}

export interface CopyButtonPreviewProps {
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
    value: string;
    size: SizeEnum;
    copyText: string;
    copiedText: string;
    failedText: string;
    onCopy: {} | null;
}
