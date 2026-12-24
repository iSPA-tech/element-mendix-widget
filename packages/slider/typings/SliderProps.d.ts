/**
 * This file was generated from Slider.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { DynamicValue, EditableValue } from "mendix";
import { Big } from "big.js";

export interface SliderContainerProps {
    name: string;
    tabIndex?: number;
    id: string;
    value: EditableValue<Big>;
    minimum?: DynamicValue<Big>;
    maximum?: DynamicValue<Big>;
    step?: DynamicValue<Big>;
    showValue: boolean;
}

export interface SliderPreviewProps {
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    value: string;
    minimum: string;
    maximum: string;
    step: string;
    showValue: boolean;
    onChange: {} | null;
}
