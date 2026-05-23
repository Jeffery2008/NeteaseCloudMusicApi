// MV详情

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    id: Silian_query.mvid,
  }
  return Silian_request('POST', `https://music.163.com/api/v1/mv/detail`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
