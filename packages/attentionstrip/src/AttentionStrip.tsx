import type { ReactElement } from 'react'
import { IAttentionStrip } from '@ispa-tech/element-react'
import { chosen, numberOf } from 'widget-shared'
import type { AttentionStripContainerProps } from '../typings/AttentionStripProps'
import './ui/AttentionStrip.css'

export function AttentionStrip({ class: className, style, items, maximum, title, openText }: AttentionStripContainerProps): ReactElement {
  return (
    <IAttentionStrip
      className={className}
      style={style}
      title={title?.value || undefined}
      max={maximum}
      items={items.map(({ itemLabel, count, itemText, colourChoice, colour, buttonText, primary, onOpen }, i) => ({
        key: String(i),
        label: itemLabel?.value ?? '',
        count: numberOf(count) ?? 0,
        description: itemText?.value || undefined,
        tone: chosen(colourChoice, colour?.value),
        action: buttonText?.value || openText?.value || undefined,
        primary,
        disabled: onOpen ? !onOpen.canExecute : undefined,
        onAction: onOpen && (() => onOpen.execute()),
      }))}
    />
  )
}
