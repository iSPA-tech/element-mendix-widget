/** The first letter of the first two words of a name, as the Avatar Group draws them. */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean).slice(0, 2)
  // By character, not by code unit: an emoji is two of those.
  return words.map((word) => [...word][0]!.toUpperCase()).join('')
}
