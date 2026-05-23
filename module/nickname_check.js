module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    nickname: Silian_query.nickname,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/nickname/duplicated`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
