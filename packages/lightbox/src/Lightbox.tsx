import type { ReactElement } from 'react'
import { ILightbox, IspaProvider } from '@ispa-tech/element-react'
import { texts } from 'widget-shared'
import type { LightboxContainerProps } from '../typings/LightboxProps'
import { shape } from './ratio'
import './ui/Lightbox.css'

export function Lightbox(props: LightboxContainerProps): ReactElement | null {
  const { class: className, style, data, address, thumbnail, alt, caption, pictures, columns, ratioChoice, ratio } = props
  const items = [
    ...(data?.items ?? []).map((object) => ({
      src: address?.get(object).value ?? '',
      thumb: thumbnail?.get(object).value || undefined,
      alt: alt?.get(object).value ?? '',
      caption: caption?.get(object).value || undefined,
    })),
    ...pictures.map(({ image, imageAlt, imageCaption }) => ({
      src: image.value?.uri ?? '',
      alt: imageAlt?.value || image.value?.altText || '',
      caption: imageCaption?.value || undefined,
    })),
  ].filter(({ src }) => src)
  if (!items.length) return null
  return (
    <IspaProvider
      t={texts({
        'ispa.lightbox.close': props.closeText,
        'ispa.lightbox.zoom': props.zoomText,
        'ispa.lightbox.prev': props.previousText,
        'ispa.lightbox.next': props.nextText,
        'ispa.lightbox.counter': props.counterText,
      })}
    >
      <ILightbox className={className} style={style} items={items} columns={Math.min(4, Math.max(2, columns))} ratio={shape(ratioChoice, ratio)} />
    </IspaProvider>
  )
}
