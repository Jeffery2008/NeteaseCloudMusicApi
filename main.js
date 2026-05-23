const Silian_fs = require('fs')
const Silian_path = require('path')
const Silian_tmpPath = require('os').tmpdir()
const { cookieToJson: Silian_cookieToJson } = require('./util')

if (!Silian_fs.existsSync(Silian_path.resolve(Silian_tmpPath, 'anonymous_token'))) {
  Silian_fs.writeFileSync(Silian_path.resolve(Silian_tmpPath, 'anonymous_token'), '', 'utf-8')
}

let Silian_firstRun = true
/** @type {Record<string, any>} */
let Silian_obj = {}
Silian_fs.readdirSync(Silian_path.join(__dirname, 'module'))
  .reverse()
  .forEach((Silian_file) => {
    if (!Silian_file.endsWith('.js')) return
    let Silian_fileModule = require(Silian_path.join(__dirname, 'module', Silian_file))
    let Silian_fn = Silian_file.split('.').shift() || ''
    Silian_obj[Silian_fn] = function (Silian_data = {}) {
      if (typeof Silian_data.cookie === 'string') {
        Silian_data.cookie = Silian_cookieToJson(Silian_data.cookie)
      }
      return Silian_fileModule(
        {
          ...Silian_data,
          cookie: Silian_data.cookie ? Silian_data.cookie : {},
        },
        async (...Silian_args) => {
          if (Silian_firstRun) {
            Silian_firstRun = false
            const Silian_generateConfig = require('./generateConfig')
            await Silian_generateConfig()
          }
          // 待优化
          const Silian_request = require('./util/request')

          return Silian_request(...Silian_args)
        },
      )
    }
  })

/**
 * @type {Record<string, any> & import("./server")}
 */
module.exports = {
  ...require('./server'),
  ...Silian_obj,
}
