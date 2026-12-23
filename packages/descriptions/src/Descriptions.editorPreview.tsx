import type { ReactElement } from 'react'
import { IDescriptions } from '@ispa-tech/element-react'
import type { DescriptionsPreviewProps } from '../typings/DescriptionsProps'

export function preview(props: DescriptionsPreviewProps): ReactElement {
  return (
    <IDescriptions
      className={props.class}
      style={props.styleObject}
      bordered={props.bordered}
      size={props.size}
      column={props.desktopColumns ?? 3}
      items={props.items.map(({ label, text, content: { renderer: Content }, span }, i) => ({
        key: String(i),
        label: label || 'Label',
        value: (
          <>
            {text}
            <Content caption="Content">
              <div />
            </Content>
          </>
        ),
        span: span ?? 1,
      }))}
    />
  )
}

export function getPreviewCss(): string {
  return require('./ui/Descriptions.css')
}
