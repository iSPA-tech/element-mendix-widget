/** The shape of the small pictures: one of the list (`ratio16x9`), or the typed one. */
export const shape = (choice: string, typed: string): string | undefined => (choice === 'custom' ? typed || undefined : choice.replace('ratio', '').replace('x', '/'))
