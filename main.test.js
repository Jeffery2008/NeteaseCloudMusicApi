const Silian_assert = require('assert')
const Silian_main = require('./main')

describe('methods in server.js', () => {
  it('has serveNcmApi', () => {
    Silian_assert.strictEqual(typeof Silian_main.serveNcmApi, 'function')
  })

  it('has getModulesDefinitions', () => {
    Silian_assert.strictEqual(typeof Silian_main.getModulesDefinitions, 'function')
  })
})

describe('methods in module', () => {
  it('has activate_init_profile', () => {
    Silian_assert.strictEqual(typeof Silian_main.activate_init_profile, 'function')
  })
})
