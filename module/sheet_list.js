// 乐谱列表
const Silian_crypto = require('crypto')
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    id: Silian_query.id,
    abTest: Silian_query.ab || 'b',
  }
  return Silian_request(
    'POST',
    `https://interface3.music.163.com/eapi/music/sheet/list/v1`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/music/sheet/list/v1',
    },
  )
}
