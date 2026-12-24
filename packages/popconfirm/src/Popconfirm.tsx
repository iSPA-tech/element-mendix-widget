import type { ReactElement } from 'react'
import { IPopconfirm, type IPopconfirmProps } from '@ispa-tech/element-react'
import type { PopconfirmContainerProps } from '../typings/PopconfirmProps'
import './ui/Popconfirm.css'

export function Popconfirm({ class: className, style, trigger, question, text, danger, placement, okText, cancelText, onConfirm, onCancel }: PopconfirmContainerProps): ReactElement {
  return (
    <IPopconfirm
      className={className}
      style={style}
      title={question?.value}
      description={text?.value || undefined}
      okText={okText?.value || undefined}
      cancelText={cancelText?.value || undefined}
      danger={danger}
      okDisabled={onConfirm ? !onConfirm.canExecute : false}
      // The keys of an enumeration cannot hold a hyphen: topStart is top-start.
      placement={placement.replace(/(?=[A-Z])/, '-').toLowerCase() as IPopconfirmProps['placement']}
      // The panel closes at once: Mendix shows the progress and the errors of the action itself.
      onConfirm={() => {
        onConfirm?.execute()
      }}
      onCancel={() => {
        if (onCancel?.canExecute) onCancel.execute()
      }}
    >
      {trigger}
    </IPopconfirm>
  )
}
