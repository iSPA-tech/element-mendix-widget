import type { ReactElement } from 'react'
import { ITooltip, type ITooltipProps } from '@ispa-tech/element-react'
import type { TooltipContainerProps } from '../typings/TooltipProps'
import './ui/Tooltip.css'

export function Tooltip({ class: className, style, trigger, text, placement }: TooltipContainerProps): ReactElement {
  return (
    <ITooltip
      className={className}
      style={style}
      title={text?.value}
      // The keys of an enumeration cannot hold a hyphen: topStart is top-start.
      placement={placement.replace(/(?=[A-Z])/, '-').toLowerCase() as ITooltipProps['placement']}
    >
      {trigger}
    </ITooltip>
  )
}
