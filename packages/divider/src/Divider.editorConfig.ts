import { hide, type Group } from 'widget-shared/editor'
import type { DividerPreviewProps } from '../typings/DividerProps'

export function getProperties(values: DividerPreviewProps, properties: Group[]): Group[] {
  return hide<DividerPreviewProps>(properties, {
    text: values.direction === 'vertical',
    orientation: values.direction === 'vertical',
  })
}
