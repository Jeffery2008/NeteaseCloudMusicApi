// 一起听 更新播放列表

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    roomId: Silian_query.roomId,
    playlistParam: JSON.stringify({
      commandType: Silian_query.commandType,
      version: [
        {
          userId: Silian_query.userId,
          version: Silian_query.version,
        },
      ],
      anchorSongId: '',
      anchorPosition: -1,
      randomList: Silian_query.randomList.split(','),
      displayList: Silian_query.displayList.split(','),
    }),
  }
  return Silian_request(
    'POST',
    `http://interface.music.163.com/eapi/listen/together/sync/list/command/report`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/listen/together/sync/list/command/report',
    },
  )
}
