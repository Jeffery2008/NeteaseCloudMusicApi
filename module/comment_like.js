const { resourceTypeMap: Silian_resourceTypeMap } = require('../util/config.json')
// 点赞与取消点赞评论

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  Silian_query.t = Silian_query.t == 1 ? 'like' : 'unlike'
  Silian_query.type = Silian_resourceTypeMap[Silian_query.type]
  const Silian_data = {
    threadId: Silian_query.type + Silian_query.id,
    commentId: Silian_query.cid,
  }
  if (Silian_query.type == 'A_EV_2_') {
    Silian_data.threadId = Silian_query.threadId
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/v1/comment/${Silian_query.t}`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
