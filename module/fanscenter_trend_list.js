// 粉丝来源
const Silian_crypto = require('crypto')
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    startTime: Silian_query.startTime || Date.now() - 7 * 24 * 3600 * 1000,
    endTime: Silian_query.endTime || Date.now(),
    type: Silian_query.type || 0, //新增关注:0 新增取关:1
  }
  return Silian_request(
    'POST',
    `https://interface.music.163.com/weapi/fanscenter/trend/list`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/fanscenter/trend/list',
    },
  )
}
