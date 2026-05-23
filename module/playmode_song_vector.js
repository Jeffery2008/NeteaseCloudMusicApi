// 云随机播放
const Silian_crypto = require('crypto')
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    ids: Silian_query.ids,
  }
  return Silian_request(
    'POST',
    `https://interface3.music.163.com/eapi/playmode/song/vector/get`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/playmode/song/vector/get',
    },
  )
}
