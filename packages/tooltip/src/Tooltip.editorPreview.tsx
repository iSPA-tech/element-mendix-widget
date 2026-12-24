import type { ReactElement } from 'react'
import type { TooltipPreviewProps } from '../typings/TooltipProps'

export function preview({ class: className, styleObject, trigger: { renderer: Trigger } }: TooltipPreviewProps): ReactElement {
  return (
    <div className={className} style={styleObject}>
      <Trigger caption="Widget with a tooltip">
        <div />
      </Trigger>
    </div>
  )
}

export function getPreviewCss(): string {
  return require('./ui/Tooltip.css')
}
