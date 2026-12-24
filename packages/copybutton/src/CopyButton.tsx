import type { ReactElement } from 'react'
import { ICopyButton } from '@ispa-tech/element-react'
import type { CopyButtonContainerProps } from '../typings/CopyButtonProps'
import './ui/CopyButton.css'

export function CopyButton({ class: className, style, tabIndex, value, size, copyText, copiedText, failedText, onCopy }: CopyButtonContainerProps): ReactElement {
  return (
    <ICopyButton
      className={className}
      style={style}
      tabIndex={tabIndex}
      value={value.value ?? ''}
      disabled={!value.value}
      size={size}
      label={copyText?.value}
      copiedLabel={copiedText?.value}
      failedLabel={failedText?.value}
      onCopy={() => {
        if (onCopy?.canExecute) onCopy.execute()
      }}
    />
  )
}
