import type { ReactElement } from 'react'
import { IAlert, IspaProvider } from '@ispa-tech/element-react'
import { chosen, withClass } from 'widget-shared'
import type { AlertContainerProps } from '../typings/AlertProps'
import './ui/Alert.css'

export function Alert(props: AlertContainerProps): ReactElement {
  const { class: className, style, colourChoice, variant, colourClass, title, text, content, actions, showIcon, accent, dismissible, onDismiss, dismissLabel } = props
  return (
    <IspaProvider t={(_key, fallback) => dismissLabel?.value || fallback}>
      <IAlert
        className={withClass(className, colourChoice, colourClass)}
        style={style}
        variant={chosen(colourChoice, variant?.value)}
        title={title?.value}
        action={actions}
        showIcon={showIcon}
        accent={accent}
        dismissible={dismissible}
        onDismiss={() => {
          if (onDismiss?.canExecute) onDismiss.execute()
        }}
      >
        {text?.value}
        {content && <div className={text?.value ? 'ispa-alert-content' : undefined}>{content}</div>}
      </IAlert>
    </IspaProvider>
  )
}
