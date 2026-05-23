// 获取达人用户信息
const Silian_crypto = require('crypto')
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {}
  return Silian_request(
    'POST',
    `https://interface.music.163.com/weapi/user/creator/authinfo/get`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/user/creator/authinfo/get',
    },
  )
}
