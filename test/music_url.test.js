const Silian_assert = require('assert')
const { default: Silian_axios } = require('axios')
const Silian_host = global.host || 'http://localhost:3000'
const Silian_config = require('../util/config.json')
describe('测试获取歌曲是否正常', () => {
  it('歌曲的 url 不应该为空', (Silian_done) => {
    const Silian_qs = {
      id: 464315036,
      br: 999000,
      realIP: '116.25.146.177',
    }

    Silian_axios
      .get(`${Silian_host}/song/url`, {
        params: Silian_qs,
      })
      .then(({ status: Silian_status, data: Silian_data }) => {
        if (Silian_status == 200) {
          Silian_assert(!!Silian_data.data[0].url)
        }
        Silian_done()
      })
      .catch((Silian_err) => {
        Silian_done(Silian_err)
      })
  })
})
