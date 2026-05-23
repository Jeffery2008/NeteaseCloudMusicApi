// 歌手粉丝

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    id: Silian_query.id,
    limit: Silian_query.limit || 20,
    offset: Silian_query.offset || 0,
  }
  return Silian_request('POST', `https://music.163.com/weapi/artist/fans/get`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
