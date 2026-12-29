import assert from 'node:assert/strict'
import test from 'node:test'
import { almanyaMi } from '../src/germany.ts'

for (const location of ['Remote (Germany)', 'Remote - Germany', 'Deutschlandweit', 'Home Office (DE)', 'remote (de)']) {
  test(`accepts a German remote location: ${location}`, () => {
    assert.equal(almanyaMi(location), true)
  })
}

for (const location of ['Remote', 'Home Office', 'Remote - Denmark', 'Home Office (AT)', 'Remote (DE/AT)']) {
  test(`rejects a remote location without a clear German designation: ${location}`, () => {
    assert.equal(almanyaMi(location), false)
  })
}
