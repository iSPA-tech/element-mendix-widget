import type { ReactElement } from 'react'
import { IDrawer, IspaProvider } from '@ispa-tech/element-react'
import type { DrawerContainerProps } from '../typings/DrawerProps'
import './ui/Drawer.css'

export function Drawer(props: DrawerContainerProps): ReactElement {
  const { class: className, style, open, title, content, footer, placement, size, closable, maskClosable, closeLabel, onClose } = props
  const close = () => {
    // An attribute the user may not change throws. The action can still close the drawer then.
    if (!open.readOnly) open.setValue(false)
    if (onClose?.canExecute) onClose.execute()
  }
  return (
    <IspaProvider t={(_key, fallback) => closeLabel?.value || fallback}>
      <IDrawer
        className={className}
        style={style}
        open={open.value === true}
        onClose={close}
        title={title?.value}
        footer={footer}
        placement={placement}
        width={size}
        height={size}
        closable={closable}
        maskClosable={maskClosable}
      >
        {content}
      </IDrawer>
    </IspaProvider>
  )
}
