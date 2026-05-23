// 转发动态

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  const Silian_data = {
    forwards: Silian_query.forwards,
    id: Silian_query.evId,
    eventUserId: Silian_query.uid,
  }
  return Silian_request('POST', `https://music.163.com/weapi/event/forward`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
