import type { ReactElement } from 'react'
import { ICollapse } from '@ispa-tech/element-react'
import type { CollapsePreviewProps } from '../typings/CollapseProps'

export function preview({ class: className, styleObject, panels, look, size }: CollapsePreviewProps): ReactElement {
  // Every panel is open, so that its content can be edited.
  const keys = panels.map((_, i) => String(i))
  return (
    <ICollapse
      className={className}
      style={styleObject}
      bordered={look === 'bordered'}
      ghost={look === 'ghost'}
      size={size}
      value={keys}
      items={panels.map(({ header, extra, content: { renderer: Content } }, i) => ({
        key: keys[i]!,
        header: header || 'Header',
        extra: extra || undefined,
        content: (
          <Content caption="Content">
            <div />
          </Content>
        ),
      }))}
    />
  )
}

export function getPreviewCss(): string {
  return require('./ui/Collapse.css')
}
