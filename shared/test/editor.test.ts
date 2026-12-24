import { expect, it } from 'vitest'
import { hide, isColour, items, problems, type Group } from '../src/editor'

const keys = (groups: Group[]): unknown[] => groups.map((group) => [...(group.properties ?? []).map(({ key }) => key), ...keys(group.propertyGroups ?? [])])

it('leaves out properties, and the groups that have nothing left', () => {
  const dialog: Group[] = [{ propertyGroups: [{ properties: [{ key: 'a' }, { key: 'b' }] }, { properties: [] }] }, { propertyGroups: [{ properties: [{ key: 'c' }] }] }]
  expect(keys(hide(dialog, { b: true, c: true, a: false }))).toEqual([[['a'], []]])
})

it('gives each item of a list its texts and its own properties', () => {
  const item = () => ({ properties: [{ properties: [{ key: 'label' }, { key: 'colour' }] }] })
  const list = { key: 'parts', objects: [item(), item()] }
  items([{ propertyGroups: [{ properties: [list] }] }], 'parts', [{ label: 'One', colour: '' }, { label: 'Two', colour: 'x' }], ['Label'], ({ label }) => [label], ({ colour }) => ({ colour: !colour }))
  expect(list).toMatchObject({ objectHeaders: ['Label'], objects: [{ captions: ['One'] }, { captions: ['Two'] }] })
  expect(list.objects.map(({ properties }) => keys(properties))).toEqual([[['label']], [['label', 'colour']]])
})

it('names only what is wrong', () => {
  expect(problems([[true, 'a', 'Enter a.'], [false, 'b', 'Enter b.']])).toEqual([{ property: 'a', message: 'Enter a.' }])
  expect(['#1e3a8a', '#fff', 'rgb(1, 2, 3)', 'red', '#12', ''].map(isColour)).toEqual([true, true, true, false, false, false])
})
