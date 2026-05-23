// 热门搜索

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    type: 1111,
  }
  return Silian_request('POST', `https://music.163.com/weapi/search/hot`, Silian_data, {
    crypto: 'weapi',
    ua: 'mobile',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
