// 注册账号
const Silian_crypto = require('crypto')

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  const Silian_data = {
    captcha: Silian_query.captcha,
    phone: Silian_query.phone,
    password: Silian_crypto.createHash('md5').update(Silian_query.password).digest('hex'),
    nickname: Silian_query.nickname,
    countrycode: Silian_query.countrycode || '86',
  }
  return Silian_request('POST', `https://music.163.com/api/register/cellphone`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
