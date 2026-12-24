/** The first language that the browser can use: the one of the property, of the page, of the browser. */
export function language(wanted?: string): string {
  for (const tag of [wanted, document.documentElement.lang, navigator.language]) {
    try {
      const [found] = Intl.getCanonicalLocales(tag?.trim().replace('_', '-') || [])
      if (found) return found
    } catch {
      // Not a language tag.
    }
  }
  return 'en-US'
}
