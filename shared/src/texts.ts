/** The value of a text template property. */
export type Text = { value?: string } | undefined

/** The `t` of IspaProvider from the text properties of a widget. An empty text falls back to the English one of the component. */
export function texts(own: Record<string, string | Text>): (key: string, fallback: string) => string {
  return (key, fallback) => {
    const text = own[key]
    // Braces are the parameters of a text template in Mendix, so a placeholder has brackets there.
    return (typeof text === 'object' ? text.value?.replace(/\[(\w+)\]/g, '{$1}') : text) || fallback
  }
}
