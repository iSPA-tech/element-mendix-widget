/**
 * Draws the pictures of the widgets for the toolbox of Studio Pro and writes them beside the source of each widget: `icon` (64×64) for the list
 * and `tile` (256×192) for the tiles, each for the light and the dark theme. The widget tools copy them into the .mpk by their names.
 *
 * One drawing serves both: a field of 64×48 with grey lines for the frame and blue for what the widget is about, as in the toolbox of Mendix.
 * The icon has thicker lines, so a drawing leaves small parts out there (`small`).
 *
 * Usage: pnpm pictures
 */
import { globSync, writeFileSync } from 'node:fs'
import { basename, dirname } from 'node:path'
import { Resvg } from '@resvg/resvg-js'

const THEMES = { '': { grey: '#535965', blue: '#146ff4' }, '.dark': { grey: '#a4a4a4', blue: '#579bf9' } }

const line = (x1, y1, x2, y2 = y1) => `<path d="M${x1} ${y1}L${x2} ${y2}"/>`
const path = (d) => `<path d="${d}"/>`
const box = (x, y, width, height, r = 3) => `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${r}"/>`
const disc = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`
const down = (x, y, w = 3) => path(`M${x - w} ${y - w / 2}l${w} ${w}l${w} ${-w}`)
const up = (x, y, w = 3) => path(`M${x - w} ${y + w / 2}l${w} ${-w}l${w} ${w}`)
const right = (x, y, w = 3) => path(`M${x - w / 2} ${y - w}l${w} ${w}l${-w} ${w}`)
const left = (x, y, w = 3) => path(`M${x + w / 2} ${y - w}l${-w} ${w}l${w} ${w}`)
const star = (x, y, r) => {
  const points = Array.from({ length: 10 }, (_, i) => {
    const angle = (Math.PI / 5) * i - Math.PI / 2
    const at = i % 2 ? r * 0.45 : r
    return `${(x + at * Math.cos(angle)).toFixed(2)} ${(y + at * Math.sin(angle)).toFixed(2)}`
  })
  return path(`M${points.join('L')}Z`)
}

/** What each widget looks like: `g` and `b` are lines in grey and blue, `gf` and `bf` are filled shapes. */
const DRAWINGS = {
  ActionBar: ({ g, b, bf, small }) => g(box(4, 4, 56, 40), line(4, 31, 60)) + (small ? '' : g(line(11, 37.5, 27))) + bf(box(small ? 34 : 41, 35, small ? 20 : 13, 5, 1.5)) + b(),
  Alert: ({ g, b }) => g(box(4, 10, 56, 28), line(28, 20, 52), line(28, 28, 44)) + b(disc(16, 24, 5.5), line(16, 24, 16, 26.2), line(16, 21.4, 16, 21.5)),
  AttentionStrip: ({ g, b, bf, small }) => [10, 24, 38].map((y, i) => bf(disc(8, y, small ? 4 : 3.2)) + g(line(18, y, i === 1 ? 34 : 38)) + b(box(47, y - 4, 13, 8, 2))).join(''),
  Avatar: ({ g, b }) => g(disc(32, 24, 20)) + b(disc(32, 18, 6), path('M20.5 35.5a11.5 9 0 0 1 23 0')),
  AvatarGroup: ({ g, b }) => g(path('M25 14.25A12 12 0 1 0 25 33.75'), path('M39 14.25A12 12 0 1 0 39 33.75')) + b(disc(47, 24, 12), line(42, 24, 52), line(47, 19, 47, 29)),
  Badge: ({ g, bf }) => g(box(7, 13, 50, 22, 11), line(29, 24, 47)) + bf(disc(19, 24, 3.6)),
  BadgeCount: ({ g, bf }) => g(path('M35 11H15a4 4 0 0 0-4 4v24a4 4 0 0 0 4 4h24a4 4 0 0 0 4-4V25')) + bf(disc(45, 13, 8.5)),
  Breadcrumb: ({ g, b }) => g(path('M4 23.5l7-6.5l7 6.5M6.5 22v9h9v-9'), right(24.5, 24), line(31, 24, 39), right(45.5, 24)) + b(line(52, 24, 60)),
  Card: ({ g, b }) => g(box(6, 4, 52, 40), line(6, 16, 58), line(14, 25.5, 50), line(14, 34.5, 38)) + b(line(14, 10, 32)),
  ChipGroup: ({ g, bf }) => bf(box(4, 8, 25, 13, 6.5)) + g(box(35, 8, 25, 13, 6.5), box(4, 27, 31, 13, 6.5), box(41, 27, 19, 13, 6.5)),
  Collapse: ({ g, b, small }) => g(box(5, 4, 54, 40), line(5, 15, 59), line(5, 26, 59)) + (small ? '' : g(line(12, 35, 44))) + b(line(12, 9.5, 28), line(12, 20.5, 32), down(50, 9.5, 2.6), up(50, 20.5, 2.6)),
  CopyButton: ({ g, b }) => g(path('M20 33h-1a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h17a3 3 0 0 1 3 3v2')) + b(box(26, 15, 23, 28)),
  Countdown: ({ g, b, gf, small }) =>
    g(box(3, 11, 16, 26, 2.5), box(24, 11, 16, 26, 2.5), line(3, 24, 19), line(24, 24, 40)) +
    (small ? '' : gf(disc(21.5, 20, 0.9), disc(21.5, 28, 0.9), disc(42.5, 20, 0.9), disc(42.5, 28, 0.9))) +
    b(box(45, 11, 16, 26, 2.5), line(45, 24, 61)),
  DatePicker: ({ g, gf, bf, small }) =>
    g(box(10, 7, 44, 37), line(10, 17.5, 54), line(21, 3.5, 21, 10), line(43, 3.5, 43, 10)) +
    (small ? '' : gf(...[19, 28, 37, 46].map((x) => disc(x, 25, 1.5)), ...[19, 28, 46].map((x) => disc(x, 35, 1.5)))) +
    bf(box(small ? 34 : 33, small ? 26 : 31, small ? 11 : 8, small ? 11 : 8, 2)),
  Descriptions: ({ g, b }) => [9, 24, 39].map((y, i) => b(line(5, y, 19)) + g(line(28, y, [59, 48, 54][i]))).join(''),
  Divider: ({ g, b }) => g(line(12, 9, 52), line(12, 39, 52)) + b(line(4, 24, 60)),
  Drawer: ({ g, b, small }) => g(path('M35 43H7a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h28')) + (small ? '' : g(line(11, 14, 27), line(11, 22, 23))) + b(box(35, 5, 25, 38), line(42, 14, 53), line(42, 22, 49)),
  EditableText: ({ g, b }) => g(line(4, 26, 30), line(4, 41, 60)) + b(path('M38 32l1.8-8.2L53.6 10a2.6 2.6 0 0 1 3.7 0l2.7 2.7a2.6 2.6 0 0 1 0 3.7L46.2 30.2Z')),
  Empty: ({ g, b }) => g(path('M6 26V39a3 3 0 0 0 3 3h46a3 3 0 0 0 3-3V26L50.5 9.5a3 3 0 0 0-2.7-1.7H16.2a3 3 0 0 0-2.7 1.7Z')) + b(path('M6 26h15l4 7h14l4-7h15')),
  InputNumber: ({ g, b }) => g(box(4, 11, 56, 26), line(42, 11, 42, 37), path('M12 20l3.5-2.8V31'), path('M22 20.7a3.9 3.9 0 0 1 7.8 0c0 3.9-7.8 5.4-7.8 10.3h7.8')) + b(up(51, 18.5, 3.2), down(51, 29.5, 3.2)),
  Lightbox: ({ g, b, small }) =>
    b(box(14, 4, 36, small ? 40 : 28), path(small ? 'M14 36l11-12l9 9l6-6l10 9' : 'M14 27l10-11l9 9l6-6l11 9'), disc(41, small ? 14 : 11.5, small ? 3 : 2.4)) +
    g(left(6, small ? 24 : 18), right(58, small ? 24 : 18)) +
    (small ? '' : g(box(14, 37, 9.5, 7, 1.5), box(27.25, 37, 9.5, 7, 1.5), box(40.5, 37, 9.5, 7, 1.5))),
  Popconfirm: ({ g, b, bf, small }) =>
    g(path('M27 34H9a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h46a3 3 0 0 1 3 3v25a3 3 0 0 1-3 3H37l-5 6Z')) +
    b(path(small ? 'M27.5 13a4.5 4.5 0 1 1 6.5 4.2c-1.5.8-2 1.6-2 3.3M32 26.3v.1' : 'M13.8 11.5a3.2 3.2 0 1 1 4.6 3c-1 .6-1.4 1.2-1.4 2.3M17 20.3v.1')) +
    (small ? '' : g(line(26, 11, 50), line(26, 17, 40), box(28, 24, 11, 5.5, 1.5)) + bf(box(42, 23.5, 11, 6.5, 1.5))),
  Popover: ({ g, b, small }) =>
    b(path('M27 31H9a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h46a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H37l-5 5Z')) + g(line(14, 12, small ? 34 : 30), line(14, 21, small ? 48 : 50)) + (small ? g(line(24, 43, 40)) : g(box(21, 39, 22, 7, 2))),
  Progress: ({ g, bf }) => g(box(4, 17, 56, 14, 7)) + bf(box(8, 21, 30, 6, 3)),
  QrCode: ({ g, gf, bf }) =>
    g(box(13, 5, 14, 14, 2), box(37, 5, 14, 14, 2), box(13, 29, 14, 14, 2)) + gf(box(18, 10, 4, 4, 0.5), box(42, 10, 4, 4, 0.5), box(18, 34, 4, 4, 0.5)) + bf(box(36, 28, 6, 6, 1), box(46, 28, 6, 6, 1), box(41, 33, 6, 6, 1), box(36, 38, 6, 6, 1), box(46, 38, 6, 6, 1)),
  RangePicker: ({ g, gf, b, bf, small }) =>
    g(box(10, 7, 44, 37), line(10, 17.5, 54), line(21, 3.5, 21, 10), line(43, 3.5, 43, 10)) +
    b(line(20, small ? 31 : 27, 44)) + bf(disc(20, small ? 31 : 27, small ? 5 : 3.8), disc(44, small ? 31 : 27, small ? 5 : 3.8)) +
    (small ? '' : gf(...[20, 28, 36, 44].map((x) => disc(x, 37, 1.5)))),
  Rate: ({ g, b, bf }) => bf(star(11.5, 24.5, 9.5), star(32, 24.5, 9.5)) + b(star(11.5, 24.5, 9.5), star(32, 24.5, 9.5)) + g(star(52.5, 24.5, 9.5)),
  RatingSummary: ({ g, b, bf }) => bf(star(15, 24.5, 11)) + b(star(15, 24.5, 11)) + g(line(35, 9, 60), line(35, 19, 52), line(35, 29, 44), line(35, 39, 40)),
  ReadMore: ({ g, b }) => g(line(5, 7, 59), line(5, 17, 59), line(5, 27, 38)) + b(down(32, 39, 6)),
  Result: ({ g, b }) => b(disc(32, 16, 12), path('M26.5 16.2l4 4l7.3-7.8')) + g(line(14, 36, 50), line(23, 44, 41)),
  Segmented: ({ g, bf }) => g(box(3, 12, 58, 24, 5), line(9.5, 24, 16), line(48, 24, 54.5)) + bf(box(22, 16.5, 20, 15, 3)),
  Skeleton: ({ gf, bf }) => gf(disc(13, 14, 8), box(27, 8, 32, 5, 2.5), box(27, 17, 20, 5, 2.5), box(5, 39, 36, 5, 2.5)) + bf(box(5, 29, 54, 5, 2.5)),
  Slider: ({ g, b, small }) => g(line(46, 24, 60)) + (small ? '' : g(...[4, 18, 32, 46, 60].map((x) => line(x, 36, x, 38.5)))) + b(line(4, 24, 31), disc(38.5, 24, 7.5)),
  Spin: ({ g, b }) => g(path('M32 6A18 18 0 1 0 50 24')) + b(path('M39 7.4A18 18 0 0 1 48.6 17')),
  Statistic: ({ g, b }) => g(line(6, 7, 34)) + b(path('M6 23l6-4.5V42'), path('M23 25a6.5 6.5 0 0 1 13 0c0 6.5-13 9-13 17h13'), disc(51, 24, 5.5), disc(51, 35.7, 6.3)),
  StatStrip: ({ g, b }) => g(box(3, 9, 58, 30), line(22.3, 9, 22.3, 39), line(41.7, 9, 41.7, 39)) + [9, 28.5, 48].map((x) => g(line(x, 18, x + 4)) + b(line(x, 29, x + 7))).join(''),
  StatTile: ({ g, b }) => g(box(6, 4, 52, 40), line(14, 13, 30)) + b(path('M14 36l9-8.5l8 5l16-15.5M39 16.5h8.5V25')),
  Steps: ({ g, b, bf }) => bf(disc(10, 24, 7)) + b(line(17, 24, 25), disc(32, 24, 6.5)) + g(line(39, 24, 47), disc(54, 24, 6.5)),
  Switch: ({ g, b, bf, gf }) => b(box(14, 4, 36, 17, 8.5)) + bf(disc(41.5, 12.5, 4.5)) + g(box(14, 27, 36, 17, 8.5)) + gf(disc(22.5, 35.5, 4.5)),
  Tag: ({ g, b }) => g(path('M5.5 25.5a2.3 2.3 0 0 1 0-3L16 9.8A3 3 0 0 1 18.3 8.8H56a3 3 0 0 1 3 3V36.2a3 3 0 0 1-3 3H18.3a3 3 0 0 1-2.3-1Z')) + b(disc(20, 24, 3.2), line(31, 24, 49)),
  Timeline: ({ g, b, bf, small }) => g(line(12, 9, 12, 39), line(24, 8, 56), line(24, 24, 44), line(24, 40, 52)) + bf(...[8, 24, 40].map((y) => disc(12, y, small ? 5 : 4.2))) + b(),
  TimePicker: ({ g, b }) => g(disc(32, 24, 20)) + b(path('M32 12v12l8 5')),
  TimeRangePicker: ({ g, b }) => g(disc(15, 24, 11.5), disc(49, 24, 11.5)) + b(path('M15 17v7l4 3'), path('M49 17v7l4 3'), line(29.5, 24, 34.5)),
  ToggleButton: ({ g, bf }) => g(box(7, 7, 50, 34, 6)) + bf(path('M32 35l-10.2-10a6.3 6.3 0 0 1 10.2-7.3a6.3 6.3 0 0 1 10.2 7.3Z')),
  Tooltip: ({ g, b }) => b(path('M23 21H12a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h40a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H33l-5 5Z'), line(18, 12.5, 46)) + g(path('M29.5 32l13 5.2l-5.6 2l-2.2 5.3Z')),
  Tree: ({ g, bf }) => bf(box(6, 3, 10, 10, 2)) + g(line(24, 8, 48), path('M11 14v26h10M11 24h10'), line(29, 24, 56), line(29, 40, 50)),
  UsageMeter: ({ g, bf, gf, small }) => g(box(3, 11, 58, small ? 20 : 16, small ? 10 : 8)) + bf(path(`M11 ${small ? 17 : 15}H27v${8}H11a4 4 0 0 1 0-8Z`)) + gf(box(30, small ? 17 : 15, 12, 8, 0.5)) + bf(disc(7, 38, small ? 3 : 2)) + g(line(14, 38, 26)) + gf(disc(37, 38, small ? 3 : 2)) + g(line(44, 38, 56)),
}

const svg = (draw, small, { grey, blue }) => {
  const group = (colour, filled) => (...shapes) => (shapes.length ? `<g ${filled ? `fill="${colour}" stroke="none"` : `fill="none" stroke="${colour}"`}>${shapes.join('')}</g>` : '')
  const view = small ? '0 -8 64 64' : '0 0 64 48'
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" stroke-width="${small ? 3 : 1.1}" stroke-linecap="round" stroke-linejoin="round">${draw({ g: group(grey), b: group(blue), gf: group(grey, true), bf: group(blue, true), small })}</svg>`
}

for (const file of globSync('packages/*/src/*.xml', { exclude: ['**/package.xml'] })) {
  const name = basename(file, '.xml')
  if (!DRAWINGS[name]) throw new Error(`No drawing for ${name}`)
  for (const [theme, colours] of Object.entries(THEMES)) {
    for (const [kind, width] of [['icon', 64], ['tile', 256]]) {
      const picture = new Resvg(svg(DRAWINGS[name], kind === 'icon', colours), { fitTo: { mode: 'width', value: width } }).render()
      writeFileSync(`${dirname(file)}/${name}.${kind}${theme}.png`, picture.asPng())
    }
  }
}
