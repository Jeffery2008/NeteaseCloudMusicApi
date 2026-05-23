// 用户贡献条目、积分、云贝数量
const Silian_crypto = require('crypto')
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {}
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/rep/ugc/user/devote`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/rep/ugc/user/devote',
    },
  )
}
