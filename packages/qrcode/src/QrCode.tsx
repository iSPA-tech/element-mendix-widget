import type { ReactElement } from 'react'
import { IQrCode, IspaProvider } from '@ispa-tech/element-react'
import { texts } from 'widget-shared'
import type { QrCodeContainerProps } from '../typings/QrCodeProps'
import './ui/QrCode.css'

export function QrCode({ class: className, style, value, label, download, size, level, colour, downloadText, tooLongText }: QrCodeContainerProps): ReactElement | null {
  if (!value.value) return null
  return (
    <IspaProvider t={texts({ 'ispa.qr-code.label': label, 'ispa.qr-code.download': downloadText, 'ispa.qr-code.error': tooLongText })}>
      <IQrCode className={className} style={style} value={value.value} size={size} ecc={level} color={colour} download={download} />
    </IspaProvider>
  )
}
