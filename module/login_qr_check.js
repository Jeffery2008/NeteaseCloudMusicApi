module.exports = async (Silian_query, Silian_request) => {
  const Silian_data = {
    key: Silian_query.key,
    type: 1,
  }
  try {
    let Silian_result = await Silian_request(
      'POST',
      `https://music.163.com/weapi/login/qrcode/client/login`,
      Silian_data,
      {
        crypto: 'weapi',
        cookie: Silian_query.cookie,
        proxy: Silian_query.proxy,
        realIP: Silian_query.realIP,
      },
    )
    Silian_result = {
      status: 200,
      body: {
        ...Silian_result.body,
        cookie: Silian_result.cookie.join(';'),
      },
      cookie: Silian_result.cookie,
    }
    return Silian_result
  } catch (Silian_error) {
    return {
      status: 200,
      body: {},
      cookie: result.cookie,
    }
  }
}
