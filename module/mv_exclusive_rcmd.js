// 网易出品

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    offset: Silian_query.offset || 0,
    limit: Silian_query.limit || 30,
  }
  return Silian_request(
    'POST',
    `https://interface.music.163.com/api/mv/exclusive/rcmd`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
