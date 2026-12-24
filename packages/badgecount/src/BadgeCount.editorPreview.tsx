import type { ReactElement } from 'react'
import { IBadgeCount } from '@ispa-tech/element-react'
import type { BadgeCountPreviewProps } from '../typings/BadgeCountProps'

export function preview({ class: className, styleObject, content: { renderer: Content }, look, moveRight, moveDown }: BadgeCountPreviewProps): ReactElement {
  return (
    <IBadgeCount className={className} style={styleObject} count={5} dot={look === 'dot'} offset={moveRight || moveDown ? [moveRight ?? 0, moveDown ?? 0] : undefined}>
      <Content caption="Widget with a count">
        <div />
      </Content>
    </IBadgeCount>
  )
}

export function getPreviewCss(): string {
  return require('./ui/BadgeCount.css')
}
