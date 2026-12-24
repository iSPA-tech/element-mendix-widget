import type { ReactElement } from 'react'
import { IAvatarGroup, IspaProvider } from '@ispa-tech/element-react'
import { texts } from 'widget-shared'
import type { AvatarGroupContainerProps } from '../typings/AvatarGroupProps'
import './ui/AvatarGroup.css'

export function AvatarGroup({ class: className, style, data, personName, pictureUrl, max, size, groupLabel, moreText }: AvatarGroupContainerProps): ReactElement | null {
  // While the data source reloads it still has the previous items, so the pictures do not blink.
  const items = data.items ?? []
  if (items.length === 0) return null
  return (
    <IspaProvider t={texts({ 'ispa.avatar-group.label': groupLabel, 'ispa.avatar-group.more': moreText })}>
      <IAvatarGroup
        className={className}
        style={style}
        max={max}
        size={size}
        items={items.map((item) => ({ name: personName.get(item).value ?? '', src: pictureUrl?.get(item).value || undefined }))}
      />
    </IspaProvider>
  )
}
