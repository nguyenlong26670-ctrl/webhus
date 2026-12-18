import test from 'node:test'
import assert from 'node:assert/strict'
import { programs } from '../src/java.js'
import { runProgram } from '../scripts/java.mjs'

for (const [id, p] of Object.entries(programs)) {
  test(id + ' passes reference cases and catches incomplete code', async () => {
    const result = await runProgram(id, p.solution)
    assert.equal(result.results.length, p.cases.length)
    assert.ok(result.results.every((r) => r.ok))
    const initial = await runProgram(id, p.start)
    assert.ok(initial.results.some((r) => !r.ok))
  })
}
test('Java errors and filesystem restrictions', async () => {
  await assert.rejects(runProgram('list', 'int n = ;'), /error/)
  const code =
    'static String first(List<String> a) throws Exception {return java.nio.file.Files.readString(java.nio.file.Path.of("/etc/passwd"));}'
  const result = await runProgram('list', code)
  assert.match(result.results[0].actual, /AccessControlException/)
})

test('a nonterminating submission reaches the CPU limit', { timeout: 18000 }, async () => {
  const code = 'static String first(List<String> names) { while (true) {} }'
  await assert.rejects(runProgram('list', code), /Resource limit/)
})
