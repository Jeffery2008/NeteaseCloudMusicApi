// 一起听创建房间

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    refer: 'songplay_more',
  }
  return Silian_request(
    'POST',
    `http://interface.music.163.com/eapi/listen/together/room/create`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/listen/together/room/create',
    },
  )
}
