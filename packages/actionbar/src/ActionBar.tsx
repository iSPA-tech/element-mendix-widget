import type { ReactElement } from 'react'
import { IActionBar } from '@ispa-tech/element-react'
import type { ActionBarContainerProps } from '../typings/ActionBarProps'
import './ui/ActionBar.css'

export function ActionBar({ class: className, style, open, message, actions }: ActionBarContainerProps): ReactElement {
  return (
    <IActionBar className={className} style={style} open={open.value === true} actions={actions}>
      {message?.value ?? ''}
    </IActionBar>
  )
}
