module.exports = async (Silian_query, Silian_request) => {
  const Silian_data = {}
  let Silian_result = await Silian_request(
    'POST',
    `https://music.163.com/weapi/w/nuser/account/get`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
  if (Silian_result.body.code === 200) {
    Silian_result = {
      status: 200,
      body: {
        data: {
          ...Silian_result.body,
        },
      },
      cookie: Silian_result.cookie,
    }
  }
  return Silian_result
}
