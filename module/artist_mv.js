// 歌手相关MV

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    artistId: Silian_query.id,
    limit: Silian_query.limit,
    offset: Silian_query.offset,
    total: true,
  }
  return Silian_request('POST', `https://music.163.com/weapi/artist/mvs`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
