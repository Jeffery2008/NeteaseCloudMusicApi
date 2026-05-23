// 订阅电台列表

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    limit: Silian_query.limit || 30,
    offset: Silian_query.offset || 0,
    total: true,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/djradio/get/subed`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
