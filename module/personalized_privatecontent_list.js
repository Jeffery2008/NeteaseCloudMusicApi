// 独家放送列表

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    offset: Silian_query.offset || 0,
    total: 'true',
    limit: Silian_query.limit || 60,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/v2/privatecontent/list`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
