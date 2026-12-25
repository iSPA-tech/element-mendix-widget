/**
 * For the `editorConfig` of a widget: which properties the dialog of Studio Pro shows, and what is missing. Studio Pro runs it in an engine
 * with ES5 only, so no newer methods of arrays, objects or texts here.
 */
export { chosen, literal } from './choice.js'
export * from './structure.js'

type Conditions<Values> = Partial<Record<keyof Values & string, boolean>>
interface Property {
  key: string
  objectHeaders?: string[]
  objects?: Array<{ properties: Group[]; captions?: string[] }>
}
export interface Group {
  propertyGroups?: Group[]
  properties?: Property[]
}
export interface Problem {
  property: string
  message: string
}

/** The dialog without the properties whose condition is true, and without a group that has nothing left. */
export function hide<Values>(groups: Group[], conditions: Conditions<Values>): Group[] {
  return groups.filter((group) => {
    const before = (group.properties || []).length + (group.propertyGroups || []).length
    if (group.propertyGroups) group.propertyGroups = hide(group.propertyGroups, conditions)
    if (group.properties) group.properties = group.properties.filter(({ key }) => !(conditions as Record<string, boolean>)[key])
    return before === 0 || (group.properties || []).length + (group.propertyGroups || []).length > 0
  })
}

function find(groups: Group[], key: string): Property | undefined {
  let found: Property | undefined
  groups.forEach((group) => {
    ;(group.properties || []).forEach((property) => {
      if (property.key === key) found = property
    })
    found = found || find(group.propertyGroups || [], key)
  })
  return found
}

/** The list of a property with several items: a column for each header, and for each item what it shows and which properties it leaves out. */
export function items<Item>(groups: Group[], key: string, values: Item[], headers: string[], captions: (item: Item) => string[], conditions?: (item: Item) => Conditions<Item>): void {
  const list = find(groups, key)
  if (!list) return
  list.objectHeaders = headers
  ;(list.objects || []).forEach((object, i) => {
    const item = values[i]
    if (item === undefined) return
    object.captions = captions(item)
    if (conditions) object.properties = hide(object.properties, conditions(item))
  })
}

/** The problems whose condition is true, for the list of errors of Studio Pro. */
export const problems = (list: Array<[wrong: boolean, property: string, message: string]>): Problem[] =>
  list.filter(([wrong]) => wrong).map(([, property, message]) => ({ property, message }))

/** `#rgb`, `#rrggbb` or `rgb(r, g, b)`: what a component takes as a colour of its own. */
export const isColour = (value: string): boolean => /^(#([0-9a-f]{3}|[0-9a-f]{6})|rgb\([\d\s,]+\))$/i.test(value)
