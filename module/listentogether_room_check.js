// 一起听 房间情况

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    roomId: Silian_query.roomId,
  }
  return Silian_request(
    'POST',
    `http://interface.music.163.com/eapi/listen/together/room/check`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/listen/together/room/check',
    },
  )
}
