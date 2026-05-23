const { resourceTypeMap: Silian_resourceTypeMap } = require('../util/config.json')
module.exports = (Silian_query, Silian_request) => {
  Silian_query.type = Silian_resourceTypeMap[Silian_query.type]
  const Silian_data = {
    parentCommentId: Silian_query.parentCommentId,
    threadId: Silian_query.type + Silian_query.id,
    time: Silian_query.time || -1,
    limit: Silian_query.limit || 20,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/resource/comment/floor/get`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
