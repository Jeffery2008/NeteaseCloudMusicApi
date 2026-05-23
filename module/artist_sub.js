// 收藏与取消收藏歌手

module.exports = (Silian_query, Silian_request) => {
  Silian_query.t = Silian_query.t == 1 ? 'sub' : 'unsub'
  const Silian_data = {
    artistId: Silian_query.id,
    artistIds: '[' + Silian_query.id + ']',
  }
  return Silian_request(
    'POST',
    `https://music.163.com/weapi/artist/${Silian_query.t}`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
