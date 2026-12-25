import { bar, gap, hide, palette, row, shown, stack, stars, text, type Group, type PreviewNode } from 'widget-shared/editor'
import type { RatingSummaryPreviewProps } from '../typings/RatingSummaryProps'

export function getProperties(values: RatingSummaryPreviewProps, properties: Group[]): Group[] {
  return hide<RatingSummaryPreviewProps>(properties, {
    onFilter: !values.filter,
  })
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: RatingSummaryPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const counts = [values.five, values.four, values.three, values.two, values.one]
  const line = (share: number, i: number) => row([text(String(5 - i), c.muted, { size: 9, grow: 0 }), gap(4), bar(c, [{ share, colour: '#f59e0b' }]), gap(4), text(shown(counts[i] as string), c.muted, { size: 9, grow: 0 })])
  return row([
    stack([text(shown(values.average, '4.5'), c.text, { size: 20, bold: true }), stars(c, 5, 4), text((values.reviewsText || '[count]').replace('[count]', shown(values.reviews, '0')), c.muted, { size: 9 })]),
    gap(16),
    stack([60, 20, 10, 6, 4].map(line), { grow: 2 }),
  ])
}
