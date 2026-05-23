// 相似MV

module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    mvid: Silian_query.mvid,
  }
  return Silian_request('POST', `https://music.163.com/weapi/discovery/simiMV`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
