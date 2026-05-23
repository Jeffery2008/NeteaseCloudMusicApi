// 歌曲链接 - v1
// 此版本不再采用 br 作为音质区分的标准
// 而是采用 standard, exhigh, lossless, hires, jyeffect(高清环绕声), sky(沉浸环绕声), jymaster(超清母带) 进行音质判断

const Silian_crypto = require('crypto')
module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'android'
  Silian_query.cookie.appver = '8.10.05'
  const Silian_data = {
    ids: '[' + Silian_query.id + ']',
    level: Silian_query.level,
    encodeType: 'flac',
  }
  if (Silian_data.level == 'sky') {
    Silian_data.immerseType = 'c51'
  }
  console.log(Silian_data)
  return Silian_request(
    'POST',
    `https://interface.music.163.com/eapi/song/enhance/player/url/v1`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/song/enhance/player/url/v1',
    },
  )
}
