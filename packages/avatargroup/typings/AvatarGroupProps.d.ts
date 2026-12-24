/**
 * This file was generated from AvatarGroup.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { DynamicValue, ListExpressionValue, ListValue } from "mendix";
import { CSSProperties } from "react";

export type SizeEnum = "small" | "default" | "large";

export interface AvatarGroupContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    data: ListValue;
    personName: ListExpressionValue<string>;
    pictureUrl?: ListExpressionValue<string>;
    max: number;
    size: SizeEnum;
    groupLabel?: DynamicValue<string>;
    moreText?: DynamicValue<string>;
}

export interface AvatarGroupPreviewProps {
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
    personName: string;
    pictureUrl: string;
    max: number | null;
    size: SizeEnum;
    groupLabel: string;
    moreText: string;
}
