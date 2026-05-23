// 私信

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    offset: Silian_query.offset || 0,
    limit: Silian_query.limit || 30,
    total: 'true',
  }
  return Silian_request('POST', `https://music.163.com/api/msg/private/users`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
