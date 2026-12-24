import { items, type Group } from 'widget-shared/editor'
import type { BreadcrumbPreviewProps } from '../typings/BreadcrumbProps'

export function getProperties(values: BreadcrumbPreviewProps, properties: Group[]): Group[] {
  items(properties, 'pages', values.pages, ['Text'], (page) => [page.pageText])
  return properties
}
