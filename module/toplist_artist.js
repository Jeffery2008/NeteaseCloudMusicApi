// 歌手榜

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    type: Silian_query.type || 1,
    limit: 100,
    offset: 0,
    total: true,
  }
  return Silian_request('POST', `https://music.163.com/weapi/toplist/artist`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
