// 红心与取消红心歌曲

module.exports = (Silian_query, Silian_request) => {
  Silian_query.cookie.os = 'pc'
  Silian_query.cookie.appver = '2.9.7'
  Silian_query.like = Silian_query.like == 'false' ? false : true
  const Silian_data = {
    alg: 'itembased',
    trackId: Silian_query.id,
    like: Silian_query.like,
    time: '3',
  }
  return Silian_request('POST', `https://music.163.com/api/radio/like`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
