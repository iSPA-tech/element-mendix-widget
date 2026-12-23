/**
 * This file was generated from Countdown.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue } from "mendix";
import { CSSProperties } from "react";

export type LookEnum = "default" | "flip";

export interface CountdownContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    target: DynamicValue<Date>;
    look: LookEnum;
    showDays: boolean;
    showHours: boolean;
    showMinutes: boolean;
    showSeconds: boolean;
    showDate: boolean;
    label?: DynamicValue<string>;
    daysText?: DynamicValue<string>;
    hoursText?: DynamicValue<string>;
    minutesText?: DynamicValue<string>;
    secondsText?: DynamicValue<string>;
    endedText?: DynamicValue<string>;
    leftText?: DynamicValue<string>;
    language?: DynamicValue<string>;
    onFinish?: ActionValue;
}

export interface CountdownPreviewProps {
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
    target: string;
    look: LookEnum;
    showDays: boolean;
    showHours: boolean;
    showMinutes: boolean;
    showSeconds: boolean;
    showDate: boolean;
    label: string;
    daysText: string;
    hoursText: string;
    minutesText: string;
    secondsText: string;
    endedText: string;
    leftText: string;
    language: string;
    onFinish: {} | null;
}
