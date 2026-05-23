// 一起听 发送播放状态

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    roomId: Silian_query.roomId,
    commandInfo: JSON.stringify({
      commandType: Silian_query.commandType,
      progress: Silian_query.progress || 0,
      playStatus: Silian_query.playStatus,
      formerSongId: Silian_query.formerSongId,
      targetSongId: Silian_query.targetSongId,
      clientSeq: Silian_query.clientSeq,
    }),
  }
  return Silian_request(
    'POST',
    `http://interface.music.163.com/eapi/listen/together/play/command/report`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/listen/together/play/command/report',
    },
  )
}
