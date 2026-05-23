// 推荐歌单

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    limit: Silian_query.limit || 30,
    // offset: query.offset || 0,
    total: true,
    n: 1000,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/personalized/playlist`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
