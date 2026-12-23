import type { ReactElement } from 'react'
import { ISteps } from '@ispa-tech/element-react'
import type { StepsPreviewProps } from '../typings/StepsProps'

export function preview(props: StepsPreviewProps): ReactElement {
  const item = { title: props.stepTitle || 'Title', subTitle: props.stepSubtitle, description: props.stepDescription }
  return <ISteps className={props.class} style={props.styleObject} size={props.size} current={1} items={[item, item, item]} />
}

export function getPreviewCss(): string {
  return require('./ui/Steps.css')
}
