module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {}
  return Silian_request('POST', `https://music.163.com/api/sign/happy/info`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
