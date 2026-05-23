// 批量请求接口

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    e_r: true,
  }
  Object.keys(Silian_query).forEach((Silian_i) => {
    if (/^\/api\//.test(Silian_i)) {
      Silian_data[Silian_i] = Silian_query[Silian_i]
    }
  })
  return Silian_request('POST', `https://music.163.com/eapi/batch`, Silian_data, {
    crypto: 'eapi',
    proxy: Silian_query.proxy,
    url: '/api/batch',
    cookie: Silian_query.cookie,
    realIP: Silian_query.realIP,
  })
}
