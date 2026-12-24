import type { ReactElement } from 'react'
import { ISpin } from '@ispa-tech/element-react'
import type { SpinPreviewProps } from '../typings/SpinProps'

export function preview({ class: className, styleObject, content: { renderer: Content }, tip, size }: SpinPreviewProps): ReactElement {
  // Not over the content: it is out of reach there, and the editor has to reach it.
  return (
    <div className={className} style={styleObject}>
      <ISpin tip={tip} size={size} />
      <Content caption="Content">
        <div />
      </Content>
    </div>
  )
}

export function getPreviewCss(): string {
  return require('./ui/Spin.css')
}
