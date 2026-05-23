// 历史每日推荐歌曲详情

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'ios'
  const Silian_data = {
    date: Silian_query.date || '',
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/discovery/recommend/songs/history/detail`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
