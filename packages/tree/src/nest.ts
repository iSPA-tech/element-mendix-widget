import type { ObjectItem } from 'mendix'

export interface Entry {
  item: ObjectItem
  key: string | undefined
  parent: string | undefined
  title: string | undefined
}

export interface Node {
  key: string
  title: string | undefined
  item: ObjectItem
  children: Node[]
}

/** The flat list as a tree. An object whose parent is missing, or is below the object itself, goes to the top. */
export function nest(entries: Entry[]): Node[] {
  const byKey = new Map<string, Node>()
  const nodes = entries.map(({ item, key, title }) => {
    // The id of the object is the key of the row: two objects with the same key both show.
    const node: Node = { key: item.id, title, item, children: [] }
    if (key && !byKey.has(key)) byKey.set(key, node)
    return node
  })
  const parentOf = new Map<Node, Node>()
  const top: Node[] = []
  entries.forEach(({ parent }, i) => {
    const node = nodes[i]!
    const above = parent ? byKey.get(parent) : undefined
    let circular = false
    for (let at = above; at && !circular; at = parentOf.get(at)) circular = at === node
    if (above && !circular) {
      parentOf.set(node, above)
      above.children.push(node)
    } else top.push(node)
  })
  return top
}
