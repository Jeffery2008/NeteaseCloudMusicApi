// 智能播放

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    songId: Silian_query.id,
    type: 'fromPlayOne',
    playlistId: Silian_query.pid,
    startMusicId: Silian_query.sid || Silian_query.id,
    count: Silian_query.count || 1,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/playmode/intelligence/list`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
