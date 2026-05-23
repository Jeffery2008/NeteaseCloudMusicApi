// 发送验证码

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    ctcode: Silian_query.ctcode || '86',
    cellphone: Silian_query.phone,
  }
  return Silian_request('POST', `https://music.163.com/api/sms/captcha/sent`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
