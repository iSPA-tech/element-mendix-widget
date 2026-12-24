import { useId, type CSSProperties, type ReactElement } from 'react'

const STYLE: CSSProperties = { marginTop: 4, color: 'var(--color-danger-ink)', fontSize: 12, lineHeight: '16px' }

/** The validation message of an attribute, and what ties it to the field. */
export function useFieldMessage(validation: string | undefined): { aria: { 'aria-invalid'?: true; 'aria-describedby'?: string }; message: ReactElement | null } {
  const id = useId()
  if (!validation) return { aria: {}, message: null }
  return {
    aria: { 'aria-invalid': true, 'aria-describedby': id },
    message: (
      <div id={id} className="ispa-field-message" style={STYLE} role="alert">
        {validation}
      </div>
    ),
  }
}
