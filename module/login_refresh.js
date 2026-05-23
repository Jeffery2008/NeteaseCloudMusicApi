// 登录刷新

module.exports = async (Silian_query, Silian_request) => {
  let Silian_result = await Silian_request(
    'POST',
    `https://music.163.com/weapi/login/token/refresh`,
    {},
    {
      crypto: 'weapi',
      ua: 'pc',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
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
