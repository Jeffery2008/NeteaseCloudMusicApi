// 电台banner

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {}
  Silian_query.cookie.os = 'pc'
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/djradio/banner/get`,
    {},
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
