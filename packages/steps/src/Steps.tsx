import type { ReactElement } from 'react'
import { ISteps, IspaProvider } from '@ispa-tech/element-react'
import type { StepsContainerProps } from '../typings/StepsProps'
import './ui/Steps.css'

const STATUSES = ['wait', 'process', 'finish', 'error']

export function Steps(props: StepsContainerProps): ReactElement | null {
  const { class: className, style, data, stepTitle, stepSubtitle, stepDescription, stepStatusChoice, stepStatus, current, size, finishText, errorText } = props
  // While the data source reloads it still has the previous items, so the steps do not blink.
  const items = data.items ?? []
  if (items.length === 0) return null
  const texts: Record<string, string | undefined> = { 'ispa.steps.finish': finishText?.value, 'ispa.steps.error': errorText?.value }
  return (
    <IspaProvider t={(key, fallback) => texts[key] || fallback}>
      <ISteps
        className={className}
        style={style}
        size={size}
        current={Number(current?.value ?? 1) - 1}
        items={items.map((item) => {
          const status = stepStatusChoice === 'expression' ? stepStatus?.get(item).value : undefined
          return {
            key: item.id,
            title: stepTitle?.get(item).value,
            subTitle: stepSubtitle?.get(item).value,
            description: stepDescription?.get(item).value,
            status: status && STATUSES.includes(status) ? status : undefined,
          }
        })}
      />
    </IspaProvider>
  )
}
