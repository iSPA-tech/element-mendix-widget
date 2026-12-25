import { beside, dot, hide, palette, pill, row, shown, slot, tone, type Group, type PreviewNode } from 'widget-shared/editor'
import type { BadgeCountPreviewProps } from '../typings/BadgeCountProps'

export function getProperties(values: BadgeCountPreviewProps, properties: Group[]): Group[] {
  return hide<BadgeCountPreviewProps>(properties, {
    maximum: values.look === 'dot',
    showZero: values.look === 'dot',
  })
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: BadgeCountPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const { solid } = tone(c, 'danger')
  return row([slot(values.content, 'Widget with the count'), beside(28, values.look === 'dot' ? dot(solid, 10) : pill(shown(values.count, '0'), tone(c, 'danger'), { solid: true }))])
}
