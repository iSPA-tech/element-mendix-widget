/**
 * This file was generated from Lightbox.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { DynamicValue, ListExpressionValue, ListValue, WebImage } from "mendix";
import { CSSProperties } from "react";

export interface PicturesType {
    image: DynamicValue<WebImage>;
    imageAlt?: DynamicValue<string>;
    imageCaption?: DynamicValue<string>;
}

export type RatioChoiceEnum = "ratio4x3" | "ratio3x2" | "ratio16x9" | "ratio1x1" | "ratio3x4" | "custom";

export interface PicturesPreviewType {
    image: { type: "static"; imageUrl: string } | { type: "dynamic"; entity: string } | null;
    imageAlt: string;
    imageCaption: string;
}

export interface LightboxContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    data?: ListValue;
    address?: ListExpressionValue<string>;
    thumbnail?: ListExpressionValue<string>;
    alt?: ListExpressionValue<string>;
    caption?: ListExpressionValue<string>;
    pictures: PicturesType[];
    columns: number;
    ratioChoice: RatioChoiceEnum;
    ratio: string;
    closeText?: DynamicValue<string>;
    zoomText?: DynamicValue<string>;
    previousText?: DynamicValue<string>;
    nextText?: DynamicValue<string>;
    counterText?: DynamicValue<string>;
}

export interface LightboxPreviewProps {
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
    address: string;
    thumbnail: string;
    alt: string;
    caption: string;
    pictures: PicturesPreviewType[];
    columns: number | null;
    ratioChoice: RatioChoiceEnum;
    ratio: string;
    closeText: string;
    zoomText: string;
    previousText: string;
    nextText: string;
    counterText: string;
}
