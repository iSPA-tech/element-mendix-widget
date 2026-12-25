import { globSync, readFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { hex, shown, type PreviewNode } from '../src/structure'

/**
 * The structure mode of every widget, with the values that Studio Pro gives for a widget that has just been put on a page, and with every
 * choice and every text filled in. Studio Pro shows the blue bar for a preview that fails, without a word.
 */
type Values = Record<string, unknown>
type Preview = (values: Values, dark: boolean) => PreviewNode
const modules = import.meta.glob<{ getPreview: Preview }>('../../packages/*/src/*.editorConfig.ts', { eager: true })
const root = join(import.meta.dirname, '../../packages')
const widgets = globSync('*/src/*.xml', { cwd: root, exclude: ['**/package.xml'] }).map((file) => {
  const name = basename(file, '.xml')
  const xml = new DOMParser().parseFromString(readFileSync(join(root, file), 'utf8'), 'text/xml')
  return { name, file, xml, preview: modules[`../../packages/${dirname(file)}/${name}.editorConfig.ts`]?.getPreview as Preview }
})

const children = (parent: Element, name: string) => Array.from(parent.children).filter((child) => child.localName === name)
const properties = (parent: Element): Element[] => Array.from(parent.children).flatMap((child) => (child.localName === 'propertyGroup' ? properties(child) : child.localName === 'property' ? [child] : []))
const options = (property: Element) => Array.from(property.getElementsByTagName('enumerationValue')).map((value) => value.getAttribute('key') as string)

/** `pick` is the number of the choice in each list. */
function value(property: Element, full: boolean, pick: number): unknown {
  const start = property.getAttribute('defaultValue') ?? ''
  const key = property.getAttribute('key') as string
  switch (property.getAttribute('type')) {
    case 'boolean':
      return full ? pick % 2 === 0 : start === 'true'
    case 'integer':
      return full ? [0, 1, 7, 500][pick % 4] : start === '' ? null : Number(start)
    case 'enumeration':
      return full ? options(property)[pick % options(property).length] : start
    case 'selection':
      return ['None', 'Single', 'Multi'][full ? pick % 3 : 0]
    case 'textTemplate':
      return full ? `Text of ${key}` : (property.getElementsByTagName('translation')[0]?.textContent ?? '')
    case 'expression':
      return full ? ["'success'", '$currentObject/Module.Object_Owner/Module.Owner/Name', '42', 'if $currentObject/Total > 10 then 1 else 0'][pick % 4] : start
    case 'attribute':
      return full ? 'Name' : ''
    case 'widgets':
      return { widgetCount: full ? 1 : 0, key }
    case 'image':
      return full ? { type: 'static', imageUrl: 'picture.png' } : null
    case 'action':
    case 'datasource':
      return full ? { type: 'database' } : null
    case 'object': {
      const list = children(property, 'properties')[0] as Element
      return full ? [values(list, true, pick), values(list, true, pick + 1), values(list, false, 0)] : []
    }
    default:
      return ''
  }
}
const values = (parent: Element, full: boolean, pick: number): Values => Object.fromEntries(properties(parent).map((property) => [property.getAttribute('key') as string, value(property, full, pick)]))

const KEYS: Record<string, string[]> = {
  Text: ['content', 'fontSize', 'fontColor', 'bold', 'italic'],
  Image: ['document', 'property', 'width', 'height'],
  Container: ['children', 'borders', 'borderRadius', 'backgroundColor', 'padding'],
  RowLayout: ['children', 'borders', 'borderRadius', 'backgroundColor', 'padding', 'columnSize'],
  DropZone: ['property', 'placeholder'],
  Selectable: ['object', 'child'],
  Datasource: ['property', 'child'],
}
const WHOLE = ['fontSize', 'width', 'height', 'borderRadius', 'padding']

/** Every element below and with `node`, after a look at its keys and the kinds of value that Studio Pro takes. */
function all(node: PreviewNode): PreviewNode[] {
  const { type, grow, ...rest } = node as unknown as Values & { type: string }
  expect(Object.keys(KEYS)).toContain(type)
  Object.entries(rest).forEach(([key, entry]) => {
    expect(KEYS[type], type).toContain(key)
    if (WHOLE.includes(key) && entry !== undefined) expect(Number.isInteger(entry), `${type}.${key} is ${String(entry)}`).toBe(true)
    if (key === 'fontColor' || key === 'backgroundColor') expect(entry).toMatch(/^#[0-9a-f]{6}$/i)
    if (key === 'content' || key === 'placeholder') expect(entry).toMatch(/\S/)
  })
  if (grow !== undefined) expect(grow).toBeGreaterThanOrEqual(0)
  if (node.type === 'Image') expect(new DOMParser().parseFromString(node.document, 'text/xml').getElementsByTagName('parsererror').length, node.document).toBe(0)
  const below = 'children' in node ? node.children : 'child' in node ? [node.child] : []
  return [node, ...below.flatMap(all)]
}

it('covers every widget', () => {
  expect(widgets.length).toBeGreaterThan(40)
  expect(widgets.filter(({ preview }) => !preview).map(({ name }) => name)).toEqual([])
})

describe.each(widgets)('$name', ({ name, file, xml, preview }) => {
  const top = children(xml.documentElement, 'properties')[0] as Element

  it.each([false, true])('shows a new widget and every choice, dark %s', (dark) => {
    expect(all(preview(values(top, false, 0), dark)).length).toBeGreaterThan(1)
    for (let pick = 0; pick < 24; pick += 1) expect(all(preview(values(top, true, pick), dark)).length).toBeGreaterThan(1)
  })

  it('has a place for all its widgets, its data source and the items of its lists', () => {
    const given = values(top, true, 0)
    const nodes = all(preview(given, false))
    const places = nodes.flatMap((node) => (node.type === 'DropZone' ? [(node.property as { key: string }).key] : []))
    const items = nodes.flatMap((node) => (node.type === 'Selectable' ? [node.object] : []))
    for (const property of properties(top)) {
      const key = property.getAttribute('key') as string
      if (property.getAttribute('type') === 'widgets') expect(places, key).toContain(key)
      if (property.getAttribute('type') === 'datasource') expect(nodes.some((node) => node.type === 'Datasource' && node.property === given[key])).toBe(true)
      if (property.getAttribute('type') !== 'object') continue
      const list = given[key] as Values[]
      const shownWith = name === 'Lightbox' ? all(preview({ ...given, data: null }, false)).flatMap((node) => (node.type === 'Selectable' ? [node.object] : [])) : items
      list.forEach((item) => expect(shownWith).toContain(item))
      const inside = properties(children(property, 'properties')[0] as Element).filter((entry) => entry.getAttribute('type') === 'widgets')
      inside.forEach((entry) => expect(places.filter((place) => place === entry.getAttribute('key')).length).toBe(list.length))
    }
  })

  it('has its pictures for the toolbox', () => {
    for (const [kind, width, height] of [['icon', 64, 64], ['tile', 256, 192]] as const) {
      for (const theme of ['', '.dark']) {
        const png = readFileSync(join(root, dirname(file), `${name}.${kind}${theme}.png`))
        expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([width, height])
      }
    }
  })
})

it('shows what is typed in, and names the rest', () => {
  expect(["'Paid'", "''", ' 42 ', '$currentObject/Name', '$Order/Shop.Order_Customer/Shop.Customer/Name', 'Name', 'length($a) + 1', ''].map((entry) => shown(entry, 'other'))).toEqual([
    'Paid',
    'other',
    '42',
    '[Name]',
    '[Name]',
    '[Name]',
    '[length($a) + 1]',
    'other',
  ])
  expect(['#1e3a8a', '#fA0', 'rgb(1, 2, 3)'].map(hex)).toEqual(['#1e3a8a', '#ffAA00', undefined])
})
