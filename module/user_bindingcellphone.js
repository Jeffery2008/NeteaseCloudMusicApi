module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    phone: Silian_query.phone,
    countrycode: Silian_query.countrycode || '86',
    captcha: Silian_query.captcha,
    password: Silian_query.password
      ? crypto.createHash('md5').update(Silian_query.password).digest('hex')
      : '',
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/user/bindingCellphone`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
