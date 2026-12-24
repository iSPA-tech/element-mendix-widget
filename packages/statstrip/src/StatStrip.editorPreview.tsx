import type { ReactElement } from 'react'
import { IStatStrip, IStatTile } from '@ispa-tech/element-react'
import { chosen, literal } from 'widget-shared'
import type { StatStripPreviewProps } from '../typings/StatStripProps'

export function preview({ class: className, styleObject, tiles, columns, currencyChoice, currency, compact }: StatStripPreviewProps): ReactElement {
  return (
    <IStatStrip className={className} style={styleObject} cols={Math.min(6, Math.max(2, columns ?? 4))}>
      {tiles.map((tile, i) => (
        <IStatTile
          key={i}
          label={tile.label || 'Label'}
          value={tile.format === 'percent' ? 42 : 1234}
          format={tile.format}
          fractionDigits={tile.decimals ?? 0}
          currency={currencyChoice !== 'custom' ? currencyChoice : /^[A-Z]{3}$/.test(currency) ? currency : 'VND'}
          compact={compact}
          suffix={tile.unit}
          delta={tile.change || tile.previous ? 8 : null}
          reverse={tile.lowerIsBetter}
          tone={chosen(tile.colourChoice, literal(tile.colour))}
          badge={tile.status}
          description={tile.description}
        />
      ))}
    </IStatStrip>
  )
}

export function getPreviewCss(): string {
  return require('./ui/StatStrip.css')
}
