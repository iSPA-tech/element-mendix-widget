import type { ReactElement } from 'react'
import { IRate } from '@ispa-tech/element-react'
import type { RatePreviewProps } from '../typings/RateProps'

export function preview({ count, allowHalf, readOnly }: RatePreviewProps): ReactElement {
  return <IRate value={allowHalf ? 3.5 : 3} count={count ?? 5} allowHalf={allowHalf} disabled={readOnly} />
}

export function getPreviewCss(): string {
  return require('./ui/Rate.css')
}
