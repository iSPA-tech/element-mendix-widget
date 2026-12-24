import { Big } from 'big.js'

/** A number that Mendix gives as a Big. */
export function numberOf(source: { value?: Big } | undefined): number | undefined {
  if (source?.value === undefined) return undefined
  const value = Number(source.value)
  return Number.isFinite(value) ? value : undefined
}

/** Sets a number attribute. `null` empties it. */
export function setNumber(attribute: { setValue(value: Big | undefined): void }, value: number | null): void {
  attribute.setValue(value === null ? undefined : new Big(value))
}
