import type { ReactElement } from 'react'
import { IBadge } from '@ispa-tech/element-react'
import type { BadgePreviewProps } from '../typings/BadgeProps'

// An expression arrives as typed. A plain text ('success') can be shown; anything else is only known in the running app.
const literal = (expression: string): string | undefined => /^\s*'([^']*)'\s*$/.exec(expression)?.[1]

export function preview({ class: className, styleObject, text, variant, size, dot, onRemove }: BadgePreviewProps): ReactElement {
  return (
    <IBadge className={className} style={styleObject} variant={literal(variant)} size={size} dot={dot} dismissible={Boolean(onRemove)}>
      {text || 'Badge'}
    </IBadge>
  )
}

export function getPreviewCss(): string {
  return require('./ui/Badge.css')
}
