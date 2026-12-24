import type { ReactElement } from 'react'
import { ISkeleton } from '@ispa-tech/element-react'
import type { SkeletonPreviewProps } from '../typings/SkeletonProps'

export function preview({ class: className, styleObject, lines, avatar, content: { renderer: Content } }: SkeletonPreviewProps): ReactElement {
  return (
    <div className={className} style={styleObject}>
      <ISkeleton lines={lines ?? 3} avatar={avatar} />
      <Content caption="Content">
        <div />
      </Content>
    </div>
  )
}

export function getPreviewCss(): string {
  return require('./ui/Skeleton.css')
}
