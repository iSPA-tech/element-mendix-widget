import type { ReactElement } from 'react'
import { ICollapse } from '@ispa-tech/element-react'
import type { CollapseContainerProps } from '../typings/CollapseProps'
import './ui/Collapse.css'

export function Collapse({ class: className, style, panels, accordion, look, size }: CollapseContainerProps): ReactElement | null {
  // The collapse reads what is open once, when it is drawn first, so it waits for these expressions.
  if (panels.some(({ openAtStart }) => openAtStart?.status === 'loading' && openAtStart.value === undefined)) return null
  const items = panels.map((panel, i) => ({ ...panel, key: String(i) }))
  return (
    <ICollapse
      className={className}
      style={style}
      accordion={accordion}
      bordered={look === 'bordered'}
      ghost={look === 'ghost'}
      size={size}
      defaultValue={items.filter(({ openAtStart }) => openAtStart?.value).map(({ key }) => key)}
      items={items
        .filter(({ visible }) => visible?.value !== false)
        .map(({ key, header, extra, content }) => ({ key, header: header?.value, extra: extra?.value || undefined, content }))}
    />
  )
}
