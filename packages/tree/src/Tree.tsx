import type { ReactElement } from 'react'
import type { ObjectItem } from 'mendix'
import { ITree } from '@ispa-tech/element-react'
import type { TreeContainerProps } from '../typings/TreeProps'
import { nest } from './nest'
import './ui/Tree.css'

export function Tree(props: TreeContainerProps): ReactElement | null {
  const { class: className, style, data, nodeKey, parentKey, nodeTitle, nodeContent, selection, expandAll, showLines, fullWidth, treeLabel, emptyText, onClick } = props
  // While the data source reloads it still has the previous items, so the tree does not blink.
  const items = data.items ?? []
  // The parents come from expressions, which can arrive after the objects: a tree drawn before that would open the wrong nodes.
  const waiting = items.some((item) => parentKey.get(item).status === 'loading' && parentKey.get(item).value === undefined)
  if (waiting) return null
  if (items.length === 0) {
    const text = data.status === 'available' ? emptyText?.value : undefined
    return text ? <p className={['ispa-tree-empty', className].filter(Boolean).join(' ')} style={style}>{text}</p> : null
  }

  const single = selection?.type === 'Single' ? selection : undefined
  const multi = selection?.type === 'Multi' ? selection : undefined
  const byId = new Map(items.map((item) => [String(item.id), item]))
  return (
    <ITree
      className={className}
      style={style}
      aria-label={treeLabel?.value || undefined}
      treeData={nest(items.map((item) => ({ item, key: nodeKey.get(item).value, parent: parentKey.get(item).value, title: nodeTitle?.get(item).value })))}
      renderTitle={nodeContent && ((node) => nodeContent.get(node.dataRef.item))}
      defaultExpandAll={expandAll}
      showLine={showLines}
      blockNode={fullWidth}
      selectedKeys={single?.selection ? [single.selection.id] : []}
      onSelect={(keys, { node }) => {
        single?.setSelection(keys.length ? byId.get(String(keys[0])) : undefined)
        const action = onClick?.get(node.dataRef.item)
        if (action?.canExecute) action.execute()
      }}
      checkable={multi !== undefined}
      checkedKeys={multi?.selection.map((item) => item.id) ?? []}
      onCheck={(keys) => multi?.setSelection(keys.map((key) => byId.get(String(key))).filter((item): item is ObjectItem => item !== undefined))}
    />
  )
}
