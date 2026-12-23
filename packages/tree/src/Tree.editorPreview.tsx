import type { ReactElement } from 'react'
import { ITree } from '@ispa-tech/element-react'
import type { TreePreviewProps } from '../typings/TreeProps'

export function preview(props: TreePreviewProps): ReactElement {
  const Content = props.nodeContent.renderer
  const title = props.nodeTitle || 'Title'
  return (
    <ITree
      className={props.class}
      style={props.styleObject}
      treeData={[{ key: '1', title, children: [{ key: '2', title }, { key: '3', title }] }, { key: '4', title }]}
      // The place for the widgets is on the first row; the running app repeats them on each.
      renderTitle={(node) =>
        node.key === '1' ? (
          <Content caption="Content in place of the title">
            <span>{title}</span>
          </Content>
        ) : (
          node.title
        )
      }
      expandedKeys={['1']}
      showLine={props.showLines}
      blockNode={props.fullWidth}
      checkable={props.selection === 'Multi'}
    />
  )
}

export function getPreviewCss(): string {
  return require('./ui/Tree.css')
}
