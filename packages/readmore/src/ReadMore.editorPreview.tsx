import type { ReactElement } from 'react'
import type { ReadMorePreviewProps } from '../typings/ReadMoreProps'

export function preview({ class: className, styleObject, text, content: { renderer: Content } }: ReadMorePreviewProps): ReactElement {
  // Not cut: the widgets inside have to be reached.
  return (
    <div className={className} style={styleObject}>
      {text}
      <Content caption="Content">
        <div />
      </Content>
    </div>
  )
}

export function getPreviewCss(): string {
  return require('./ui/ReadMore.css')
}
