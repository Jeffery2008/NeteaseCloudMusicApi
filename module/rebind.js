// 更换手机

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    captcha: Silian_query.captcha,
    phone: Silian_query.phone,
    oldcaptcha: Silian_query.oldcaptcha,
    ctcode: Silian_query.ctcode || '86',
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
