import type { ReactElement } from 'react'
import { IResult } from '@ispa-tech/element-react'
import type { ResultContainerProps } from '../typings/ResultProps'
import './ui/Result.css'

export function Result({ class: className, style, status, title, subtitle, buttons, content }: ResultContainerProps): ReactElement {
  return (
    <IResult className={className} style={style} status={status?.value} title={title?.value} subTitle={subtitle?.value} extra={buttons}>
      {content}
    </IResult>
  )
}
