// 数字专辑-新碟上架
module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {}
  return Silian_request('POST', `https://music.163.com/weapi/pl/count`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
