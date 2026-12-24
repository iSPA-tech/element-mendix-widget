import type { ReactElement } from 'react'
import { ISkeleton, IspaProvider } from '@ispa-tech/element-react'
import type { SkeletonContainerProps } from '../typings/SkeletonProps'
import './ui/Skeleton.css'

export function Skeleton({ class: className, style, loading, content, lines, avatar, loadingText }: SkeletonContainerProps): ReactElement {
  if (loading?.value === false) return <div className={className} style={style}>{content}</div>
  return (
    <IspaProvider t={(_key, fallback) => loadingText?.value || fallback}>
      <ISkeleton className={className} style={style} lines={lines} avatar={avatar} />
    </IspaProvider>
  )
}
