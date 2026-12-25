import { centred, gap, hide, palette, row, shown, space, stack, text, type Group, type PreviewNode } from 'widget-shared/editor'
import type { CountdownPreviewProps } from '../typings/CountdownProps'

export function getProperties(values: CountdownPreviewProps, properties: Group[]): Group[] {
  return hide<CountdownPreviewProps>(properties, {
    daysText: !values.showDays,
    hoursText: !values.showHours,
    minutesText: !values.showMinutes,
    secondsText: !values.showSeconds,
  })
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: CountdownPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const units: Array<[boolean, string, string, string]> = [
    [values.showDays, '03', values.daysText, 'Days'],
    [values.showHours, '12', values.hoursText, 'Hours'],
    [values.showMinutes, '45', values.minutesText, 'Minutes'],
    [values.showSeconds, '30', values.secondsText, 'Seconds'],
  ]
  const boxes: PreviewNode[] = []
  units.forEach(([on, figures, name, other]) => {
    if (!on) return
    boxes.push(stack([centred(text(figures, c.text, { size: 18, bold: true, grow: 0 })), centred(text(name || other, c.muted, { size: 8, grow: 0 }))], { borders: true, borderRadius: 6, backgroundColor: c.field, padding: 6, grow: 0 }), gap(6))
  })
  boxes.push(space())
  return stack([row(boxes), values.showDate && text(shown(values.target, 'Date'), c.muted)])
}
