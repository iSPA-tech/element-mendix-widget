import type { ReactElement } from 'react'
import { IBadge, IspaProvider } from '@ispa-tech/element-react'
import { chosen, withClass } from 'widget-shared'
import type { BadgeContainerProps } from '../typings/BadgeProps'
import './ui/Badge.css'

export function Badge({ class: className, style, text, colourChoice, variant, colourClass, size, dot, onRemove, removeLabel }: BadgeContainerProps): ReactElement {
  return (
    <IspaProvider t={(_key, fallback) => removeLabel?.value || fallback}>
      <IBadge
        className={withClass(className, colourChoice, colourClass)}
        style={style}
        variant={chosen(colourChoice, variant?.value)}
        size={size}
        dot={dot}
        dismissible={onRemove?.canExecute === true}
        // `execute` does nothing while the action runs, so a double click removes once.
        onDismiss={() => onRemove?.execute()}
      >
        {text.value}
      </IBadge>
    </IspaProvider>
  )
}
