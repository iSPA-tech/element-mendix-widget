import type { ReactElement } from 'react'
import { IPopover, type IPopoverProps } from '@ispa-tech/element-react'
import type { PopoverContainerProps } from '../typings/PopoverProps'
import './ui/Popover.css'

export function Popover({ class: className, style, trigger, title, content, openOn, placement }: PopoverContainerProps): ReactElement {
  return (
    <IPopover
      className={className}
      style={style}
      title={title?.value}
      content={content}
      trigger={openOn === 'hover' ? ['hover', 'focus'] : 'click'}
      // The keys of an enumeration cannot hold a hyphen: topStart is top-start.
      placement={placement.replace(/(?=[A-Z])/, '-').toLowerCase() as IPopoverProps['placement']}
    >
      {trigger}
    </IPopover>
  )
}
