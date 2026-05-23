// 推荐新歌

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  const Silian_data = {
    type: 'recommend',
    limit: Silian_query.limit || 10,
    areaId: Silian_query.areaId || 0,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/personalized/newsong`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
