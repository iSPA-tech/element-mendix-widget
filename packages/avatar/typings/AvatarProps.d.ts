/**
 * This file was generated from Avatar.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { DynamicValue, WebImage } from "mendix";
import { CSSProperties } from "react";

export type SizeEnum = "small" | "default" | "large" | "custom";

export type ShapeEnum = "circle" | "square";

export interface AvatarContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    personName?: DynamicValue<string>;
    picture?: DynamicValue<WebImage>;
    pictureUrl?: DynamicValue<string>;
    size: SizeEnum;
    pixels: number;
    shape: ShapeEnum;
}

export interface AvatarPreviewProps {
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
    personName: string;
    picture: { type: "static"; imageUrl: string } | { type: "dynamic"; entity: string } | null;
    pictureUrl: string;
    size: SizeEnum;
    pixels: number | null;
    shape: ShapeEnum;
}
