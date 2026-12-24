/**
 * This file was generated from EditableText.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { DynamicValue, EditableValue } from "mendix";
import { CSSProperties } from "react";

export type LookEnum = "span" | "h1" | "h2" | "h3" | "h4";

export interface EditableTextContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    value: EditableValue<string>;
    label?: DynamicValue<string>;
    placeholder?: DynamicValue<string>;
    required: boolean;
    maxLength: number;
    look: LookEnum;
    editText?: DynamicValue<string>;
    saveText?: DynamicValue<string>;
    cancelText?: DynamicValue<string>;
    requiredText?: DynamicValue<string>;
}

export interface EditableTextPreviewProps {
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
    label: string;
    placeholder: string;
    required: boolean;
    maxLength: number | null;
    look: LookEnum;
    editText: string;
    saveText: string;
    cancelText: string;
    requiredText: string;
    onSave: {} | null;
}
