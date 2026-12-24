import type { ReactElement } from 'react'
import type { ObjectItem } from 'mendix'
import { IChipGroup } from '@ispa-tech/element-react'
import type { ChipGroupContainerProps } from '../typings/ChipGroupProps'
import './ui/ChipGroup.css'

export function ChipGroup({ name, class: className, style, data, optionText, selection, label, hideLabel, size, wrap }: ChipGroupContainerProps): ReactElement | null {
  // While the data source reloads it still has the previous items, so the pills do not blink.
  const items = data.items ?? []
  if (items.length === 0) return null
  const byId = new Map<string, ObjectItem>(items.map((item) => [String(item.id), item]))
  const multiple = selection.type === 'Multi'
  return (
    <IChipGroup
      className={className}
      style={style}
      name={name}
      label={label?.value ?? ''}
      hideLabel={hideLabel || !label?.value}
      size={size}
      wrap={wrap}
      multiple={multiple}
      options={items.map((item) => ({ value: String(item.id), label: optionText.get(item).value ?? '' }))}
      value={selection.type === 'Multi' ? selection.selection.map((item) => String(item.id)) : selection.selection ? String(selection.selection.id) : null}
      onChange={(chosen) => {
        const objects = [chosen].flat().map((id) => byId.get(String(id))).filter((item): item is ObjectItem => item !== undefined)
        if (selection.type === 'Multi') selection.setSelection(objects)
        else selection.setSelection(objects[0])
      }}
    />
  )
}
