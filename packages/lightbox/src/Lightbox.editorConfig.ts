import { hide, items, problems, type Group, type Problem } from 'widget-shared/editor'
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
