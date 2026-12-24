import type { ReactElement } from 'react'
import { IResult } from '@ispa-tech/element-react'
import { chosen, literal } from 'widget-shared'
import type { ResultPreviewProps } from '../typings/ResultProps'

export function preview(props: ResultPreviewProps): ReactElement {
  const Buttons = props.buttons.renderer
  const Content = props.content.renderer
  return (
    <IResult
      className={props.class}
      style={props.styleObject}
      status={chosen(props.statusChoice, literal(props.status))}
      title={props.title || 'Title'}
      subTitle={props.subtitle}
      extra={
        <Buttons caption="Buttons">
          <div />
        </Buttons>
      }
    >
      <Content caption="Content">
        <div />
      </Content>
    </IResult>
  )
}

export function getPreviewCss(): string {
  return require('./ui/Result.css')
}
