import type { ReactElement } from 'react'
import { ISegmented } from '@ispa-tech/element-react'
import type { SegmentedPreviewProps } from '../typings/SegmentedProps'

export function preview({ size, readOnly }: SegmentedPreviewProps): ReactElement {
  return <ISegmented size={size} value="1" options={['1', '2', '3'].map((value) => ({ value, label: `Option ${value}`, disabled: readOnly }))} />
}

export function getPreviewCss(): string {
  return require('./ui/Segmented.css')
}
