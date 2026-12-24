import type { ReactElement } from 'react'
import { IBadge } from '@ispa-tech/element-react'
import { chosen, literal, withClass } from 'widget-shared'
import type { BadgePreviewProps } from '../typings/BadgeProps'

export function preview({ class: className, styleObject, text, colourChoice, variant, colourClass, size, dot, onRemove }: BadgePreviewProps): ReactElement {
  return (
    <IBadge
      className={withClass(className, colourChoice, colourClass)}
      style={styleObject}
      variant={chosen(colourChoice, literal(variant))}
      size={size}
      dot={dot}
      dismissible={Boolean(onRemove)}
    >
      {text || 'Badge'}
    </IBadge>
  )
}

export function getPreviewCss(): string {
  return require('./ui/Badge.css')
}
