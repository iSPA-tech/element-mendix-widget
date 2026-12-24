import type { ReactElement } from 'react'
import { IStatTile } from '@ispa-tech/element-react'
import type { StatTilePreviewProps } from '../typings/StatTileProps'

export function preview(props: StatTilePreviewProps): ReactElement {
  const { class: className, styleObject, label, format, decimals, currency, compact, unit, change, previous, lowerIsBetter, status, meter, description, chart } = props
  const Chart = chart.renderer
  return (
    <IStatTile
      className={className}
      style={styleObject}
      label={label || 'Label'}
      value={format === 'percent' ? 42 : 1234}
      format={format}
      fractionDigits={decimals ?? 0}
      currency={/^[A-Z]{3}$/.test(currency) ? currency : 'VND'}
      compact={compact}
      suffix={unit}
      delta={change || previous ? 8 : null}
      reverse={lowerIsBetter}
      badge={status}
      meter={meter ? 60 : null}
      description={description}
      chart={
        <Chart caption="Chart">
          <div />
        </Chart>
      }
    />
  )
}

export function getPreviewCss(): string {
  return require('./ui/StatTile.css')
}
