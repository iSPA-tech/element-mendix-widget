import type { ReactElement } from 'react'
import { ILightbox } from '@ispa-tech/element-react'
import type { LightboxPreviewProps } from '../typings/LightboxProps'
import { shape } from './ratio'

const PICTURE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 30"><rect width="40" height="30" fill="#cbd5e1"/><circle cx="12" cy="10" r="3" fill="#f8fafc"/><path d="M4 26l10-11 7 7 5-5 10 9z" fill="#94a3b8"/></svg>')}`

export function preview({ class: className, styleObject, columns, ratioChoice, ratio }: LightboxPreviewProps): ReactElement {
  const count = Math.min(4, Math.max(2, columns ?? 3))
  return <ILightbox className={className} style={styleObject} items={Array.from({ length: count }, () => ({ src: PICTURE, alt: '' }))} columns={count} ratio={shape(ratioChoice, ratio)} />
}

export function getPreviewCss(): string {
  return require('./ui/Lightbox.css')
}
