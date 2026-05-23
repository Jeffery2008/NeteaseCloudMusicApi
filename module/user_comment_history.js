module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'ios'
  Silian_query.cookie.appver = '8.7.01'
  const Silian_data = {
    compose_reminder: 'true',
    compose_hot_comment: 'true',
    limit: Silian_query.limit || 10,
    user_id: Silian_query.uid,
    time: Silian_query.time || 0,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/comment/user/comment/history`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
