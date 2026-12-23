import type { ReactElement } from 'react'
import type { PopoverPreviewProps } from '../typings/PopoverProps'

// The panel stands below the trigger here, always open, so that widgets can be put in it.
export function preview({ class: className, styleObject, trigger, title, content }: PopoverPreviewProps): ReactElement {
  const Trigger = trigger.renderer
  const Content = content.renderer
  return (
    <div>
      <Trigger caption="Trigger">
        <div />
      </Trigger>
      <div className={`ispa-popover ${className}`} style={{ position: 'static', visibility: 'visible', width: 'auto', maxWidth: 'none', marginTop: 8, ...styleObject }}>
        {title && <div className="ispa-popover__title">{title}</div>}
        <Content caption="Content of the panel">
          <div />
        </Content>
      </div>
    </div>
  )
}

export function getPreviewCss(): string {
  return require('./ui/Popover.css')
}
