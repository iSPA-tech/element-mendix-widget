import { field, gap, icon, palette, row, shown, text, type PreviewNode } from 'widget-shared/editor'
import type { InputNumberPreviewProps } from '../typings/InputNumberProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: InputNumberPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const small = (content: string) => text(content, c.muted, { grow: 0 })
  const stepper = values.look === 'stepper'
  return field(
    c,
    shown(values.value),
    values.placeholder || '0',
    row([values.after && small(values.after), gap(4), stepper ? small('+') : icon('stepper', c.muted)], { grow: 0 }),
    stepper || values.before
      ? row([stepper && small('−'), stepper && gap(6), values.before && small(values.before)], { grow: 0 })
      : undefined,
  )
}
