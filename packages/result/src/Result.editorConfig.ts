import { centred, chosen, hide, literal, named, palette, problems, slot, stack, statusIcon, text, type Group, type PreviewNode, type Problem } from 'widget-shared/editor'
import type { ResultPreviewProps } from '../typings/ResultProps'

export function getProperties(values: ResultPreviewProps, properties: Group[]): Group[] {
  return hide<ResultPreviewProps>(properties, {
    status: values.statusChoice !== 'expression',
  })
}

export function check(values: ResultPreviewProps): Problem[] {
  return problems([
    [values.statusChoice === 'expression' && !values.status, 'status', 'Enter the expression for the status.'],
  ])
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: ResultPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  return stack(
    [
      centred(statusIcon(c, chosen(values.statusChoice, literal(values.status)), 40)),
      centred(named(c, values.title, 'Title', { size: 14, bold: true, grow: 0 })),
      values.subtitle && centred(text(values.subtitle, c.muted, { grow: 0 })),
      slot(values.content, 'Content'),
      slot(values.buttons, 'Buttons'),
    ],
    { padding: 8 },
  )
}
