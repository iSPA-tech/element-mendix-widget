/**
 * Runs in the folder of a widget, after `pluggable-widgets-tools` has built it, and writes the .mpk again. It does what the tools leave out:
 * - Studio Pro refuses a widget whose help link is not on mendix.com, or on github.com and ending with `.md`. The XSD does not know that.
 * - The Dojo client loads each `.js` as a script of its own. Babel puts its helpers outside of `define`, so they are global, and `_excluded`
 *   (the props a component keeps to itself) differs in each widget: the last one on the page would win. A function around the file keeps them in.
 * - The tools make an empty `assets` folder. Studio Pro on Windows can fail to deploy it ("Could not find a part of the path"), so it gets a file.
 */
import { globSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const out = 'dist/tmp/widgets'
const { widgetName, version, packagePath } = JSON.parse(readFileSync('package.json', 'utf8'))

const xml = readFileSync(join(out, `${widgetName}.xml`), 'utf8')
const help = xml.match(/<helpUrl>(.*?)<\/helpUrl>/)?.[1]
if (help && !/^https:\/\/([\w-]+\.)*(mendix\.com(\/.*)?|github\.com\/.*\.md)$/.test(help)) throw new Error(`Studio Pro does not accept the help link ${help}`)

const [client] = globSync(`${out}/**/${widgetName}.js`)
writeFileSync(client, `(function(){${readFileSync(client, 'utf8')}\n})();`)
writeFileSync(join(dirname(client), 'assets/.keep'), '')

// The zip library of the tools. pnpm links them, and only the real folder has their dependencies beside it.
const tools = createRequire(realpathSync('node_modules/@mendix/pluggable-widgets-tools/package.json'))
const { zip } = await import(pathToFileURL(tools.resolve('zip-a-folder')))
await zip(out, `dist/${version}/${packagePath}.${widgetName}.mpk`)
