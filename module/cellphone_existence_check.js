// 检测手机号码是否已注册

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    cellphone: Silian_query.phone,
    countrycode: Silian_query.countrycode,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/eapi/cellphone/existence/check`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      url: '/api/cellphone/existence/check',
      realIP: Silian_query.realIP,
    },
  )
}
