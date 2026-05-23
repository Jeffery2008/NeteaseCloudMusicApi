// 一起听 结束房间

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    roomId: Silian_query.roomId,
  }
  return Silian_request(
    'POST',
    `http://interface.music.163.com/eapi/listen/together/end/v2`,
    Silian_data,
    {
      crypto: 'eapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
      url: '/api/listen/together/end/v2',
    },
  )
}
