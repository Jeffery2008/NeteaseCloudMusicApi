module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {}
  // /api/point/today/get
  return Silian_request('POST', `https://music.163.com/api/point/signed/get`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
