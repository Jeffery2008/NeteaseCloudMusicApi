// 国家编码列表
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {}
  return Silian_request(
    'POST',
    `https://interface3.music.163.com/eapi/lbs/countries/v1`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      url: '/api/lbs/countries/v1',
      realIP: Silian_query.realIP,
    },
  )
}
