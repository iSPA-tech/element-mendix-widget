import type { ReactElement } from 'react'
import { IRatingSummary, IspaProvider } from '@ispa-tech/element-react'
import { language, numberOf, setNumber, texts } from 'widget-shared'
import type { RatingSummaryContainerProps } from '../typings/RatingSummaryProps'
import './ui/RatingSummary.css'

export function RatingSummary(props: RatingSummaryContainerProps): ReactElement {
  const { class: className, style, average, reviews, filter } = props
  return (
    <IspaProvider t={texts({ 'ispa.rating-summary.reviews': props.reviewsText, 'ispa.rating-summary.stars': props.starsText })}>
      <IRatingSummary
        className={className}
        style={style}
        average={numberOf(average) ?? 0}
        count={numberOf(reviews) ?? 0}
        distribution={{ 5: numberOf(props.five) ?? 0, 4: numberOf(props.four) ?? 0, 3: numberOf(props.three) ?? 0, 2: numberOf(props.two) ?? 0, 1: numberOf(props.one) ?? 0 }}
        filterable={filter !== undefined && !filter.readOnly}
        value={numberOf(filter) ?? null}
        onChange={(stars) => filter && setNumber(filter, stars)}
        locale={language(props.language?.value)}
      />
    </IspaProvider>
  )
}
