/**
 * For `getPreview` in the `editorConfig` of a widget: what the structure mode of Studio Pro draws in place of the blue bar with the name.
 * Studio Pro takes a tree of plain objects (docs.mendix.com, Configuration Module API) and runs this in an engine with ES5 only.
 */
interface Base {
  /** The share of the free width in a row; 0 for the width of the content. */
  grow?: number
}
export interface TextNode extends Base {
  type: 'Text'
  content: string
  fontSize?: number
  fontColor?: string
  bold?: boolean
  italic?: boolean
}
export interface ImageNode extends Base {
  type: 'Image'
  document: string
  property?: object
  width?: number
  height?: number
}
export interface BoxNode extends Base {
  type: 'Container' | 'RowLayout'
  children: PreviewNode[]
  borders?: boolean
  borderRadius?: number
  backgroundColor?: string
  padding?: number
  columnSize?: 'fixed' | 'grow'
}
export interface DropZoneNode extends Base {
  type: 'DropZone'
  property: object
  placeholder: string
}
export interface SelectableNode extends Base {
  type: 'Selectable'
  object: object
  child: PreviewNode
}
export interface DatasourceNode extends Base {
  type: 'Datasource'
  property: object | null
  child: PreviewNode
}
export type PreviewNode = TextNode | ImageNode | BoxNode | DropZoneNode | SelectableNode | DatasourceNode

/** The colours of Element, as `#rrggbb` because Studio Pro takes nothing else. The soft ones of the dark theme lie on its grey canvas. */
export interface Palette {
  text: string
  muted: string
  line: string
  field: string
  tones: Record<string, Tone>
}
interface Tone {
  /** A filled shape, with white text on it. */
  solid: string
  soft: string
  ink: string
}

const LIGHT: Palette = {
  text: '#0f172a',
  muted: '#64748b',
  line: '#cbd5e1',
  field: '#ffffff',
  tones: {
    neutral: { solid: '#64748b', soft: '#f1f5f9', ink: '#334155' },
    primary: { solid: '#006f83', soft: '#e3fcff', ink: '#006f83' },
    success: { solid: '#15803d', soft: '#dcfce7', ink: '#166534' },
    info: { solid: '#4f46e5', soft: '#e0e7ff', ink: '#3730a3' },
    warning: { solid: '#b45309', soft: '#fef3c7', ink: '#92400e' },
    danger: { solid: '#dc2626', soft: '#fee2e2', ink: '#991b1b' },
  },
}
const DARK: Palette = {
  text: '#dedede',
  muted: '#a4a4a4',
  line: '#5c5c5c',
  field: '#262626',
  tones: {
    neutral: { solid: '#64748b', soft: '#454545', ink: '#dedede' },
    primary: { solid: '#00859a', soft: '#24434a', ink: '#72d1e4' },
    success: { solid: '#15803d', soft: '#2c4736', ink: '#4ade80' },
    info: { solid: '#4f46e5', soft: '#3e4157', ink: '#a5b4fc' },
    warning: { solid: '#b45309', soft: '#4c422c', ink: '#fbbf24' },
    danger: { solid: '#dc2626', soft: '#4d3838', ink: '#f98080' },
  },
}
export const palette = (dark: boolean): Palette => (dark ? DARK : LIGHT)

/** `#rgb` and `#rrggbb` as `#rrggbb`, and nothing for a colour that Studio Pro cannot draw. */
export function hex(value: string): string | undefined {
  if (/^#[0-9a-f]{6}$/i.test(value)) return value
  return /^#[0-9a-f]{3}$/i.test(value) ? value.replace(/[0-9a-f]/gi, '$&$&') : undefined
}

/** The names that some components have for a tone. */
const SAME: Record<string, string> = { default: 'neutral', secondary: 'neutral', gray: 'neutral', processing: 'info', blue: 'info', error: 'danger', red: 'danger', green: 'success' }

/** The colours of a name; a name that is unknown before the app runs, such as that of an expression, is neutral. */
export const tone = (colours: Palette, name: string | undefined): Tone => colours.tones[SAME[name || ''] || name || ''] || (colours.tones.neutral as Tone)

/** A part of a preview that is left out when its condition is not met. */
type Child = PreviewNode | false | '' | null | undefined

type TextLook = Omit<TextNode, 'type' | 'content' | 'fontSize' | 'fontColor'> & { size?: number }
export const text = (content: string, colour: string, look: TextLook = {}): TextNode => ({
  type: 'Text',
  content,
  fontColor: colour,
  fontSize: look.size || 10,
  bold: Boolean(look.bold),
  italic: Boolean(look.italic),
  grow: look.grow === undefined ? 1 : look.grow,
})

/** The text of a property, or in grey what it is called while it is empty. */
export const named = (colours: Palette, content: string, other: string, look?: TextLook): TextNode => text(content || other, content ? colours.text : colours.muted, look)

/** In place of a list that has no items yet. */
export const hint = (colours: Palette, content: string): TextNode => text(content, colours.muted, { italic: true })

type BoxLook = Omit<BoxNode, 'type' | 'children' | 'columnSize'>
const box = (type: BoxNode['type'], children: Child[], look: BoxLook): BoxNode => {
  // An empty text keeps its share of a row, so what follows stays at the end.
  const parts = (children.filter(Boolean) as PreviewNode[]).map((child) => (child.type === 'Text' && !/\S/.test(child.content) ? box('Container', [], { grow: child.grow }) : child))
  const node: BoxNode = { type, children: parts, borders: Boolean(look.borders), grow: look.grow === undefined ? 1 : look.grow }
  if (look.borderRadius) node.borderRadius = look.borderRadius
  if (look.backgroundColor) node.backgroundColor = look.backgroundColor
  if (look.padding) node.padding = look.padding
  return node
}

/** One below the other. */
export const stack = (children: Child[], look: BoxLook = {}): BoxNode => box('Container', children, look)

/** Side by side, each as wide as its content and its `grow`. */
export const row = (children: Child[], look: BoxLook = {}): BoxNode => {
  const node = box('RowLayout', children, look)
  node.columnSize = 'grow'
  return node
}

/** Side by side in columns whose widths follow `grow` only. */
export const columns = (children: Child[], look: BoxLook = {}): BoxNode => {
  const node = box('RowLayout', children, look)
  node.columnSize = 'fixed'
  return node
}

/** Rows of `count` columns of the same width. */
export function grid(children: PreviewNode[], count: number): BoxNode {
  const rows: PreviewNode[] = []
  for (let i = 0; i < children.length; i += count) {
    const cells = children.slice(i, i + count)
    while (cells.length < count) cells.push(stack([]))
    rows.push(columns(cells))
  }
  return stack(rows)
}

/** Takes the free width of a row, so what follows stands at the end. */
export const space = (): BoxNode => stack([])
export const gap = (width = 8): BoxNode => stack([], { padding: width / 2, grow: 0 })
/** Text or a label in the middle of something that is `height` pixels high. */
export const beside = (height: number, child: PreviewNode): BoxNode => stack([child], { padding: Math.max(0, Math.floor((height - 16) / 2)), grow: child.grow })
export const centred = (child: PreviewNode): BoxNode => row([space(), child, space()])

/** A box around the whole widget. */
export const frame = (children: Child[], padding = 8): BoxNode => stack(children, { borders: true, borderRadius: 6, padding })

/** A thin line across the free width. */
export const rule = (grow = 1): BoxNode => stack([stack([], { borders: true })], { padding: 6, grow })

/** The place for the widgets of a property. */
export const slot = (property: object, placeholder: string): DropZoneNode => ({ type: 'DropZone', property, placeholder })

/** An item of a list, which can then be clicked and edited by itself. */
export const selectable = (object: object, child: PreviewNode): SelectableNode => ({ type: 'Selectable', object, child, grow: child.grow })

/** The widget below the name of its data source. */
export const from = (property: object | null, child: PreviewNode): DatasourceNode => ({ type: 'Datasource', property, child })

/** A drawing of `width` by `height` pixels. `property` is a picture that is drawn instead when the page has one. */
export const picture = (width: number, height: number, shapes: string, property?: object | null): ImageNode => {
  const node: ImageNode = { type: 'Image', document: `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${shapes}</svg>`, width, height, grow: 0 }
  if (property) node.property = property
  return node
}

/** Lines of 16 by 16, drawn in one colour. */
const ICONS = {
  calendar: '<path d="M3 4h10v9H3zM3 7h10M6 2.5v3M10 2.5v3"/>',
  check: '<path d="M3.5 8.5l3 3l6-7"/>',
  clock: '<circle cx="8" cy="8" r="5.5"/><path d="M8 5v3l2 1.5"/>',
  close: '<path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/>',
  copy: '<path d="M6 6h7v8H6zM10 6V2.5H3V11h3"/>',
  down: '<path d="M4.5 6.5l3.5 3.5l3.5-3.5"/>',
  download: '<path d="M8 2.5v7M5 7l3 3l3-3M3 13h10"/>',
  info: '<circle cx="8" cy="8" r="5.5"/><path d="M8 7.5v3M8 5v0.5"/>',
  pencil: '<path d="M3 13l0.7-3L10.5 3.2l2.3 2.3L6 12.3z"/>',
  right: '<path d="M6.5 4.5l3.5 3.5l-3.5 3.5"/>',
  stepper: '<path d="M5 6.5l3-3l3 3M5 9.5l3 3l3-3"/>',
  warning: '<path d="M8 2.5l6 10.5H2zM8 6.5v3M8 11v0.5"/>',
}
export const icon = (name: keyof typeof ICONS, colour: string, size = 16): ImageNode =>
  picture(size, size, `<g fill="none" stroke="${colour}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" transform="scale(${size / 16})">${ICONS[name]}</g>`)

export const dot = (colour: string, size = 8): ImageNode => picture(size, 16, `<circle cx="${size / 2}" cy="8" r="${size / 2}" fill="${colour}"/>`)

/** The icon of a status, as an alert and a result have it. */
export const statusIcon = (colours: Palette, name: string | undefined, size = 16): ImageNode => {
  const same = SAME[name || ''] || name
  return icon(same === 'success' ? 'check' : same === 'warning' || same === 'danger' ? 'warning' : 'info', tone(colours, name).ink, size)
}

const STAR = 'M8 1.5l1.9 4.2l4.6 0.5l-3.4 3.1l0.9 4.5L8 11.5l-4 2.3l0.9-4.5L1.5 6.2l4.6-0.5z'
export function stars(colours: Palette, count: number, filled: number): ImageNode {
  let shapes = ''
  for (let i = 0; i < count; i += 1) shapes += `<path transform="translate(${i * 18} 0)" d="${STAR}" fill="${i < filled ? '#f59e0b' : colours.line}"/>`
  return picture(count * 18, 16, shapes)
}

/** A person in a circle or a square. */
export const person = (colours: Palette, size: number, square = false, property?: object | null): ImageNode =>
  picture(
    size,
    size,
    `<g transform="scale(${size / 32})">${square ? `<rect width="32" height="32" rx="5" fill="${colours.line}"/>` : `<circle cx="16" cy="16" r="16" fill="${colours.line}"/>`}<circle cx="16" cy="12.5" r="5" fill="${colours.muted}"/><path d="M6.5 26a9.5 7.5 0 0 1 19 0z" fill="${colours.muted}"/></g>`,
    property,
  )

export const pill = (content: string, colour: Tone, look: { solid?: boolean; dot?: boolean; close?: boolean; radius?: number } = {}): BoxNode => {
  const ink = look.solid ? '#ffffff' : colour.ink
  // In a box of its own, so the colour does not grow with a higher neighbour.
  const label = row([gap(4), look.dot && dot(ink, 6), look.dot && gap(4), text(content, ink, { size: 9, bold: true, grow: 0 }), look.close && gap(4), look.close && icon('close', ink, 12), gap(4)], {
    backgroundColor: look.solid ? colour.solid : colour.soft,
    borderRadius: look.radius === undefined ? 10 : look.radius,
    padding: 2,
  })
  return stack([label], { grow: 0 })
}

export const button = (colours: Palette, content: string, primary = false, before?: PreviewNode): BoxNode => {
  const label = row([gap(8), before, before && gap(4), text(content, primary ? '#ffffff' : colours.text, { size: 9, bold: true, grow: 0 }), gap(8)], {
    borders: !primary,
    backgroundColor: primary ? tone(colours, 'primary').solid : colours.field,
    borderRadius: 5,
    padding: 4,
  })
  return stack([label], { grow: 0 })
}

/** An input field: what it holds, or in grey what it asks for. */
export const field = (colours: Palette, content: string, asks: string, after?: PreviewNode, before?: PreviewNode): BoxNode =>
  row([gap(4), before, before && gap(6), named(colours, content, asks), after, gap(4)], { borders: true, borderRadius: 5, backgroundColor: colours.field, padding: 4 })

/** A field for a start and an end. */
export const rangeField = (colours: Palette, start: string, startAsks: string, end: string, endAsks: string, after: PreviewNode): BoxNode =>
  row([gap(4), named(colours, shown(start), startAsks), icon('right', colours.muted), gap(4), named(colours, shown(end), endAsks), after, gap(4)], { borders: true, borderRadius: 5, backgroundColor: colours.field, padding: 4 })

/** A line whose parts are filled; the shares are from 0 to 100. */
export const bar = (colours: Palette, parts: Array<{ share: number; colour: string }>, grow = 1): BoxNode => {
  let left = 100
  const filled = parts.map(({ share, colour }) => {
    left -= share
    return stack([], { backgroundColor: colour, padding: 3, grow: share })
  })
  return stack([columns(left > 0 ? filled.concat(stack([], { backgroundColor: colours.line, padding: 3, grow: left })) : filled)], { padding: 4, grow })
}

/** The figure of a dashboard tile with what belongs to it. */
export const figure = (colours: Palette, tile: { label: string; value: string; unit: string; change: string; previous: string; status: string; description: string }, colour: string | undefined): Child[] => [
  row([named(colours, tile.label, 'Label'), tile.status && pill(tile.status, tone(colours, colour))]),
  row([text(shown(tile.value, '0'), colours.text, { size: 18, bold: true, grow: 0 }), tile.unit && beside(24, text(tile.unit, colours.muted, { grow: 0 })), space()]),
  (tile.change || tile.previous) && text(shown(tile.change || tile.previous), tone(colours, 'success').ink, { bold: true }),
  tile.description && text(tile.description, colours.muted, { size: 9 }),
]

/**
 * What a preview shows for an attribute or an expression, whose value is there only in the running app: a text or a number that is typed in, and
 * the name in square brackets for the rest, as the widgets of Mendix do.
 */
export function shown(value: string, other = ''): string {
  if (!value) return other
  const typed = /^\s*'([^']*)'\s*$/.exec(value)
  if (typed) return typed[1] || other
  if (/^\s*-?\d+(\.\d+)?\s*$/.test(value)) return value.replace(/\s/g, '')
  const path = /^\s*(?:\$\w+\/)?(?:[\w.]+\/)*(\w+)\s*$/.exec(value)
  const name = path ? (path[1] as string) : value
  return `[${name.length > 40 ? `${name.slice(0, 40)}…` : name}]`
}
