import type { ReactElement } from 'react'
import { IQrCode } from '@ispa-tech/element-react'
import type { QrCodePreviewProps } from '../typings/QrCodeProps'

export function preview({ class: className, styleObject, size, level, colour, download }: QrCodePreviewProps): ReactElement {
  return <IQrCode className={className} style={styleObject} value="https://element.ispa.io" size={size ?? 160} ecc={level} color={colour} download={download} />
}

export function getPreviewCss(): string {
  return require('./ui/QrCode.css')
}
