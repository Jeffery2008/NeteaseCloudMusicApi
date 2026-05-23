const { resourceTypeMap: Silian_resourceTypeMap } = require('../util/config.json')
module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'ios'
  Silian_query.cookie.appver = '8.7.01'
  Silian_query.type = Silian_resourceTypeMap[Silian_query.type || 0]
  const Silian_threadId = Silian_query.type + Silian_query.sid
  const Silian_data = {
    targetUserId: Silian_query.uid,
    commentId: Silian_query.cid,
    threadId: Silian_threadId,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/v2/resource/comments/hug/listener`,
    Silian_data,
    {
      crypto: 'api',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
