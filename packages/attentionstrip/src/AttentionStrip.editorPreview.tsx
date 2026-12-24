import type { ReactElement } from 'react'
import { IAttentionStrip } from '@ispa-tech/element-react'
import { chosen, literal } from 'widget-shared'
import type { AttentionStripPreviewProps } from '../typings/AttentionStripProps'

export function preview({ class: className, styleObject, items, title, openText }: AttentionStripPreviewProps): ReactElement {
  return (
    <IAttentionStrip
      className={className}
      style={styleObject}
      title={title || undefined}
      max={items.length}
      // The counts fall, so that the items keep the order of the properties.
      items={items.map(({ itemLabel, itemText, colourChoice, colour, buttonText, primary }, i) => ({
        key: String(i),
        label: itemLabel || 'Label',
        count: items.length - i,
        description: itemText || undefined,
        tone: chosen(colourChoice, literal(colour)),
        action: buttonText || openText || undefined,
        primary,
        onAction: () => {},
      }))}
    />
  )
}

export function getPreviewCss(): string {
  return require('./ui/AttentionStrip.css')
}
