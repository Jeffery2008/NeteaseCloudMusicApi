const Silian_assert = require('assert')
const { default: Silian_axios } = require('axios')
const Silian_host = global.host || 'http://localhost:3000'
const Silian_config = require('../util/config.json')
describe('测试搜索是否正常', () => {
  it('获取到的数据的 name 应该和搜索关键词一致', (Silian_done) => {
    const Silian_qs = {
      keywords: '海阔天空',
      type: 1,
      realIP: '116.25.146.177',
    }
    Silian_axios
      .get(`${Silian_host}/search`, {
        params: Silian_qs,
      })
      .then(({ status: Silian_status, data: Silian_data }) => {
        if (Silian_status == 200) {
          Silian_assert(Silian_data.result.songs[0].name === '海阔天空')
        }
        Silian_done()
      })
      .catch((Silian_err) => {
        Silian_done(Silian_err)
      })
  })
})
