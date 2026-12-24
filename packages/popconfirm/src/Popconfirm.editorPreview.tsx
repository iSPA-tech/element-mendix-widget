import type { ReactElement } from 'react'
import type { PopconfirmPreviewProps } from '../typings/PopconfirmProps'

// The question stands below the trigger here, always open.
export function preview({ class: className, styleObject, trigger, question, text, danger, okText, cancelText }: PopconfirmPreviewProps): ReactElement {
  const Trigger = trigger.renderer
  const tone = danger ? 'danger' : 'primary'
  return (
    <div>
      <Trigger caption="Trigger">
        <div />
      </Trigger>
      <div
        className={`ispa-popconfirm ispa-popconfirm--${tone} ispa-popconfirm--ready ${className}`}
        style={{ position: 'static', visibility: 'visible', marginTop: 8, ...styleObject }}
      >
        <div className="ispa-popconfirm__title">{question || 'Question'}</div>
        {text && <div className="ispa-popconfirm__description">{text}</div>}
        <div className="ispa-popconfirm__actions">
          <button type="button" className="ispa-popconfirm__cancel ispa-popconfirm__cancel--ready">
            {cancelText || 'Cancel'}
          </button>
          <button type="button" className={`ispa-popconfirm__ok ispa-popconfirm__ok--${tone}`}>
            {okText || 'OK'}
          </button>
        </div>
      </div>
    </div>
  )
}

export function getPreviewCss(): string {
  return require('./ui/Popconfirm.css')
}
