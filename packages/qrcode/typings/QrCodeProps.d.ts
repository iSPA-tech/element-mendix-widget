/**
 * This file was generated from QrCode.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { DynamicValue } from "mendix";
import { CSSProperties } from "react";

export type LevelEnum = "L" | "M" | "Q" | "H";

export type ColourEnum = "ink" | "primary";

export interface QrCodeContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    value: DynamicValue<string>;
    label?: DynamicValue<string>;
    download: boolean;
    size: number;
    level: LevelEnum;
    colour: ColourEnum;
    downloadText?: DynamicValue<string>;
    tooLongText?: DynamicValue<string>;
}

export interface QrCodePreviewProps {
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
    download: boolean;
    size: number | null;
    level: LevelEnum;
    colour: ColourEnum;
    downloadText: string;
    tooLongText: string;
}
