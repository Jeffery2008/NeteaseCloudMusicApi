// 我的数字专辑

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    limit: Silian_query.limit || 30,
    offset: Silian_query.offset || 0,
    total: true,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/digitalAlbum/purchased`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
