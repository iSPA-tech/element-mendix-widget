import type { ReactElement } from 'react'
import { IAlert } from '@ispa-tech/element-react'
import { chosen, literal, withClass } from 'widget-shared'
import type { AlertPreviewProps } from '../typings/AlertProps'

export function preview(props: AlertPreviewProps): ReactElement {
  const Content = props.content.renderer
  const Actions = props.actions.renderer
  return (
    <IAlert
      className={withClass(props.class, props.colourChoice, props.colourClass)}
      style={props.styleObject}
      variant={chosen(props.colourChoice, literal(props.variant))}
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
