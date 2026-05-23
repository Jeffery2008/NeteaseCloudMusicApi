// 电台今日优选

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    page: Silian_query.page || 0,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/djradio/home/today/perfered`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
