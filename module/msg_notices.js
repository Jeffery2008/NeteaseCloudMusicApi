// 通知

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    limit: Silian_query.limit || 30,
    time: Silian_query.lasttime || -1,
  }
  return Silian_request('POST', `https://music.163.com/api/msg/notices`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
