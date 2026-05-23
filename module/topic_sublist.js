// 收藏的专栏

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    limit: Silian_query.limit || 50,
    offset: Silian_query.offset || 0,
    total: true,
  }
  return Silian_request('POST', `https://music.163.com/api/topic/sublist`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
