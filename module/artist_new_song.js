module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'ios'
  Silian_query.cookie.appver = '8.7.01'
  const Silian_data = {
    limit: Silian_query.limit || 20,
    startTimestamp: Silian_query.before || Date.now(),
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/sub/artist/new/works/song/list`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
