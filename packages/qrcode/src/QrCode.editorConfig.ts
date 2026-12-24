import { hide, type Group } from 'widget-shared/editor'
import type { QrCodePreviewProps } from '../typings/QrCodeProps'

export function getProperties(values: QrCodePreviewProps, properties: Group[]): Group[] {
  return hide<QrCodePreviewProps>(properties, {
    downloadText: !values.download,
  })
}
