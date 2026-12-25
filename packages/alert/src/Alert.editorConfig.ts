import { chosen, gap, hide, icon, literal, palette, problems, row, slot, stack, statusIcon, text, tone, type Group, type PreviewNode, type Problem } from 'widget-shared/editor'
import type { AlertPreviewProps } from '../typings/AlertProps'

export function getProperties(values: AlertPreviewProps, properties: Group[]): Group[] {
  return hide<AlertPreviewProps>(properties, {
    variant: values.colourChoice !== 'expression',
    colourClass: values.colourChoice !== 'none',
    onDismiss: !values.dismissible,
    dismissLabel: !values.dismissible,
  })
}

export function check(values: AlertPreviewProps): Problem[] {
  return problems([
    [values.colourChoice === 'expression' && !values.variant, 'variant', 'Enter the expression for the colour.'],
  ])
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: AlertPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const name = chosen(values.colourChoice, literal(values.variant))
  const { soft, ink } = tone(c, name)
  return row(
    [
      values.showIcon && statusIcon(c, name),
      values.showIcon && gap(),
      stack([values.title && text(values.title, ink, { bold: true }), text(values.text || 'Text', ink), slot(values.content, 'Content')], { grow: 3 }),
      gap(),
      slot(values.actions, 'Buttons'),
      values.dismissible && icon('close', ink),
    ],
    { backgroundColor: soft, borderRadius: 6, padding: 8 },
  )
}
