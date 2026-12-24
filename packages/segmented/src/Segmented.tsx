import type { ReactElement } from 'react'
import { ISegmented } from '@ispa-tech/element-react'
import { useFieldMessage } from 'widget-shared'
import type { SegmentedContainerProps } from '../typings/SegmentedProps'
import './ui/Segmented.css'

export function Segmented({ id, value, size }: SegmentedContainerProps): ReactElement {
  const { aria, message } = useFieldMessage(value.validation)
  const options = value.universe ?? []
  const disabled = value.readOnly || value.status === 'loading'
  return (
    <div>
      <ISegmented
        id={id}
        aria-labelledby={`${id}-label`}
        {...aria}
        size={size}
        value={value.value === undefined ? null : String(value.value)}
        // The names of the values come in the language of the user.
        options={options.map((option) => ({ value: String(option), label: value.formatter.format(option), disabled }))}
        onChange={(chosen) => value.setValue(options.find((option) => String(option) === chosen))}
      />
      {message}
    </div>
  )
}
