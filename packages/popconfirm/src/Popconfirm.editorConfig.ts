import { button, frame, gap, icon, named, palette, row, slot, space, stack, text, tone, type PreviewNode } from 'widget-shared/editor'
import type { PopconfirmPreviewProps } from '../typings/PopconfirmProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: PopconfirmPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  return stack([
    slot(values.trigger, 'Button that asks first'),
    frame([
      row([icon('warning', tone(c, values.danger ? 'danger' : 'warning').ink), gap(4), named(c, values.question, 'Question', { bold: true })]),
      values.text && text(values.text, c.muted),
      row([space(), button(c, values.cancelText || 'Cancel'), gap(6), button(c, values.okText || 'OK', true)], { padding: 2 }),
    ]),
  ])
}
