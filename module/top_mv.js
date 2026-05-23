// MV排行榜

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    area: Silian_query.area || '',
    limit: Silian_query.limit || 30,
    offset: Silian_query.offset || 0,
    total: true,
  }
  return Silian_request('POST', `https://music.163.com/weapi/mv/toplist`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
