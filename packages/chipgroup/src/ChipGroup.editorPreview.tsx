import type { ReactElement } from 'react'
import { IChipGroup } from '@ispa-tech/element-react'
import type { ChipGroupPreviewProps } from '../typings/ChipGroupProps'

export function preview({ class: className, styleObject, optionText, selection, label, hideLabel, size, wrap }: ChipGroupPreviewProps): ReactElement {
  const multiple = selection === 'Multi'
  return (
    <IChipGroup
      className={className}
      style={styleObject}
      name="preview"
      label={label || 'Name of the group'}
      hideLabel={hideLabel}
      size={size}
      wrap={wrap}
      multiple={multiple}
      options={['1', '2', '3'].map((value) => ({ value, label: optionText || `Option ${value}` }))}
      value={multiple ? ['1'] : '1'}
    />
  )
}

export function getPreviewCss(): string {
  return require('./ui/ChipGroup.css')
}
