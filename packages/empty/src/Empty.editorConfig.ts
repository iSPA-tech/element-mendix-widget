import { centred, named, palette, picture, slot, stack, text, type PreviewNode } from 'widget-shared/editor'
import type { EmptyPreviewProps } from '../typings/EmptyProps'

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: EmptyPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const tray = `<g fill="none" stroke="${c.muted}" stroke-width="2" stroke-linejoin="round"><path d="M4 20v12h40V20L36 4H12z"/><path d="M4 20h12l3 5h10l3-5h12"/></g>`
  return stack(
    [
      !values.simple && centred(picture(48, 36, tray)),
      centred(named(c, values.title, 'Title', { bold: true, grow: 0 })),
      values.description && centred(text(values.description, c.muted, { grow: 0 })),
      slot(values.buttons, 'Buttons'),
    ],
    { padding: 8 },
  )
}
