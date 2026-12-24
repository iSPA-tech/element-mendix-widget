import type { ReactElement } from 'react'
import { IAvatarGroup } from '@ispa-tech/element-react'
import type { AvatarGroupPreviewProps } from '../typings/AvatarGroupProps'

export function preview({ class: className, styleObject, max, size }: AvatarGroupPreviewProps): ReactElement {
  const items = ['A', 'B', 'C', 'D', 'E', 'F'].map((name) => ({ name }))
  return <IAvatarGroup className={className} style={styleObject} items={items} max={max ?? 4} size={size} />
}

export function getPreviewCss(): string {
  return require('./ui/AvatarGroup.css')
}
