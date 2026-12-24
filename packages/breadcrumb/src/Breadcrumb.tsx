import type { ReactElement } from 'react'
import { IBreadcrumb } from '@ispa-tech/element-react'
import type { BreadcrumbContainerProps } from '../typings/BreadcrumbProps'
import './ui/Breadcrumb.css'

export function Breadcrumb({ class: className, style, pages, separator, label }: BreadcrumbContainerProps): ReactElement {
  return (
    <IBreadcrumb
      className={className}
      style={style}
      separator={separator}
      label={label?.value || undefined}
      items={pages
        .map((page, i) => ({ ...page, key: String(i) }))
        .filter(({ visible }) => visible?.value !== false)
        .map(({ key, pageText, onOpen }) => ({
          key,
          label: pageText?.value ?? '',
          // Text, not a dead link, while the action cannot run.
          onClick: onOpen?.canExecute ? () => onOpen.execute() : undefined,
        }))}
    />
  )
}
