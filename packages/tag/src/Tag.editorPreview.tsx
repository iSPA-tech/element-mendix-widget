import type { ReactElement } from 'react'
import { ITag } from '@ispa-tech/element-react'
import type { TagPreviewProps } from '../typings/TagProps'

export function preview({ class: className, styleObject, text, colour, bordered, onRemove }: TagPreviewProps): ReactElement {
  return (
    <ITag className={className} style={styleObject} color={/^'(.+)'$/.exec(colour)?.[1]} bordered={bordered} closable={onRemove !== null}>
      {text || 'Tag'}
    </ITag>
  )
}

export function getPreviewCss(): string {
  return require('./ui/Tag.css')
}
