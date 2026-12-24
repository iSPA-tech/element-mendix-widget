import { hide, type Group } from 'widget-shared/editor'
import type { EditableTextPreviewProps } from '../typings/EditableTextProps'

export function getProperties(values: EditableTextPreviewProps, properties: Group[]): Group[] {
  return hide<EditableTextPreviewProps>(properties, {
    requiredText: !values.required,
  })
}
