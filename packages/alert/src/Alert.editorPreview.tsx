import type { ReactElement } from 'react'
import { IAlert } from '@ispa-tech/element-react'
import type { AlertPreviewProps } from '../typings/AlertProps'

// An expression arrives as typed. A plain text ('success') can be shown; anything else is only known in the running app.
const literal = (expression: string): string | undefined => /^\s*'([^']*)'\s*$/.exec(expression)?.[1]

export function preview(props: AlertPreviewProps): ReactElement {
  const Content = props.content.renderer
  const Actions = props.actions.renderer
  return (
    <IAlert
      className={props.class}
      style={props.styleObject}
      variant={literal(props.variant)}
      title={props.title || undefined}
      action={
        <Actions caption="Buttons">
          <div />
        </Actions>
      }
      showIcon={props.showIcon}
      accent={props.accent}
      dismissible={props.dismissible}
    >
      {props.text}
      <Content caption="Content">
        <div />
      </Content>
    </IAlert>
  )
}

export function getPreviewCss(): string {
  return require('./ui/Alert.css')
}
