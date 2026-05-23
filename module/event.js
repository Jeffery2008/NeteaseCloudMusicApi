// 动态

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    pagesize: Silian_query.pagesize || 20,
    lasttime: Silian_query.lasttime || -1,
  }
  return Silian_request('POST', `https://music.163.com/weapi/v1/event/get`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
