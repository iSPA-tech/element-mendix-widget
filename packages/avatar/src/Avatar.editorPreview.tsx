import type { ReactElement } from 'react'
import { IAvatar } from '@ispa-tech/element-react'
import type { AvatarPreviewProps } from '../typings/AvatarProps'

export function preview({ class: className, styleObject, picture, size, pixels, shape }: AvatarPreviewProps): ReactElement {
  return <IAvatar className={className} style={styleObject} src={picture?.type === 'static' ? picture.imageUrl : ''} size={size === 'custom' ? (pixels ?? 64) : size} shape={shape} />
}

export function getPreviewCss(): string {
  return require('./ui/Avatar.css')
}
