/**
 * This file was generated from Segmented.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { EditableValue } from "mendix";

export type SizeEnum = "sm" | "md";

export interface SegmentedContainerProps {
    name: string;
    tabIndex?: number;
    id: string;
    value: EditableValue<string | boolean>;
    size: SizeEnum;
}

export interface SegmentedPreviewProps {
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    value: string;
    size: SizeEnum;
    onChange: {} | null;
}
