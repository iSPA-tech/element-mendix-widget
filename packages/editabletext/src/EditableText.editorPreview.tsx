import type { ReactElement } from 'react'
import { IEditableText } from '@ispa-tech/element-react'
import type { EditableTextPreviewProps } from '../typings/EditableTextProps'

export function preview({ class: className, styleObject, value, placeholder, look, readOnly }: EditableTextPreviewProps): ReactElement {
  const text = <IEditableText className={className} style={styleObject} value={value ? `[${value}]` : placeholder || 'Text'} label="Text" as={look} readOnly={readOnly} />
  return look === 'span' ? text : <div className={look}>{text}</div>
}

export function getPreviewCss(): string {
  return require('./ui/EditableText.css')
}
