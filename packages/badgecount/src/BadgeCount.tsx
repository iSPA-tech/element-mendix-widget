import type { ReactElement } from 'react'
import { IBadgeCount } from '@ispa-tech/element-react'
import { numberOf } from 'widget-shared'
import type { BadgeCountContainerProps } from '../typings/BadgeCountProps'
import './ui/BadgeCount.css'

export function BadgeCount({ class: className, style, content, count, look, maximum, showZero, moveRight, moveDown, label }: BadgeCountContainerProps): ReactElement {
  const number = numberOf(count) ?? 0
  return (
    <IBadgeCount
      className={className}
      style={style}
      count={look === 'number' ? number : null}
      dot={look === 'dot' && number > 0}
      overflowCount={maximum}
      showZero={showZero}
      offset={moveRight || moveDown ? [moveRight, moveDown] : undefined}
      label={label?.value?.replace('[count]', String(number)) || undefined}
    >
      {content}
    </IBadgeCount>
  )
}
