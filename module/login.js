// 邮箱登录

const Silian_crypto = require('crypto')

module.exports = async (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'ios'
  Silian_query.cookie.appver = '8.7.01'
  const Silian_data = {
    username: Silian_query.email,
    password:
      Silian_query.md5_password ||
      Silian_crypto.createHash('md5').update(Silian_query.password).digest('hex'),
    rememberLogin: 'true',
  }
  let Silian_result = await Silian_request('POST', `https://music.163.com/api/login`, Silian_data, {
    crypto: 'weapi',
    ua: 'pc',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
  if (Silian_result.body.code === 502) {
    return {
      status: 200,
      body: {
        msg: '账号或密码错误',
        code: 502,
        message: '账号或密码错误',
      },
    }
  }
  if (Silian_result.body.code === 200) {
    Silian_result = {
      status: 200,
      body: {
        ...Silian_result.body,
        cookie: Silian_result.cookie.join(';'),
      },
      cookie: Silian_result.cookie,
    }
  }
  return Silian_result
}
