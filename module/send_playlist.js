// 私信歌单

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  const Silian_data = {
    id: Silian_query.playlist,
    type: 'playlist',
    msg: Silian_query.msg,
    userIds: '[' + Silian_query.user_ids + ']',
  }
  return Silian_request('POST', `https://music.163.com/weapi/msg/private/send`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
