// 编辑歌单顺序

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  const Silian_data = {
    ids: Silian_query.ids,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/playlist/order/update`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
