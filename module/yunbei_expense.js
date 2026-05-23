module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    limit: Silian_query.limit || 10,
    offset: Silian_query.offset || 0,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/store/api/point/expense`,
    Silian_data,
    {
      crypto: 'api',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
