const { resourceTypeMap: Silian_resourceTypeMap } = require('../util/config.json')
// 发送与删除评论

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'android'
  Silian_query.t = {
    1: 'add',
    0: 'delete',
    2: 'reply',
  }[Silian_query.t]
  Silian_query.type = Silian_resourceTypeMap[Silian_query.type]
  const Silian_data = {
    threadId: Silian_query.type + Silian_query.id,
  }

  if (Silian_query.type == 'A_EV_2_') {
    Silian_data.threadId = Silian_query.threadId
  }
  if (Silian_query.t == 'add') Silian_data.content = Silian_query.content
  else if (Silian_query.t == 'delete') Silian_data.commentId = Silian_query.commentId
  else if (Silian_query.t == 'reply') {
    Silian_data.commentId = Silian_query.commentId
    Silian_data.content = Silian_query.content
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/resource/comments/${Silian_query.t}`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
