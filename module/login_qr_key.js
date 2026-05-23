module.exports = async (Silian_query, Silian_request) => {
  const Silian_data = {
    type: 1,
  }
  const Silian_result = await Silian_request(
    'POST',
    `https://music.163.com/weapi/login/qrcode/unikey`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
  return {
    status: 200,
    body: {
      data: Silian_result.body,
      code: 200,
    },
    cookie: Silian_result.cookie,
  }
}
