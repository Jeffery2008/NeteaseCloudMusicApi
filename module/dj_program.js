// 电台节目列表
const { toBoolean: Silian_toBoolean } = require('../util')
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    radioId: Silian_query.rid,
    limit: Silian_query.limit || 30,
    offset: Silian_query.offset || 0,
    asc: Silian_toBoolean(Silian_query.asc),
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/dj/program/byradio`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
