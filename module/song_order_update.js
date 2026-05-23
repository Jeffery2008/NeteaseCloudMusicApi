// 更新歌曲顺序

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    pid: Silian_query.pid,
    trackIds: Silian_query.ids,
    op: 'update',
  }

  return Silian_request(
    'POST',
    `http://interface.music.163.com/api/playlist/manipulate/tracks`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      url: '/api/playlist/desc/update',
      realIP: Silian_query.realIP,
    },
  )
}
