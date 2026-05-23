module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    phone: Silian_query.phone,
    captcha: Silian_query.captcha,
    oldcaptcha: Silian_query.oldcaptcha,
    countrycode: Silian_query.countrycode || '86',
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/user/replaceCellphone`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
