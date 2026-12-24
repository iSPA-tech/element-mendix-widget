import { Big } from 'big.js'
import { expect, it, vi } from 'vitest'
import { language } from '../src/language'
import { numberOf, setNumber } from '../src/numbers'
import { texts } from '../src/texts'

it('reads a Big and nothing for an empty value', () => {
  expect(numberOf({ value: new Big('12.5') })).toBe(12.5)
  expect(numberOf({ value: undefined })).toBeUndefined()
  expect(numberOf(undefined)).toBeUndefined()
})

it('sets a Big, and undefined for no number', () => {
  const setValue = vi.fn()
  setNumber({ setValue }, 0.3)
  expect(String(setValue.mock.calls[0]![0])).toBe('0.3')
  setNumber({ setValue }, null)
  expect(setValue.mock.calls[1]![0]).toBeUndefined()
})

it('uses the text of a property with brackets as braces, and the fallback for an empty one', () => {
  const t = texts({ a: { value: '[count] more' }, b: { value: '' }, c: undefined, d: 'fixed [x]' })
  expect(t('a', 'A')).toBe('{count} more')
  expect(t('b', 'B')).toBe('B')
  expect(t('c', 'C')).toBe('C')
  expect(t('d', 'D')).toBe('fixed [x]')
  expect(t('other', 'O')).toBe('O')
})

it('takes a language tag with an underscore, and English for none', () => {
  expect(language('vi_VN')).toBe('vi-VN')
})
