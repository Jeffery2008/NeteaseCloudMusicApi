// 用户创建的电台

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    userId: Silian_query.uid,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/djradio/get/byuser`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
