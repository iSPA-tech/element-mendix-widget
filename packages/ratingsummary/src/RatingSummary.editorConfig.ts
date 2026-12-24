import { hide, type Group } from 'widget-shared/editor'
import type { RatingSummaryPreviewProps } from '../typings/RatingSummaryProps'

export function getProperties(values: RatingSummaryPreviewProps, properties: Group[]): Group[] {
  return hide<RatingSummaryPreviewProps>(properties, {
    onFilter: !values.filter,
  })
}
