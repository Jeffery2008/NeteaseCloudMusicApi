// 歌词

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'ios'

  const Silian_data = {
    id: Silian_query.id,
    tv: -1,
    lv: -1,
    rv: -1,
    kv: -1,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/song/lyric?_nmclfl=1`,
    Silian_data,
    {
      crypto: 'api',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
