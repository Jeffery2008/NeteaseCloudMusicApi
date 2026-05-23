module.exports = (Silian_query, Silian_request) => {
  const Silian_data = {
    type: '0',
  }
  return Silian_request('POST', `https://music.163.com/api/point/dailyTask`, Silian_data, {
    crypto: 'weapi',
    cookie: Silian_query.cookie,
    proxy: Silian_query.proxy,
    realIP: Silian_query.realIP,
  })
}
