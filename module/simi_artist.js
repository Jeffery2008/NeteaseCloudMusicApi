// 相似歌手
const Silian_config = require('../util/config.json')
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    artistid: Silian_query.id,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/discovery/simiArtist`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
