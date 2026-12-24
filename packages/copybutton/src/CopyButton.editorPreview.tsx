import type { ReactElement } from 'react'
import { ICopyButton } from '@ispa-tech/element-react'
import type { CopyButtonPreviewProps } from '../typings/CopyButtonProps'

export function preview({ class: className, styleObject, size, copyText }: CopyButtonPreviewProps): ReactElement {
  return <ICopyButton className={className} style={styleObject} value="x" size={size} label={copyText} />
}

export function getPreviewCss(): string {
  return require('./ui/CopyButton.css')
}
