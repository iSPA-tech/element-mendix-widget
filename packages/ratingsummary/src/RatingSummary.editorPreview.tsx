import type { ReactElement } from 'react'
import { IRatingSummary } from '@ispa-tech/element-react'
import type { RatingSummaryPreviewProps } from '../typings/RatingSummaryProps'

export function preview({ class: className, styleObject }: RatingSummaryPreviewProps): ReactElement {
  return <IRatingSummary className={className} style={styleObject} average={4.2} count={100} distribution={{ 5: 55, 4: 25, 3: 10, 2: 6, 1: 4 }} />
}

export function getPreviewCss(): string {
  return require('./ui/RatingSummary.css')
}
