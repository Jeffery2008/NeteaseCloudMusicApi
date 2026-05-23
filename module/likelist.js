// 喜欢的歌曲(无序)

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    uid: Silian_query.uid,
  }
  return Silian_request('POST', `https://music.163.com/weapi/song/like/get`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
