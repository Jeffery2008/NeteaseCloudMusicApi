// 音乐百科基础信息
const Silian_crypto = require('crypto')
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    songId: Silian_query.id,
  }
  return Silian_request(
    'POST',
    `https://interface3.music.163.com/eapi/music/wiki/home/song/get`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/song/play/about/block/page',
    },
  )
}
