import { gap, hide, icon, named, palette, row, shown, space, type Group, type PreviewNode } from 'widget-shared/editor'
import type { EditableTextPreviewProps } from '../typings/EditableTextProps'

export function getProperties(values: EditableTextPreviewProps, properties: Group[]): Group[] {
  return hide<EditableTextPreviewProps>(properties, {
    requiredText: !values.required,
  })
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: EditableTextPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const size = { span: 10, h1: 20, h2: 18, h3: 16, h4: 14 }[values.look]
  return row([named(c, shown(values.value), values.placeholder || 'Text', { size, bold: values.look !== 'span', grow: 0 }), gap(6), icon('pencil', c.muted), space()])
}
