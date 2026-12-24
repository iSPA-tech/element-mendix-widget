import type { ReactElement } from 'react'
import { ISpin, IspaProvider } from '@ispa-tech/element-react'
import { texts } from 'widget-shared'
import type { SpinContainerProps } from '../typings/SpinProps'
import './ui/Spin.css'

export function Spin({ class: className, style, loading, content, tip, size, loadingText }: SpinContainerProps): ReactElement {
  return (
    <IspaProvider t={texts({ 'ispa.spin.loading': loadingText })}>
      <ISpin className={className} style={style} spinning={loading?.value !== false} tip={tip?.value} size={size}>
        {content}
      </ISpin>
    </IspaProvider>
  )
}
