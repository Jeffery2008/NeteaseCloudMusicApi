// 排行榜
module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  if (Silian_query.idx) {
    return Promise.resolve({
      status: 500,
      body: {
        code: 500,
        msg: '不支持此方式调用,只支持id调用',
      },
    })
  }

  const Silian_data = {
    id: Silian_query.id,
    n: '500',
    s: '0',
  }
  return Silian_request(
    'POST',
    `https://interface3.music.163.com/api/playlist/v4/detail`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
