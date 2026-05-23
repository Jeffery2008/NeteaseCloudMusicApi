// 私信内容

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    userId: Silian_query.uid,
    limit: Silian_query.limit || 30,
    time: Silian_query.before || 0,
    total: 'true',
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/msg/private/history`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
