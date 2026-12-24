import type { ReactElement } from 'react'
import { IStatStrip, IStatTile } from '@ispa-tech/element-react'
import { chosen, language, numberOf } from 'widget-shared'
import type { StatStripContainerProps } from '../typings/StatStripProps'
import './ui/StatStrip.css'

export function StatStrip({ class: className, style, tiles, columns, currencyChoice, currency, compact, language: wanted }: StatStripContainerProps): ReactElement {
  return (
    <IStatStrip className={className} style={style} cols={Math.min(6, Math.max(2, columns))} locale={language(wanted?.value)}>
      {tiles.map((tile, i) =>
        tile.visible?.value === false ? null : (
          <IStatTile
            key={i}
            label={tile.label?.value}
            value={numberOf(tile.value) ?? null}
            format={tile.format}
            fractionDigits={Math.max(0, tile.decimals)}
            currency={(currencyChoice === 'custom' ? currency : currencyChoice) || undefined}
            compact={compact}
            suffix={tile.unit?.value}
            delta={numberOf(tile.change) ?? null}
            previous={numberOf(tile.previous) ?? null}
            reverse={tile.lowerIsBetter}
            tone={chosen(tile.colourChoice, tile.colour?.value)}
            badge={tile.status?.value}
            description={tile.description?.value}
            loading={tile.value.status === 'loading' && tile.value.value === undefined}
            onClick={
              tile.onClick &&
              (() => {
                if (tile.onClick?.canExecute) tile.onClick.execute()
              })
            }
          />
        ),
      )}
    </IStatStrip>
  )
}
