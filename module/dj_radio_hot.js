// 类别热门电台

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    cateId: Silian_query.cateId,
    limit: Silian_query.limit || 30,
    offset: Silian_query.offset || 0,
  }
  return Silian_request('POST', `https://music.163.com/api/djradio/hot`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
