module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'ios'
  Silian_query.cookie.appver = '8.7.01'
  const Silian_data = {
    userId: Silian_query.uid,
    songId: Silian_query.sid,
    adjustSongId: Silian_query.asid,
  }
  return Silian_request(
    'POST',
    `https://music.163.com/api/cloud/user/song/match`,
    Silian_data,
    {
      crypto: 'weapi',
      cookie: Silian_query.cookie,
      proxy: Silian_query.proxy,
      realIP: Silian_query.realIP,
    },
  )
}
