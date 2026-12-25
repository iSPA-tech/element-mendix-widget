import { frame, from, gap, grid, hide, hint, items, palette, picture, problems, row, selectable, space, stack, text, type Group, type PreviewNode, type Problem } from 'widget-shared/editor'
import type { LightboxPreviewProps } from '../typings/LightboxProps'

export function getProperties(values: LightboxPreviewProps, properties: Group[]): Group[] {
  items(properties, 'pictures', values.pictures, ['Description'], (picture) => [picture.imageAlt])
  return hide<LightboxPreviewProps>(properties, {
    address: !values.data,
    thumbnail: !values.data,
    alt: !values.data,
    caption: !values.data,
    ratio: values.ratioChoice !== 'custom',
  })
}

export function check(values: LightboxPreviewProps): Problem[] {
  return problems([
    [Boolean(values.data) && !values.address, 'address', 'Enter the address of the pictures.'],
    [values.ratioChoice === 'custom' && !/^\s*\d+(\.\d+)?\s*\/\s*\d+(\.\d+)?\s*$/.test(values.ratio), 'ratio', 'Enter the width and the height, such as 21/9.'],
  ])
}

/** What the structure mode of Studio Pro shows. */
export function getPreview(values: LightboxPreviewProps, dark: boolean): PreviewNode {
  const c = palette(dark)
  const thumbnail = (image?: object | null) =>
    picture(96, 72, `<rect width="96" height="72" rx="4" fill="${c.line}"/><circle cx="70" cy="20" r="7" fill="${c.muted}"/><path d="M0 60l28-28l22 22l14-14l32 28H0z" fill="${c.muted}"/>`, image)
  const count = Math.max(1, values.columns || 3)
  if (values.data) return from(values.data, row([thumbnail(), gap(), thumbnail(), gap(), thumbnail(), space()]))
  if (!values.pictures.length) return frame([hint(c, 'Choose a data source or add the pictures in the properties')])
  return grid(
    values.pictures.map((item) => selectable(item, stack([thumbnail(item.image), item.imageCaption && text(item.imageCaption, c.muted)], { padding: 4 }))),
    count,
  )
}
