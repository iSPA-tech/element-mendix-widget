import type { ReactElement } from 'react'
import { IBreadcrumb } from '@ispa-tech/element-react'
import type { BreadcrumbPreviewProps } from '../typings/BreadcrumbProps'

export function preview({ class: className, styleObject, pages, separator }: BreadcrumbPreviewProps): ReactElement {
  return (
    <IBreadcrumb
      className={className}
      style={styleObject}
      separator={separator}
      items={pages.map(({ pageText }, i) => ({ key: String(i), label: pageText || 'Page', onClick: () => {} }))}
    />
  )
}

export function getPreviewCss(): string {
  return require('./ui/Breadcrumb.css')
}
