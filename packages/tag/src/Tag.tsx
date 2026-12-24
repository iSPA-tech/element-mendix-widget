import type { ReactElement } from 'react'
import { ITag, IspaProvider } from '@ispa-tech/element-react'
import { texts } from 'widget-shared'
import type { TagContainerProps } from '../typings/TagProps'
import './ui/Tag.css'

export function Tag({ class: className, style, text, colour, bordered, removeText, onRemove }: TagContainerProps): ReactElement {
  return (
    <IspaProvider t={texts({ 'ispa.tag.close': removeText })}>
      <ITag
        className={className}
        style={style}
        color={colour?.value}
        bordered={bordered}
        closable={onRemove?.canExecute === true}
        // `execute` does nothing while the action runs, so a double click removes once.
        onClose={() => onRemove?.execute()}
      >
        {text?.value}
      </ITag>
    </IspaProvider>
  )
}
