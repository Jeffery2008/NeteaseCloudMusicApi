// 搜索歌手
// 可传关键字或者歌手id
const Silian_crypto = require('crypto')
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    keyword: Silian_query.keyword,
    limit: Silian_query.limit || 40,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/rep/ugc/artist/search`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/rep/ugc/artist/search',
    },
  )
}
