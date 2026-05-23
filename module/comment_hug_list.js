const { resourceTypeMap: Silian_resourceTypeMap } = require('../util/config.json')
module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'ios'
  Silian_query.cookie.appver = '8.7.01'
  Silian_query.type = Silian_resourceTypeMap[Silian_query.type || 0]
  const Silian_threadId = Silian_query.type + Silian_query.sid
  const Silian_data = {
    targetUserId: Silian_query.uid,
    commentId: Silian_query.cid,
    cursor: Silian_query.cursor || '-1',
    threadId: Silian_threadId,
    pageNo: Silian_query.page || 1,
    idCursor: Silian_query.idCursor || -1,
    pageSize: Silian_query.pageSize || 100,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/v2/resource/comments/hug/list`,
    Silian_data,
    {
      crypto: 'api',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
