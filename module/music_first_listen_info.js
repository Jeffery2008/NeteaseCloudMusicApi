// 回忆坐标

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    songId: Silian_query.id,
  }
  return Silian_request(
    'POST',
    `https://interface3.music.163.com/api/content/activity/music/first/listen/info`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
