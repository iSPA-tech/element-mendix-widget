import type { ReactElement } from 'react'
import { IAvatar } from '@ispa-tech/element-react'
import type { AvatarContainerProps } from '../typings/AvatarProps'
import { initials } from './initials'
import './ui/Avatar.css'

export function Avatar({ class: className, style, personName, picture, pictureUrl, size, pixels, shape }: AvatarContainerProps): ReactElement {
  const name = personName?.value ?? ''
  return (
    <IAvatar className={className} style={style} src={picture?.value?.uri || pictureUrl?.value || ''} alt={name} size={size === 'custom' ? pixels : size} shape={shape}>
      {initials(name) || undefined}
    </IAvatar>
  )
}
