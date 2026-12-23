import type { ReactElement } from 'react'
import type { DrawerPreviewProps } from '../typings/DrawerProps'

const line = '1px solid var(--color-border)'

// A box in the page in place of the drawer over it, so that widgets can be put in it.
export function preview({ class: className, styleObject, title, content, footer }: DrawerPreviewProps): ReactElement {
  const Content = content.renderer
  const Footer = footer.renderer
  return (
    <div className={className} style={{ border: line, borderRadius: 8, background: 'var(--color-surface)', color: 'var(--color-ink)', ...styleObject }}>
      <div style={{ padding: '12px 16px', borderBottom: line, fontWeight: 600 }}>{title || 'Drawer'}</div>
      <div style={{ padding: 16 }}>
        <Content caption="Content of the drawer">
          <div />
        </Content>
      </div>
      <div style={{ padding: '12px 16px', borderTop: line }}>
        <Footer caption="Footer">
          <div />
        </Footer>
      </div>
    </div>
  )
}

export function getPreviewCss(): string {
  return require('./ui/Drawer.css')
}
