// 乐谱预览
const Silian_crypto = require('crypto')
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    id: Silian_query.id,
  }
  return Silian_request(
    'POST',
    `https://interface3.music.163.com/eapi//music/sheet/preview/info?id=${Silian_query.id}`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api//music/sheet/preview/info', // 我没写错! 他们就是这么请求的!
    },
  )
}
