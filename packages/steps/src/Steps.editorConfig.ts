import { columns, from, hide, named, palette, pill, problems, row, rule, stack, text, tone, type Group, type PreviewNode, type Problem } from 'widget-shared/editor'
import type { StepsPreviewProps } from '../typings/StepsProps'

export function getProperties(values: StepsPreviewProps, properties: Group[]): Group[] {
  return hide<StepsPreviewProps>(properties, {
    stepStatus: values.stepStatusChoice !== 'expression',
  })
}

export function check(values: StepsPreviewProps): Problem[] {
  return problems([
    [values.stepStatusChoice === 'expression' && !values.stepStatus, 'stepStatus', 'Enter the expression for the status.'],
  ])
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: StepsPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const step = (n: number) =>
    stack([
      row([pill(String(n), tone(c, n < 3 ? 'primary' : 'neutral'), { solid: n === 2 }), n < 3 && rule()]),
      named(c, values.stepTitle, 'Title', { bold: true }),
      values.stepSubtitle && text(values.stepSubtitle, c.muted, { size: 9 }),
      values.stepDescription && text(values.stepDescription, c.muted, { size: 9 }),
    ])
  return from(values.data, columns([step(1), step(2), step(3)]))
}
