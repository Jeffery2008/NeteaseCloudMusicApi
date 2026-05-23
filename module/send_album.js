// 私信专辑

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'ios'
  Silian_query.cookie.appver = '8.7.01'
  const Silian_data = {
    id: Silian_query.id,
    msg: Silian_query.msg || '',
    type: 'album',
    userIds: '[' + Silian_query.user_ids + ']',
  }
  return Silian_request('POST', `https://music.163.com/api/msg/private/send`, Silian_data, {
    crypto: 'api',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
