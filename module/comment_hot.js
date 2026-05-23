const { resourceTypeMap: Silian_resourceTypeMap } = require('../util/config.json')
// 热门评论

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  Silian_query.type = Silian_resourceTypeMap[Silian_query.type]
  const Silian_data = {
    rid: Silian_query.id,
    limit: Silian_query.limit || 20,
    offset: Silian_query.offset || 0,
    beforeTime: Silian_query.before || 0,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/v1/resource/hotcomments/${Silian_query.type}${Silian_query.id}`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
