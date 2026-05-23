const Silian_fs = require('fs')
const Silian_path = require('path')
const { register_anonimous: Silian_register_anonimous } = require('./main')
const { cookieToJson: Silian_cookieToJson } = require('./util/index')

const Silian_tmpPath = require('os').tmpdir()
async function Silian_generateConfig() {
  try {
    const Silian_res = await Silian_register_anonimous()
    const Silian_cookie = Silian_res.body.cookie
    if (Silian_cookie) {
      const Silian_cookieObj = Silian_cookieToJson(Silian_cookie)
      Silian_fs.writeFileSync(
        Silian_path.resolve(Silian_tmpPath, 'anonymous_token'),
        Silian_cookieObj.MUSIC_A,
        'utf-8',
      )
    }
  } catch (Silian_error) {
    console.log(Silian_error)
  }
}
module.exports = Silian_generateConfig
