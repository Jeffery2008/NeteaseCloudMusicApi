// 专辑简要百科信息
const Silian_crypto = require('crypto')
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    albumId: Silian_query.id,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/rep/ugc/album/get`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/rep/ugc/album/get',
    },
  )
}
