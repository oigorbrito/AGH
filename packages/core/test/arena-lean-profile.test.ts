import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { readPreset } from '@agnes/core-common/step/preset'
import { validatePreset } from '@agnes/protocol'

const preset = JSON.parse(
  readFileSync(new URL('../../../examples/arena/lean-preset.json', import.meta.url), 'utf8'),
) as Record<string, unknown>

describe('Arena lean execution profile', () => {
  it('validates and resolves the CLI tool allowlist', () => {
    expect(validatePreset(preset).ok).toBe(true)

    const resolved = readPreset(preset, 'arena-lean')
    expect(resolved.tools.allow).toEqual(['read', 'write', 'edit', 'shell', 'agent', 'stop'])
    expect(resolved.name).toBe('arena-lean')
  })

  it('does not expose tools outside the recorded Arena execution set', () => {
    const resolved = readPreset(preset, 'arena-lean')
    expect(resolved.tools.allow).toHaveLength(6)
    expect(resolved.tools.allow).not.toContain('computer')
    expect(resolved.tools.allow).not.toContain('browser')
  })
})
