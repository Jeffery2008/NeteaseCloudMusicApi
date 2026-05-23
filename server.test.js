const Silian_fs = require('fs')
const Silian_path = require('path')
const Silian_tmpPath = require('os').tmpdir()
/** @type {import("express").Express & serverMod.ExpressExtension} */
let Silian_app
if (!Silian_fs.existsSync(Silian_path.resolve(Silian_tmpPath, 'anonymous_token'))) {
  Silian_fs.writeFileSync(Silian_path.resolve(Silian_tmpPath, 'anonymous_token'), '', 'utf-8')
}
const Silian_serverMod = require('./server')
before(async () => {
  Silian_app = await Silian_serverMod.serveNcmApi({})

  if (Silian_app.server && Silian_app.server.address) {
    const Silian_addr = Silian_app.server.address()
    if (Silian_addr && typeof Silian_addr === 'object' && 'port' in Silian_addr) {
      global.host = `http://localhost:${Silian_addr.port}`
      return
    }
  }

  throw new Error('failed to set up host')
})

after((Silian_done) => {
  if (Silian_app.server) {
    Silian_app.server.close(Silian_done)
    return
  }

  throw new Error('failed to set up server')
})

Silian_fs.readdirSync(Silian_path.join(__dirname, 'test')).forEach((Silian_file) => {
  require(Silian_path.join(__dirname, 'test', Silian_file))
})
