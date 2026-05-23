// 最新MV

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    // 'offset': query.offset || 0,
    area: Silian_query.area || '',
    limit: Silian_query.limit || 30,
    total: true,
  }
  return Silian_request(
    'POST',
    `https://interface.music.163.com/weapi/mv/first`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
