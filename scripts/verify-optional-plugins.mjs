import { access, readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pluginRoot = path.join(root, 'packages/package-manager/bundled-plugins')
const expected = [
  'browser', 'computer-use', 'conversation-ui', 'deliverables-ui',
  'document-reader', 'fusion-x', 'goal-ui', 'interaction-ui', 'jev-loop',
  'judgment', 'knowledge', 'mcp-helper', 'navigation-ui', 'plugin-helper',
  'skill-helper', 'superagent',
]
const knownMissingEntrypoints = new Set([
  'computer-use', 'fusion-x', 'jev-loop', 'judgment', 'knowledge', 'superagent',
])

const actual = (await readdir(pluginRoot, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()
if (JSON.stringify(actual) !== JSON.stringify([...expected].sort())) {
  throw new Error(`Bundled plugin inventory mismatch: expected ${expected.length}, found ${actual.length}`)
}

for (const directory of expected) {
  const packageDir = path.join(pluginRoot, directory)
  const manifest = JSON.parse(await readFile(path.join(packageDir, 'package.json'), 'utf8'))
  if (manifest.name !== `@agnes/${directory}`) {
    throw new Error(`${directory}: unexpected package name ${manifest.name}`)
  }
  if (typeof manifest.version !== 'string' || typeof manifest.license !== 'string') {
    throw new Error(`${directory}: package version or license is missing`)
  }
  await access(path.join(packageDir, 'LICENSE'))

  const entrypoint = typeof manifest.exports === 'string'
    ? manifest.exports
    : manifest.exports?.['.']
  if (!entrypoint) throw new Error(`${directory}: package export is missing`)
  try {
    await access(path.resolve(packageDir, entrypoint))
    if (knownMissingEntrypoints.has(directory)) {
      throw new Error(`${directory}: upstream entrypoint appeared; review this allowlist`)
    }
  } catch (error) {
    if (error?.code !== 'ENOENT' || !knownMissingEntrypoints.has(directory)) throw error
    console.log(`GAP ${manifest.name}@${manifest.version}: upstream export ${entrypoint} is absent`)
  }
}

console.log(`Verified ${expected.length} upstream optional plugin payload manifests and licenses`)
