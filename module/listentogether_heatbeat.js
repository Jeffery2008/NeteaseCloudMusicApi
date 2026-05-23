// 一起听 发送心跳

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    roomId: Silian_query.roomId,
    songId: Silian_query.songId,
    playStatus: Silian_query.playStatus,
    progress: Silian_query.progress,
  }
  return Silian_request(
    'POST',
    `http://interface.music.163.com/eapi/listen/together/heartbeat`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/listen/together/heartbeat',
    },
  )
}
