import type { ReactElement } from 'react'
import { IEmpty } from '@ispa-tech/element-react'
import type { EmptyContainerProps } from '../typings/EmptyProps'
import './ui/Empty.css'

export function Empty({ class: className, style, title, description, buttons, simple }: EmptyContainerProps): ReactElement {
  return <IEmpty className={className} style={style} title={title?.value} description={description?.value} action={buttons} simple={simple} />
}
