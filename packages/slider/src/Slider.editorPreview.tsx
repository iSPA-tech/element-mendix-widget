import type { ReactElement } from 'react'
import { ISlider } from '@ispa-tech/element-react'
import type { SliderPreviewProps } from '../typings/SliderProps'

export function preview({ readOnly }: SliderPreviewProps): ReactElement {
  return <ISlider value={40} disabled={readOnly} />
}

export function getPreviewCss(): string {
  return require('./ui/Slider.css')
}
