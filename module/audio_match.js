function Silian_createRandomString(Silian_len) {
  const Silian_str = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
  let Silian_result = ''
  for (let Silian_i = Silian_len; Silian_i > 0; --Silian_i)
    Silian_result += Silian_str[Math.floor(Math.random() * Silian_str.length)]
  return Silian_result
}
module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  const Silian_data = {
    algorithmCode: 'shazam_v2',
    times: 1,
    sessionId: Silian_createRandomString(16),
    duration: Number(Silian_query.duration),
    from: 'recognize-song',
    decrypt: '1',
    rawdata: Silian_query.audioFP,
  }
  return Silian_request('POST', `https://music.163.com/api/music/audio/match`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
