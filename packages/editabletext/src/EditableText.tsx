import type { ReactElement } from 'react'
import { IEditableText, IspaProvider } from '@ispa-tech/element-react'
import { texts } from 'widget-shared'
import type { EditableTextContainerProps } from '../typings/EditableTextProps'
import './ui/EditableText.css'

export function EditableText(props: EditableTextContainerProps): ReactElement {
  const { class: className, style, value, label, placeholder, required, maxLength, look } = props
  const text = (
    <IEditableText
      className={className}
      style={style}
      value={value.value ?? ''}
      label={label?.value ?? ''}
      placeholder={placeholder?.value}
      required={required}
      maxLength={maxLength}
      as={look}
      error={value.validation}
      readOnly={value.readOnly || value.status === 'loading'}
      onSave={(next) => value.setValue(next || undefined)}
    />
  )
  return (
    <IspaProvider
      t={texts({
        'ispa.editable-text.edit': props.editText,
        'ispa.editable-text.save': props.saveText,
        'ispa.editable-text.cancel': props.cancelText,
        'ispa.editable-text.required': props.requiredText,
      })}
    >
      {/* The theme of the app has the look of a heading on the class of the same name; the field takes it over. */}
      {look === 'span' ? text : <div className={look}>{text}</div>}
    </IspaProvider>
  )
}
