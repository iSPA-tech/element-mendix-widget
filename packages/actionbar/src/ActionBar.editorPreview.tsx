import type { ReactElement } from 'react'
import { IActionBar } from '@ispa-tech/element-react'
import type { ActionBarPreviewProps } from '../typings/ActionBarProps'

export function preview({ class: className, styleObject, message, actions }: ActionBarPreviewProps): ReactElement {
  const Actions = actions.renderer
  return (
    <IActionBar
      open
      className={className}
      // In the page and not at the bottom of the editor.
      style={{ position: 'static', maxWidth: 'none', ...styleObject }}
      actions={
        <Actions caption="Buttons">
          <div />
        </Actions>
      }
    >
      {message}
    </IActionBar>
  )
}

export function getPreviewCss(): string {
  return require('./ui/ActionBar.css')
}
