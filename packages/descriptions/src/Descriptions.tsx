import type { ReactElement } from 'react'
import { IDescriptions } from '@ispa-tech/element-react'
import type { DescriptionsContainerProps } from '../typings/DescriptionsProps'
import './ui/Descriptions.css'

export function Descriptions(props: DescriptionsContainerProps): ReactElement {
  const { class: className, style, items, bordered, size, desktopColumns, tabletColumns, phoneColumns } = props
  return (
    <IDescriptions
      className={className}
      style={style}
      bordered={bordered}
      size={size}
      column={{ lg: Math.max(1, desktopColumns), sm: Math.max(1, tabletColumns), xs: Math.max(1, phoneColumns) }}
      items={items
        .map(({ label, text, content, span, visible }, i) => ({
          key: String(i),
          label: label?.value,
          value: (
            <>
              {text?.value}
              {content}
            </>
          ),
          span,
          shown: !visible || visible.value === true,
        }))
        .filter((item) => item.shown)}
    />
  )
}
