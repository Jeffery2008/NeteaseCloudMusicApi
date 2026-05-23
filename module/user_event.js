// 用户动态

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'ios'
  Silian_query.cookie.appver = '8.7.01'
  const Silian_data = {
    getcounts: true,
    time: Silian_query.lasttime || -1,
    limit: Silian_query.limit || 30,
    total: false,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/event/get/${Silian_query.uid}`,
    Silian_data,
    {
      crypto: 'api',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
