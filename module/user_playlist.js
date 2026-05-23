// 用户歌单

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    uid: Silian_query.uid,
    limit: Silian_query.limit || 30,
    offset: Silian_query.offset || 0,
    includeVideo: true,
  }
  return Silian_request('POST', `https://music.163.com/api/user/playlist`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
